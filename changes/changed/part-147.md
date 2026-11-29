# Changed — Bundle Modifications Report (Part 147 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `147 / 156` (**389** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 146](part-146.md) · [Part 148 →](part-148.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmPlay.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/chunks/js/wasmPlay.js` (1105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f)

#### 406. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3692-L3694` → after: `L3808-L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3808-L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3808-L3810) · [Before (L3692-L3694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3692-L3694)

```diff
-         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
-         const WJ = null !== (sJ = nJ.fetch) && void 0 !== sJ ? sJ : fetch;
-         this.seat = (0, se.e)(JJ.endpoint, JJ.roomName, JJ.joinOptions, {
+         this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.use = "unused", this.wallNow  … [truncated]
+         const AX = null !== (aX = nX.fetch) && void 0 !== aX ? aX : fetch;
+         this.seat = (0, af.h)(XX.endpoint, XX.roomName, XX.joinOptions, {
```

#### 407. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3715` → after: `L3831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3831) · [Before (L3715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3715)

```diff
-         (0, UZ.k)(JJ);
+         (0, ER.s)(XX);
```

#### 408. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3718` → after: `L3834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3834) · [Before (L3718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3718)

```diff
-             this.abort((0, UZ.e)(JJ))
+             this.abort((0, ER.h)(XX))
```

#### 409. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3727` → after: `L3843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3843) · [Before (L3727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3727)

```diff
-           if ((0, UZ.k)(JJ), !ZJ) throw sJ;
+           if ((0, ER.s)(XX), !RX) throw aX;
```

#### 410. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3732` → after: `L3848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3848) · [Before (L3732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3732)

```diff
-         if ((0, UZ.k)(JJ), !(this.ageMs() > us)) return this.use = "taken", eJ;
+         if ((0, ER.s)(XX), !(this.ageMs() > va)) return this.use = "taken", fX;
```

#### 411. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3740` → after: `L3856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3856) · [Before (L3740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3740)

```diff
-           if (!(cJ instanceof ZZ.o) || cJ.code !== eJ.e.duplicateLobbyNameError.code || 0 === sJ) throw cJ;
+           if (!(CX instanceof RR.n) || CX.code !== fX.c.duplicateLobbyNameError.code || 0 === aX) throw CX;
```

#### 412. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3752` → after: `L3868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3868) · [Before (L3752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3752)

```diff
-           yG: Math.round(this.ageMs())
+           vU: Math.round(this.ageMs())
```

#### 413. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3761` → after: `L3877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877) · [Before (L3761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3761)

```diff
-         const ZJ = null !== (JJ = this.answeredAt) && void 0 !== JJ ? JJ : {
+         const RX = null !== (XX = this.answeredAt) && void 0 !== XX ? XX : {
```

#### 414. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3766` → after: `L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3882) · [Before (L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3766)

```diff
-         return Math.max(0, 1e3 * Ys.d.seatReservationSeconds - cJ)
+         return Math.max(0, 1e3 * ma.c.seatReservationSeconds - CX)
```

#### 415. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3772` → after: `L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3888) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3772)

```diff
-         (0, UZ.f)(this.follow.controller, JJ)
+         (0, ER.k)(this.follow.controller, XX)
```

#### 416. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3775` → after: `L3891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3891) · [Before (L3775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3775)

```diff
-     var Ks = cJ(42911);
+     var qa = CX(42955);
```

#### 417. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3803` → after: `L3919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3919) · [Before (L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3803)

```diff
-         if (JJ === Hc.ee.Retire) return void(eJ && !eJ.gone && (this.endWorker(ZJ), eJ.started = !1, this.giveUp(ZJ, "had its tables trap twice", "every meshing worker's tables trapped twice")));
+         if (XX === JC.Td.Retire) return void(fX && !fX.gone && (this.endWorker(RX), fX.started = !1, this.giveUp(RX, "had its tables trap twice", "every meshing worker's tables trapped twice")));
```

#### 418. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3808` → after: `L3924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3924) · [Before (L3808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3808)

```diff
-         JJ === Hc.ee.Mesh && eJ.heapRetries > 0 && (eJ.heapRetries--, WJ = this.pooled(nJ, !0)), WJ ??= this.buffer(nJ), new Uint8Array(WJ, 0, nJ).set(cJ), sJ.postMessage({
+         XX === JC.Td.Mesh && fX.heapRetries > 0 && (fX.heapRetries--, AX = this.pooled(nX, !0)), AX ??= this.buffer(nX), new Uint8Array(AX, 0, nX).set(CX), aX.postMessage({
```

#### 419. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3858` → after: `L3974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3974) · [Before (L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3858)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${JJ} did not start`, nJ), void this.start(JJ)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${XX} did not start`, nX), void this.start(XX)
```

#### 420. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3877` → after: `L3993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3993) · [Before (L3877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3877)

```diff
-           return console.warn(`[bloxd-wasm-client] meshing worker ${JJ} could not be sent the module`, nJ), sJ.terminate(), ZJ.worker = null, void this.start(JJ)
+           return console.warn(`[bloxd-wasm-client] meshing worker ${XX} could not be sent the module`, nX), aX.terminate(), RX.worker = null, void this.start(XX)
```

#### 421. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3879-L3880` → after: `L3995-L3996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR3995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L3995-L3996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L3995-L3996) · [Before (L3879-L3880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3879-L3880)

```diff
-         ZJ.watch = new Ks.i(Ks.d, (ZJ => {
-           this.lose(JJ, (0, Ks.k)(ZJ), (() => {
+         RX.watch = new qa.i(qa.e, (RX => {
+           this.lose(XX, (0, qa.m)(RX), (() => {
```

#### 422. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3889` → after: `L4005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4005) · [Before (L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3889)

```diff
-             ys(cJ), cJ.started = !0, this.options.write(0, Hc.de.WorkerStarted, 0, JJ, 0, ls);
+             Da(CX), CX.started = !0, this.options.write(0, JC.Rd.WorkerStarted, 0, XX, 0, la);
```

#### 423. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3899` → after: `L4015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3899)

```diff
-             const eJ = ZJ.status === Hc.vb.Trapped;
+             const fX = RX.status === JC.wb.Trapped;
```

#### 424. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3902` → after: `L4018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4018) · [Before (L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3902)

```diff
-               else if (cJ.startsWithoutResult = 0, cJ.trapsWithoutResult = 0, ZJ.status === Hc.vb.Refused) {
+               else if (CX.startsWithoutResult = 0, CX.trapsWithoutResult = 0, RX.status === JC.wb.Refused) {
```

#### 425. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3909` → after: `L4025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4025) · [Before (L3909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3909)

```diff
-                 this.countFailedJob(Qc.d.test(cJ), "light_refused_input", cJ), this.logRefusal(JJ, cJ)
+                 this.countFailedJob(MC.b.test(CX), "light_refused_input", CX), this.logRefusal(XX, CX)
```

#### 426. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3911` → after: `L4027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4027) · [Before (L3911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3911)

```diff
-               ZJ.status === Hc.vb.HeapRefused && (cJ.heapRetries = Math.min(cJ.heapRetries + 1, 4), this.logHeapRefusal(JJ))
+               RX.status === JC.wb.HeapRefused && (CX.heapRetries = Math.min(CX.heapRetries + 1, 4), this.logHeapRefusal(XX))
```

#### 427. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3913` → after: `L4029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4029) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3913)

```diff
-             if (this.options.write(ZJ.jobId, Hc.de.JobResult, ZJ.status, JJ, ZJ.workerUs, new Uint8Array(ZJ.bytes, 0, ZJ.len)), this.recycle(ZJ.bytes), ZJ.spare && this.recycle(ZJ.spare), !eJ) break;
+             if (this.options.write(RX.jobId, JC.Rd.JobResult, RX.status, XX, RX.workerUs, new Uint8Array(RX.bytes, 0, RX.len)), this.recycle(RX.bytes), RX.spare && this.recycle(RX.spare), !fX) break;
```

#### 428. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3915` → after: `L4031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4031) · [Before (L3915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3915)

```diff
-               this.lose(JJ, `the tables trapped its wasm: ${ZJ.trap}`);
+               this.lose(XX, `the tables trapped its wasm: ${RX.trap}`);
```

#### 429. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3920` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4036) · [Before (L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3920)

```diff
-             cJ.gone ||= sJ, this.lose(JJ, `a job trapped its wasm: ${ZJ.trap}`), sJ && this.giveUp(JJ, `trapped ${cJ.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
+             CX.gone ||= aX, this.lose(XX, `a job trapped its wasm: ${RX.trap}`), aX && this.giveUp(XX, `trapped ${CX.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
```

#### 430. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3935-L3936` → after: `L4051-L4052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4051-L4052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4051-L4052) · [Before (L3935-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3935-L3936)

```diff
-         const eJ = (null !== (cJ = this.refusals.get(ZJ)) && void 0 !== cJ ? cJ : 0) + 1;
-         this.refusals.set(ZJ, eJ), (0, xe.A)(eJ) && console.warn(`[bloxd-wasm-client] meshing worker ${JJ} refused a chunk (${eJ} so far for this reason): ${ZJ}`)
+         const fX = (null !== (CX = this.refusals.get(RX)) && void 0 !== CX ? CX : 0) + 1;
+         this.refusals.set(RX, fX), (0, Lf.A)(fX) && console.warn(`[bloxd-wasm-client] meshing worker ${XX} refused a chunk (${fX} so far for this reason): ${RX}`)
```

#### 431. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3939` → after: `L4055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4055) · [Before (L3939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3939)

```diff
-         this.heapRefusals++, (0, xe.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${JJ} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
+         this.heapRefusals++, (0, Lf.A)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${XX} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
```

#### 432. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3946` → after: `L4062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4062) · [Before (L3946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3946)

```diff
-           }, console.warn(`[bloxd-wasm-client] meshing worker ${JJ} ${ZJ}: giving up on it`), this.slots.every((JJ => JJ.gone))) {
+           }, console.warn(`[bloxd-wasm-client] meshing worker ${XX} ${RX}: giving up on it`), this.slots.every((XX => XX.gone))) {
```

#### 433. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3954` → after: `L4070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4070) · [Before (L3954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3954)

```diff
-               return `worker ${ZJ} ${null!==(cJ=null===(eJ=JJ.goneFor)||void 0===eJ?void 0:eJ.why)&&void 0!==cJ?cJ:"went"}`
+               return `worker ${RX} ${null!==(CX=null===(fX=XX.goneFor)||void 0===fX?void 0:fX.why)&&void 0!==CX?CX:"went"}`
```

#### 434. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3956` → after: `L4072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4072) · [Before (L3956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3956)

```diff
-           this.options.fail(1 === JJ.size ? cJ : `no meshing worker is left (${ZJ.join(", ")})`)
+           this.options.fail(1 === XX.size ? CX : `no meshing worker is left (${RX.join(", ")})`)
```

#### 435. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3960` → after: `L4076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4076) · [Before (L3960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3960)

```diff
-         console.warn(`[bloxd-wasm-client] meshing worker ${JJ} was lost: ${ZJ}`), this.endWorker(JJ), this.stopped || (cJ ? cJ() : this.options.onWorkerLost(ZJ), this.tellLost(JJ), this.start(JJ))
+         console.warn(`[bloxd-wasm-client] meshing worker ${XX} was lost: ${RX}`), this.endWorker(XX), this.stopped || (CX ? CX() : this.options.onWorkerLost(RX), this.tellLost(XX), this.start(XX))
```

#### 436. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3969` → after: `L4085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4085) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3969)

```diff
-         ZJ.started && (ZJ.started = !1, this.options.write(0, Hc.de.WorkerLost, 0, JJ, 0, ls))
+         RX.started && (RX.started = !1, this.options.write(0, JC.Rd.WorkerLost, 0, XX, 0, la))
```

#### 437. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3973` → after: `L4089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4089) · [Before (L3973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3973)

```diff
-         return null !== (ZJ = this.pooled(JJ)) && void 0 !== ZJ ? ZJ : new ArrayBuffer(Math.max(16384, JJ))
+         return null !== (RX = this.pooled(XX)) && void 0 !== RX ? RX : new ArrayBuffer(Math.max(16384, XX))
```

#### 438. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L3995-L4001` → after: `L4111-L4117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4111-L4117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4111-L4117) · [Before (L3995-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L3995-L4001)

```diff
-     var Ds = cJ(38041),
-       Bs = cJ(42734),
-       rs = cJ(42917),
-       ms = cJ(42925),
-       fs = (cJ(42707), cJ(37642)),
-       Xs = cJ(42932),
-       Us = cJ(42817);
+     var Ia = CX(38001),
+       wa = CX(42750),
+       Ha = CX(42959),
+       sa = CX(42967),
+       Oa = (CX(42717), CX(37624)),
+       ga = CX(42974),
+       Ea = CX(42842);
```

#### 439. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4009` → after: `L4125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4125) · [Before (L4009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4009)

```diff
-       const ZJ = await (0, Xs.m)(JJ);
+       const RX = await (0, ga.h)(XX);
```

#### 440. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4015` → after: `L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4131) · [Before (L4015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4015)

```diff
-         } = (0, Us.p)(ZJ);
+         } = (0, Ea.u)(RX);
```

#### 441. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4028` → after: `L4144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4144) · [Before (L4028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4028)

```diff
-         this.session = JJ, this.sources = ZJ, this.warn = cJ, this.load = eJ, this.nextPoll = 0, this.KC = !1, this.warned = new Set
+         this.session = XX, this.sources = RX, this.warn = CX, this.load = fX, this.nextPoll = 0, this.vG = !1, this.warned = new Set
```

#### 442. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4039` → after: `L4155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4155) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4039)

```diff
-         this.KC = !0
+         this.vG = !0
```

#### 443. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4045` → after: `L4161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4161) · [Before (L4045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4045)

```diff
-           if (xJ = await this.sources.blockImageUrl(JJ), null === xJ) throw new Error(`block image ${JJ} has no URL`);
+           if (iX = await this.sources.blockImageUrl(XX), null === iX) throw new Error(`block image ${XX} has no URL`);
```

#### 444. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4049-L4050` → after: `L4165-L4166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4165-L4166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4165-L4166) · [Before (L4049-L4050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4049-L4050)

```diff
-           const ZJ = null !== (FJ = xJ) && void 0 !== FJ ? FJ : `block image ${JJ}`;
-           this.warned.has(ZJ) || (this.warned.add(ZJ), this.warn(`sun shadow plane texture ${ZJ} didn't load: its blocks cast no shadow`, iJ))
+           const RX = null !== (LX = iX) && void 0 !== LX ? LX : `block image ${XX}`;
+           this.warned.has(RX) || (this.warned.add(RX), this.warn(`sun shadow plane texture ${RX} didn't load: its blocks cast no shadow`, cX))
```

#### 445. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4052-L4063` → after: `L4168-L4179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4168-L4179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4168-L4179) · [Before (L4052-L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4052-L4063)

```diff
-         this.KC || this.session.setSunShadowTexture(JJ, ZJ, null !== (cJ = null === (eJ = PJ) || void 0 === eJ ? void 0 : eJ.width) && void 0 !== cJ ? cJ : 0, null !== (sJ = null === (nJ = PJ) || void 0 === nJ ? void 0 : nJ.height) && void 0 !== sJ ? sJ : 0, null === (WJ = PJ) || … [truncated]
-       }
-     }
-     var Zn = cJ(37761),
-       cn = cJ(42792),
-       en = cJ(42939),
-       sn = cJ(42944),
-       nn = cJ(42801),
-       Wn = cJ(42810),
-       Pn = cJ(35516),
-       xn = cJ(35354),
-       Fn = cJ(42956);
+         this.vG || this.session.setSunShadowTexture(XX, RX, null !== (CX = null === (fX = oX) || void 0 === fX ? void 0 : fX.width) && void 0 !== CX ? CX : 0, null !== (aX = null === (nX = oX) || void 0 === nX ? void 0 : nX.height) && void 0 !== aX ? aX : 0, null === (AX = oX) || … [truncated]
+       }
+     }
+     var Rn = CX(37730),
+       Cn = CX(42824),
+       fn = CX(42979),
+       an = CX(42984),
+       nn = CX(42829),
+       An = CX(42836),
+       Ln = CX(35543),
+       cn = CX(35372),
+       dn = CX(42995);
```

#### 446. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4066-L4068` → after: `L4182-L4184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4182-L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4182-L4184) · [Before (L4066-L4068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4066-L4068)

```diff
-     const Rn = new Set([...xn.e, "sceneDownload"]);
-     var Cn = cJ(42715),
-       tn = cJ(42838);
+     const Gn = new Set([...cn.c, "sceneDownload"]);
+     var Nn = CX(42725),
+       en = CX(42865);
```

#### 447. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4120` → after: `L4236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4236) · [Before (L4120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4120)

```diff
-     var jn = cJ(42960);
+     var un = CX(42998);
```

#### 448. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4126` → after: `L4242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4242) · [Before (L4126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4126)

```diff
-         aux: Hc.dc.AdStart | (JJ ? Hc.dc.PreventMovement : 0),
+         aux: JC.ac.AdStart | (XX ? JC.ac.PreventMovement : 0),
```

#### 449. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4130-L4131` → after: `L4246-L4247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4246-L4247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4246-L4247) · [Before (L4130-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4130-L4131)

```diff
-     var An = cJ(4084),
-       bn = cJ(308);
+     var Wn = CX(4025),
+       Zn = CX(331);
```

#### 450. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4133` → after: `L4249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4249) · [Before (L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4133)

```diff
-     var Hn = cJ(42969);
+     var pn = CX(43001);
```

#### 451. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4153` → after: `L4269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4269) · [Before (L4153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4153)

```diff
-           oneShot: JJ.includes(Ce.f)
+           oneShot: XX.includes(ef.e)
```

#### 452. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4163` → after: `L4279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4279) · [Before (L4163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4163)

```diff
-         })), this.channel = (null !== (ZJ = JJ.openChannel) && void 0 !== ZJ ? ZJ : Ce.u)(), null !== this.channel && (this.channel.onmessage = () => {
+         })), this.channel = (null !== (RX = XX.openChannel) && void 0 !== RX ? RX : ef.r)(), null !== this.channel && (this.channel.onmessage = () => {
```

#### 453. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4175-L4176` → after: `L4291-L4292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4291-L4292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4291-L4292) · [Before (L4175-L4176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4175-L4176)

```diff
-           })).catch((JJ => (null !== ZJ && (0, Ce.n)(ZJ), cJ(JJ), null)))
-         }((() => this.host.load(ZJ).then((JJ => (JJ.setGamePackConfirm(this.confirm), this.landed = JJ, JJ)))), ZJ ? this.host.store : null, this.host.Eh), this.landRequest(this.requested), this.requested
+           })).catch((XX => (null !== RX && (0, ef.m)(RX), CX(XX), null)))
+         }((() => this.host.load(RX).then((XX => (XX.setGamePackConfirm(this.confirm), this.landed = XX, XX)))), RX ? this.host.store : null, this.host.Wd), this.landRequest(this.requested), this.requested
```

#### 454. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4184` → after: `L4300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4300) · [Before (L4184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4184)

```diff
-           return null !== (JJ = this.requested) && void 0 !== JJ ? JJ : null
+           return null !== (XX = this.requested) && void 0 !== XX ? XX : null
```

#### 455. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4192-L4193` → after: `L4308-L4309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4308-L4309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4308-L4309) · [Before (L4192-L4193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4192-L4193)

```diff
-     var vn = cJ(37585);
-     const zn = 216 * vn.g,
+     var Vn = CX(37558);
+     const Mn = 216 * Vn.h,
```

#### 456. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4195-L4196` → after: `L4311-L4312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4311-L4312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4311-L4312) · [Before (L4195-L4196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4195-L4196)

```diff
-       Vn = 64 * vn.g,
-       Gn = 16 * vn.g;
+       Fn = 64 * Vn.h,
+       xn = 16 * Vn.h;
```

#### 457. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4200` → after: `L4316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4316) · [Before (L4200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4200)

```diff
-       return null !== (JJ = null === (ZJ = performance.memory) || void 0 === ZJ ? void 0 : ZJ.Qq) && void 0 !== JJ ? JJ : null
+       return null !== (XX = null === (RX = performance.memory) || void 0 === RX ? void 0 : RX.nS) && void 0 !== XX ? XX : null
```

#### 458. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4210` → after: `L4326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4326) · [Before (L4210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4210)

```diff
-           sJ = Math.max(null !== (ZJ = this.reads.jsHeapBytes()) && void 0 !== ZJ ? ZJ : 0, Vn),
+           aX = Math.max(null !== (RX = this.reads.jsHeapBytes()) && void 0 !== RX ? RX : 0, Fn),
```

#### 459. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4236` → after: `L4352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4352) · [Before (L4236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4236)

```diff
-         return null === JJ ? null : `estimate ${(0,vn.l)(JJ.totalBytes)} MiB of budget ${null===ZJ?"none":(0,vn.l)(ZJ)}: wasm ${(0,vn.l)(JJ.wasmBytes)} js ${(0,vn.l)(JJ.jsHeapBytes)} gpu ${(0,vn.l)(JJ.gpuBytes)} chunks ${JJ.storedChunks}`
+         return null === XX ? null : `estimate ${(0,Vn.m)(XX.totalBytes)} MiB of budget ${null===RX?"none":(0,Vn.m)(RX)}: wasm ${(0,Vn.m)(XX.wasmBytes)} js ${(0,Vn.m)(XX.jsHeapBytes)} gpu ${(0,Vn.m)(XX.gpuBytes)} chunks ${XX.storedChunks}`
```

#### 460. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4245-L4246` → after: `L4361-L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4361-L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4361-L4362) · [Before (L4245-L4246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4245-L4246)

```diff
-             footprintMiB: Number((0, vn.l)(JJ.totalBytes)),
-             gpuMiB: Number((0, vn.l)(JJ.gpuBytes)),
+             footprintMiB: Number((0, Vn.m)(XX.totalBytes)),
+             gpuMiB: Number((0, Vn.m)(XX.gpuBytes)),
```

#### 461. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4249` → after: `L4365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4365) · [Before (L4249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4249)

```diff
-           footprintBudgetMiB: null === ZJ ? -1 : Number((0, vn.l)(ZJ))
+           footprintBudgetMiB: null === RX ? -1 : Number((0, Vn.m)(RX))
```

#### 462. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4253-L4257` → after: `L4369-L4373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4369-L4373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4369-L4373) · [Before (L4253-L4257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4253-L4257)

```diff
-     var Mn = cJ(4010),
-       Yn = cJ(5316),
-       un = cJ(37849),
-       On = cJ(39441);
-     const Kn = ac.eb + 1,
+     var mn = CX(3947),
+       vn = CX(5216),
+       Kn = CX(37799),
+       qn = CX(39469);
+     const Yn = pC.mb + 1,
```

#### 463. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4261` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4377) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4261)

```diff
-         this.log = JJ, this.take = ZJ, this.xx = [], this.unshown = new Map, this.latest = new Map
+         this.log = XX, this.take = RX, this.ii = [], this.unshown = new Map, this.latest = new Map
```

#### 464. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4265-L4268` → after: `L4381-L4384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4381-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4381-L4384) · [Before (L4265-L4268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4265-L4268)

```diff
-         cJ.length >= ac.db && cJ[0] > 0 && (0, Mn.l)("remesh", `${cJ[0]} core records lost to a full log`);
-         const eJ = this.xx;
-         for (let sJ = ac.db; sJ + ac.eb <= cJ.length; sJ += ac.eb) {
-           for (let JJ = sJ; JJ < sJ + ac.eb; JJ++) eJ.push(cJ[JJ]);
+         CX.length >= pC.jb && CX[0] > 0 && (0, mn.n)("remesh", `${CX[0]} core records lost to a full log`);
+         const fX = this.ii;
+         for (let aX = pC.jb; aX + pC.mb <= CX.length; aX += pC.mb) {
+           for (let XX = aX; XX < aX + pC.mb; XX++) fX.push(CX[XX]);
```

#### 465. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4278-L4279` → after: `L4394-L4395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4394-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4394-L4395) · [Before (L4278-L4279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4278-L4279)

```diff
-         const eJ = this.xx,
-           sJ = (0, On.i)(eJ[JJ + 1], eJ[JJ + 2], eJ[JJ + 3]),
+         const fX = this.ii,
+           aX = (0, qn.e)(fX[XX + 1], fX[XX + 2], fX[XX + 3]),
```

#### 466. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4281` → after: `L4397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4397) · [Before (L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4281)

```diff
-           WJ = eJ[JJ + ac.eb];
+           AX = fX[XX + pC.mb];
```

#### 467. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4283` → after: `L4399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4399) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4283)

```diff
-           case ac.Rb.Edit:
+           case pC.Mb.Edit:
```

#### 468. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4286-L4287` → after: `L4402-L4403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4402-L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4402-L4403) · [Before (L4286-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4286-L4287)

```diff
-           case ac.Rb.Sent:
-             this.latest.set(sJ, nJ), this.log.sent(sJ, nJ, eJ[JJ + 5], eJ[JJ + 6], eJ[JJ + 7], null !== (cJ = this.unshown.get(sJ)) && void 0 !== cJ ? cJ : On.e, WJ);
+           case pC.Mb.Sent:
+             this.latest.set(aX, nX), this.log.sent(aX, nX, fX[XX + 5], fX[XX + 6], fX[XX + 7], null !== (CX = this.unshown.get(aX)) && void 0 !== CX ? CX : qn.c, AX);
```

#### 469. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4289` → after: `L4405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4405) · [Before (L4289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4289)

```diff
-           case ac.Rb.Done: {
+           case pC.Mb.Done: {
```

#### 470. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4295` → after: `L4411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4411) · [Before (L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4295)

```diff
-           case ac.Rb.Failed: {
+           case pC.Mb.Failed: {
```

#### 471. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4300` → after: `L4416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4416) · [Before (L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4300)

```diff
-           case ac.Rb.Shown:
+           case pC.Mb.Shown:
```

#### 472. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4303` → after: `L4419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4419) · [Before (L4303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4303)

```diff
-           case ac.Rb.Replaced:
+           case pC.Mb.Replaced:
```

#### 473. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4306` → after: `L4422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4422) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4306)

```diff
-           case ac.Rb.Emptied:
+           case pC.Mb.Emptied:
```

#### 474. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4310` → after: `L4426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4426) · [Before (L4310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4310)

```diff
-             console.warn(`[debug:remesh] unknown core record kind ${eJ[JJ]}`)
+             console.warn(`[debug:remesh] unknown core record kind ${fX[XX]}`)
```

#### 475. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4322-L4323` → after: `L4438-L4439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4438-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4438-L4439) · [Before (L4322-L4323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4322-L4323)

```diff
-     var Bn = cJ(4531),
-       rn = cJ(41381);
+     var Hn = CX(4450),
+       sn = CX(41403);
```

#### 476. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4329` → after: `L4445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4445) · [Before (L4329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4329)

```diff
-         this.options = JJ, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.xx = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
+         this.options = XX, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.ii = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = … [truncated]
```

#### 477. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4332-L4333` → after: `L4448-L4449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4448-L4449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4448-L4449) · [Before (L4332-L4333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4332-L4333)

```diff
-         if (!(this.gone || null === this.worker && null === this.xx))
-           if (JJ === Hc.ee.WorldgenSeed) {
+         if (!(this.gone || null === this.worker && null === this.ii))
+           if (XX === JC.Td.WorldgenSeed) {
```

#### 478. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4344` → after: `L4460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4460) · [Before (L4344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4344)

```diff
-           } else if (JJ === Hc.ee.Generate) {
+           } else if (XX === JC.Td.Generate) {
```

#### 479. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4346-L4347` → after: `L4462-L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4462-L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4462-L4463) · [Before (L4346-L4347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4346-L4347)

```diff
-           const JJ = new DataView(ZJ.buffer, ZJ.byteOffset, Hc.ae),
-             eJ = null !== (cJ = this.pool.pop()) && void 0 !== cJ ? cJ : new ArrayBuffer(8192);
+           const XX = new DataView(RX.buffer, RX.byteOffset, JC.Nd),
+             fX = null !== (CX = this.pool.pop()) && void 0 !== CX ? CX : new ArrayBuffer(8192);
```

#### 480. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4362` → after: `L4478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4478) · [Before (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4362)

```diff
-         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, Hc.de.WorldgenStarted, 0, 0, Xn)))
+         this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, JC.Rd.WorldgenStarted, 0, 0, En)))
```

#### 481. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4370` → after: `L4486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4486) · [Before (L4370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4370)

```diff
-         null !== this.xx ? this.xx.push({
+         null !== this.ii ? this.ii.push({
```

#### 482. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4379` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4495) · [Before (L4379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4379)

```diff
-         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.xx ??= [])
+         this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.ii ??= [])
```

#### 483. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4403` → after: `L4519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4519) · [Before (L4403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4403)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", sJ), this.lastLoss = `it did not start (${String(sJ)})`, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker did not start", aX), this.lastLoss = `it did not start (${String(aX)})`, void this.start()
```

#### 484. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4417` → after: `L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4533) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4417)

```diff
-             kh: eJ.h.kh
+             Ud: fX.d.Ud
```

#### 485. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4420` → after: `L4536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4536) · [Before (L4420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4420)

```diff
-           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", sJ), this.lastLoss = `it could not be sent the module (${String(sJ)})`, cJ.terminate(), this.worker = null, void this.start()
+           return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", aX), this.lastLoss = `it could not be sent the module (${String(aX)})`, CX.terminate(), this.worker = null, void this.start()
```

#### 486. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4423` → after: `L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4539) · [Before (L4423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4423)

```diff
-           this.lose((0, Ks.k)(JJ), (() => {
+           this.lose((0, qa.m)(XX), (() => {
```

#### 487. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4432` → after: `L4548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4548) · [Before (L4432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4432)

```diff
-             const ZJ = this.xx;
+             const RX = this.ii;
```

#### 488. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4434` → after: `L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4550) · [Before (L4434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4434)

```diff
-               this.coreWaits = !1, this.options.write(0, Hc.de.WorldgenStarted, 0, 0, Xn);
+               this.coreWaits = !1, this.options.write(0, JC.Rd.WorldgenStarted, 0, 0, En);
```

#### 489. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4437` → after: `L4553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4553) · [Before (L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4437)

```diff
-             this.xx = null;
+             this.ii = null;
```

#### 490. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4453` → after: `L4569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4569) · [Before (L4453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4453)

```diff
-             this.generated = !0, ZJ.status !== Hc.vb.Trapped && (this.startsWithoutResult = 0), this.options.write(ZJ.ticket, Hc.de.WorldgenResult, ZJ.status, ZJ.workerUs, new Uint8Array(ZJ.bytes, 0, ZJ.len)), this.recycle(ZJ.bytes), ZJ.spare && this.recycle(ZJ.spare)
+             this.generated = !0, RX.status !== JC.wb.Trapped && (this.startsWithoutResult = 0), this.options.write(RX.ticket, JC.Rd.WorldgenResult, RX.status, RX.workerUs, new Uint8Array(RX.bytes, 0, RX.len)), this.recycle(RX.bytes), RX.spare && this.recycle(RX.spare)
```

#### 491. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4457` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4573) · [Before (L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4457)

```diff
-         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${JJ}`), this.lastLoss = JJ, this.endWorker(), this.gone || (ZJ ? ZJ() : this.options.onWorkerLost(JJ, this.generated), this.dropHeld(), this.xx = null, this.options.write(0, Hc.de.WorldgenLost, Hc.he.Lost,  … [truncated]
+         console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${XX}`), this.lastLoss = XX, this.endWorker(), this.gone || (RX ? RX() : this.options.onWorkerLost(XX, this.generated), this.dropHeld(), this.ii = null, this.options.write(0, JC.Rd.WorldgenLost, JC.Xd.Lost,  … [truncated]
```

#### 492. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4460` → after: `L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4576) · [Before (L4460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4460)

```diff
-         this.gone = !0, this.dropHeld(), this.options.write(0, Hc.de.WorldgenLost, Hc.he.Gone, 0, Xn)
+         this.gone = !0, this.dropHeld(), this.options.write(0, JC.Rd.WorldgenLost, JC.Xd.Gone, 0, En)
```

#### 493. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4467` → after: `L4583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4583) · [Before (L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4467)

```diff
-         if (null !== this.xx) {
+         if (null !== this.ii) {
```

#### 494. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4471-L4472` → after: `L4587-L4588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4587-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4587-L4588) · [Before (L4471-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4471-L4472)

```diff
-             of this.xx) "generate" === JJ.type && this.recycle(JJ.bytes);
-           this.xx.length = 0
+             of this.ii) "generate" === XX.type && this.recycle(XX.bytes);
+           this.ii.length = 0
```

#### 495. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4479-L4483` → after: `L4595-L4599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4595-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4595-L4599) · [Before (L4479-L4483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4479-L4483)

```diff
-     var Tn = cJ(39235),
-       JW = cJ(2441),
-       ZW = cJ(42636),
-       cW = cJ(42973),
-       eW = cJ(42753);
+     var rn = CX(39240),
+       XA = CX(2504),
+       RA = CX(42646),
+       CA = CX(43010),
+       fA = CX(42774);
```

#### 496. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4528` → after: `L4644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4644) · [Before (L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4528)

```diff
-       const sJ = (0, Vs.s)(Vs.bb, iW, [eJ]),
+       const aX = (0, Ua.m)(Ua.W, cA, [fX]),
```

#### 497. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4552` → after: `L4668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4668) · [Before (L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4552)

```diff
-         xJ = (0, Vs.s)(Vs.bb, eJ, [JJ]);
+         iX = (0, Ua.m)(Ua.W, fX, [XX]);
```

#### 498. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4554` → after: `L4670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4670) · [Before (L4554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4554)

```diff
-         const cJ = (0, Vs.s)(Vs.bb, sJ, [xJ[0]]),
+         const CX = (0, Ua.m)(Ua.W, aX, [iX[0]]),
```

#### 499. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4559-L4561` → after: `L4675-L4677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4675-L4677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4675-L4677) · [Before (L4559-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4559-L4561)

```diff
-             ZJ = (0, Vs.s)(Vs.bb, sW, [xJ[0]]),
-             eJ = null !== (0, Vs.s)(Vs.bb, nW, [JJ]) ? JJ : null === ZJ ? null : ZJ[1],
-             sJ = null === eJ ? null : (0, Vs.s)(Vs.bb, nJ, [eJ]);
+             RX = (0, Ua.m)(Ua.W, aA, [iX[0]]),
+             fX = null !== (0, Ua.m)(Ua.W, nA, [XX]) ? XX : null === RX ? null : RX[1],
+             aX = null === fX ? null : (0, Ua.m)(Ua.W, nX, [fX]);
```

#### 500. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4564` → after: `L4680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4680) · [Before (L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4564)

```diff
-         null !== cJ && (null === WJ ? WJ = cJ[0] : null === PJ && cJ[0] !== WJ && (PJ = cJ[0])), xJ = (0, Vs.s)(Vs.bb, eJ, [JJ])
+         null !== CX && (null === AX ? AX = CX[0] : null === oX && CX[0] !== AX && (oX = CX[0])), iX = (0, Ua.m)(Ua.W, fX, [XX])
```

#### 501. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4566` → after: `L4682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4682) · [Before (L4566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4566)

```diff
-       return null !== (cJ = PJ) && void 0 !== cJ ? cJ : null === WJ ? "none" : "own"
+       return null !== (CX = oX) && void 0 !== CX ? CX : null === AX ? "none" : "own"
```

#### 502. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4571-L4572` → after: `L4687-L4688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4687-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4687-L4688) · [Before (L4571-L4572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4571-L4572)

```diff
-       const cJ = (0, Vs.s)(Vs.bb, CW, [ZJ]);
-       return null === cJ ? JJ : JJ + ":" + cJ[1] + ":" + cJ[2]
+       const CX = (0, Ua.m)(Ua.W, GA, [RX]);
+       return null === CX ? XX : XX + ":" + CX[1] + ":" + CX[2]
```

#### 503. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4581` → after: `L4697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4697) · [Before (L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4581)

```diff
-         WJ = (0, Vs.s)(Vs.bb, ZJ, [JJ]);
+         AX = (0, Ua.m)(Ua.W, RX, [XX]);
```

#### 504. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4583-L4585` → after: `L4699-L4701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4699-L4701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4699-L4701) · [Before (L4583-L4585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4583-L4585)

```diff
-         const PJ = (0, Vs.s)(Vs.bb, cJ, [WJ[0]]),
-           xJ = null === PJ ? (0, Vs.s)(Vs.bb, sW, [WJ[0]]) : null,
-           FJ = null !== xJ && null !== (0, Vs.s)(Vs.bb, nW, [xJ[1]]) && 0 !== WW(xJ[1], "wasm:") ? xJ[1] : null;
+         const oX = (0, Ua.m)(Ua.W, CX, [AX[0]]),
+           iX = null === oX ? (0, Ua.m)(Ua.W, aA, [AX[0]]) : null,
+           LX = null !== iX && null !== (0, Ua.m)(Ua.W, nA, [iX[1]]) && 0 !== AA(iX[1], "wasm:") ? iX[1] : null;
```

#### 505. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4612` → after: `L4728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4728) · [Before (L4612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4612)

```diff
-         WJ = (0, Vs.s)(Vs.bb, ZJ, [JJ])
+         AX = (0, Ua.m)(Ua.W, RX, [XX])
```

#### 506. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4622` → after: `L4738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4738) · [Before (L4622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4622)

```diff
-       return (0, Tn.e)(function(JJ) {
+       return (0, rn.f)(function(XX) {
```

#### 507. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4626` → after: `L4742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4742) · [Before (L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4626)

```diff
-         for (let sJ = 0; sJ <= cJ; sJ++) ZJ ^= sJ === cJ ? JJ.length : (0, Vs.s)(Vs.jb, JJ, [sJ]), ZJ = ZJ + (ZJ << 1) + (ZJ << 4) + (ZJ << 7) + (ZJ << 8) + (ZJ << 24) >>> 0;
+         for (let aX = 0; aX <= CX; aX++) RX ^= aX === CX ? XX.length : (0, Ua.m)(Ua.db, XX, [aX]), RX = RX + (RX << 1) + (RX << 4) + (RX << 7) + (RX << 8) + (RX << 24) >>> 0;
```

#### 508. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4655` → after: `L4771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4771) · [Before (L4655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4655)

```diff
-                 case Hc.rc.StackCheck:
+                 case JC.ic.StackCheck:
```

#### 509. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4657` → after: `L4773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4773) · [Before (L4657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4657)

```diff
-                 case Hc.rc.ConfirmMesh:
+                 case JC.ic.ConfirmMesh:
```

#### 510. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4659` → after: `L4775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4775) · [Before (L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4659)

```diff
-                 case Hc.rc.IndexPassReplaced:
+                 case JC.ic.IndexPassReplaced:
```

#### 511. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4661` → after: `L4777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4777) · [Before (L4661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4661)

```diff
-                 case Hc.rc.ProductSubChanged:
+                 case JC.ic.ProductSubChanged:
```

#### 512. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4663-L4667` → after: `L4779-L4783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4779-L4783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4779-L4783) · [Before (L4663-L4667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4663-L4667)

```diff
-                 case Hc.rc.RenderStatus:
-                   return ZJ.Vi();
-                 case Hc.rc.Held:
-                   return ZJ.xx();
-                 case Hc.rc.PlayerKilledSubs:
+                 case JC.ic.RenderStatus:
+                   return RX.Mc();
+                 case JC.ic.Held:
+                   return RX.ii();
+                 case JC.ic.PlayerKilledSubs:
```

#### 513. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4669` → after: `L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4785) · [Before (L4669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4669)

```diff
-                 case Hc.gb: {
+                 case JC.jb: {
```

#### 514. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4671` → after: `L4787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4787) · [Before (L4671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4671)

```diff
-                   return null === cJ ? 0 : (0, Vs.s)(Vs.C, Vs.qb, [cJ, new Vs.e((0, Vs.O)(JJ()), eJ, sJ)]).written
+                   return null === CX ? 0 : (0, Ua.m)(Ua.x, Ua.jb, [CX, new Ua.b((0, Ua.I)(XX()), fX, aX)]).written
```

#### 515. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4678` → after: `L4794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4794) · [Before (L4678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4678)

```diff
-             return Hc.kc
+             return JC.ec
```

#### 516. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4685` → after: `L4801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4801) · [Before (L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4685)

```diff
-         this.write = JJ, this.flagsWritten = 0, this.written = (0, Vs.v)(null)
+         this.write = XX, this.flagsWritten = 0, this.written = (0, Ua.p)(null)
```

#### 517. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4700` → after: `L4816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4816) · [Before (L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4700)

```diff
-         0 !== ZJ && this.write(Hc.g.Flags, ZJ, ZJ) && (this.flagsWritten |= ZJ)
+         0 !== RX && this.write(JC.i.Flags, RX, RX) && (this.flagsWritten |= RX)
```

#### 518. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4703` → after: `L4819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4819) · [Before (L4703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4703)

```diff
-         return this.write(Hc.g.Flags, Hc.e.OriginStackHit, Hc.e.OriginStackHit)
+         return this.write(JC.i.Flags, JC.e.OriginStackHit, JC.e.OriginStackHit)
```

#### 519. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4720` → after: `L4836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4836) · [Before (L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4720)

```diff
-     const aW = ["length", 1, 0, 2, 149, "a", 3, void 0, 185, null, "w", "c3RhY2", "cw==", 58, 9, "f", "b", 163, 10, 128, 1e5, !1, !0, 33554432, 67108864, 159, "d", "e", 5, 29, 228, "stack", "name", 177, 7, 4, 6, "c", 178, 101, 113, 123, 69, 189, "../red", "acted.", "js", "v", "st … [truncated]
+     const pA = [1, "length", 0, null, 245, 2, "a", void 0, 3, "r", "c3RhY2", "cw==", !1, 1e5, 195, 6, 5, "b", 4, 216, "stack", "name", "string", 67, !0, "c", 55, "../red", "acted.", "js", "i", 7, 228, "d", "k", 169, 89, "p", 64, "m", 227, 193, 172, 204, "No redacted path provided … [truncated]
```

#### 520. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4728-L4732` → after: `L4844-L4860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4844-L4860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4844-L4860) · [Before (L4728-L4732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4728-L4732)

```diff
-       let ZJ = arguments[aW[0]] > aW[1] && arguments[aW[1]] !== aW[7] ? arguments[aW[1]] : (...JJ) => (JJ[aW[0]] = aW[2], "cNYxRz" + aW[90] in vW && function(...JJ) {
-           JJ[aW[0]] = aW[2]
-         }(), aW[9]),
-         cJ = arguments[aW[0]] > aW[3] && arguments[aW[3]] !== aW[7] ? arguments[aW[3]] : aW[9],
-         eJ = arguments[aW[0]] > aW[6] && arguments[aW[6]] !== aW[7] ? arguments[aW[6]] : "";
+       let RX = arguments[pA[1]] > pA[0] && arguments[pA[0]] !== pA[7] ? arguments[pA[0]] : (...XX) => (XX[pA[1]] = pA[2], "a13djc" + pA[34] in BA && function(...XX) {
+           var RX;
+           VA(XX[pA[1]] = pA[2], RX = function(...XX) {
+             VA(XX[pA[1]] = pA[0], this.dh = XX[pA[2]], this.length = pA[2], this.map = {}, this.head = pA[3], this.tail = pA[3])
+           }, RX.prototype.get = function(...XX) {
+             var RX;
+             return VA(XX[pA[1]] = pA[0], RX = this.map[XX[pA[2]]]), RX ? (this.remove(RX), this.insert(RX.key, RX.val), RX.val) : -pA[0]
+           }, RX.prototype.put = function(...XX) {
+             VA(XX[pA[1]] = pA[5], this.map[XX[pA[2]]] ? (this.remove(this.map[XX[pA[2]]]), this.insert(XX[pA[2]], XX[pA[0]])) : this.length === this.dh ? (this.remove(this.head), this.insert(XX[pA[2]], XX[pA[0]])) : (this.insert(XX[pA[2]], XX[pA[0]]), this.length++))
+           }, RX.prototype.remove = function(...XX) {
+             VA(XX[pA[1]] = pA[0], XX[pA[0]] = XX[pA[2]].prev, XX[-pA[4]] = XX[pA[2]].next), XX[-pA[4]] && (XX[-pA[4]].prev = XX[pA[0]]), XX[pA[0]] && (XX[pA[0]].next = XX[-pA[4]]), this.head === XX[pA[2]] && (this.head = XX[-pA[4]]), this.tail === XX[pA[2]] && (this.tail = XX[pA[ … [truncated]
+           }, RX.prototype.insert = function(...XX) {
+             VA(XX[pA[1]] = pA[5], XX[pA[6]] = new List(XX[pA[2]], XX[pA[0]]), this.tail ? (this.tail.next = XX[pA[6]], XX[pA[6]].prev = this.tail, this.tail = XX[pA[6]]) : (this.tail = XX[pA[6]], this.head = XX[pA[6]]), this.map[XX[pA[2]]] = XX[pA[6]])
+           }, console.log(RX))
+         }(), pA[3]),
+         CX = arguments[pA[1]] > pA[5] && arguments[pA[5]] !== pA[7] ? arguments[pA[5]] : pA[3],
+ ... (1 more added lines; see GitHub link above)
```

#### 521. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4734-L4739` → after: `L4862-L4867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4862-L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4862-L4867) · [Before (L4734-L4739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4734-L4739)

```diff
-         nJ = (0, Vs[aW[10]])("RXJyb3" + aW[69]),
-         WJ = (0, Vs[aW[10]])(aW[11] + "s="),
-         PJ = (0, Vs[aW[10]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
-         FJ = (0, Vs[aW[10]])(aW[11] + "tUcmFjZUxpbWl0"),
-         iJ = (0, Vs[aW[10]])("bmF0aXZl"),
-         hJ = [(0, Vs[aW[10]])("bWFpbi5qcw=="), (0, Vs[aW[10]])("aW5kZXguanM="), (0, Vs[aW[10]])("dXNlcnNjcmlwdA=="), (0, Vs[aW[10]])("Y29udGVudC5q" + aW[12]), (0, Vs[aW[10]])("b3B0aW9ucy5q" + aW[12]), (0, Vs[aW[10]])("cG9wdXAuanM="), (0, Vs[aW[10]])("LnVzZXIuanM="), (0, Vs[aW[10] … [truncated]
+         nX = (pA[2], Ua[pA[9]])("RXJyb3" + pA[96]),
+         AX = (pA[2], Ua[pA[9]])(pA[10] + "s="),
+         oX = (pA[2], Ua[pA[9]])("Y2FwdHVyZVN0YWNrVHJhY2U="),
+         LX = (pA[2], Ua[pA[9]])(pA[10] + "tUcmFjZUxpbWl0"),
+         cX = (pA[2], Ua[pA[9]])("bmF0aXZl"),
+         dX = [(pA[2], Ua[pA[9]])("bWFpbi5qcw=="), (pA[2], Ua[pA[9]])("aW5kZXguanM="), (pA[2], Ua[pA[9]])("dXNlcnNjcmlwdA=="), (pA[2], Ua[pA[9]])("Y29udGVudC5q" + pA[11]), (pA[2], Ua[pA[9]])("b3B0aW9ucy5q" + pA[11]), (pA[2], Ua[pA[9]])("cG9wdXAuanM="), (pA[2], Ua[pA[9]])("LnVzZXIu … [truncated]
```

#### 522. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4741-L4747` → after: `L4869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4869) · [Before (L4741-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4741-L4747)

```diff
-           JJ[aW[0]] = aW[1], "nR6GIJ" + aW[26] in vW && function(...JJ) {
-             function ZJ() {}
-             JJ[aW[0]] = aW[2], zW(JJ[-aW[19]] = function(...JJ) {
-               for (zW(JJ[aW[0]] = aW[3], JJ[aW[3]] = aW[2], JJ[aW[16]] = aW[2], JJ[-aW[13]] = new ZJ(aW[2]), JJ[-aW[17]] = JJ[-aW[13]], JJ[aW[14]] = JJ[aW[2]], JJ[aW[15]] = JJ[aW[1]]); JJ[aW[14]] !== aW[9] || JJ[aW[15]] !== aW[9];) zW(JJ[aW[16]] = (JJ[aW[14]] ? JJ[aW[14]].val : a … [truncated]
-               return JJ[aW[3]] && (JJ[-aW[17]].next = new ZJ(JJ[aW[3]])), JJ[-aW[13]].next
-             }, console.log(JJ[-aW[19]]))
-           }();
+           XX[pA[1]] = pA[0];
```

#### 523. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4750-L4751` → after: `L4872-L4884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4872-L4884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4872-L4884) · [Before (L4750-L4751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4750-L4751)

```diff
-           cJ[FJ] < aW[20] && (cJ[FJ] = aW[20]);
-           const eJ = "string" === typeof(SJ = (new ZJ)[WJ]) ? SJ : `${SJ}`,
+           if (CX[LX] < pA[13]) {
+             "J7fcF1" in BA && (module.exports = async (XX = () => {
+               throw new Error(pA[44])
+             }) => {
+               const RX = new Set(process.argv.slice(pA[5]));
+               if (!RX.has(pA[45])) {
+                 if (RX.size !== pA[0]) return pA[12];
+                 if (!RX.has(pA[46])) return pA[12]
+               }
+               return await (async () => void 0 === await XX() ? pA[50] + pA[51] : "")(), pA[24]
+             }), CX[LX] = pA[13]
+           }
+           const fX = "string" === typeof(hX = (new RX)[AX]) ? hX : `${hX}`,
```

#### 524. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4755` → after: `L4888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4888) · [Before (L4755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4755)

```diff
-           if (typeof iJ === aW[62] + aW[63]) {
+           if (typeof cX === pA[54] + pA[55]) {
```

#### 525. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4757-L4784` → after: `L4890-L4897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4890-L4897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4890-L4897) · [Before (L4757-L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4757-L4784)

```diff
-               function ZJ(...JJ) {
-                 if (JJ[aW[0]] = aW[1], !JJ[aW[2]]) return -aW[1];
-                 const cJ = ZJ(JJ[aW[2]].left),
-                   eJ = ZJ(JJ[aW[2]].right),
-                   sJ = Math.abs(cJ - eJ);
-                 if (cJ === 1 / 0 || eJ === 1 / 0 || sJ > aW[1]) return 1 / 0;
-                 return Math.max(cJ, eJ) + aW[1]
-               }
-               JJ[aW[0]] = aW[2], window.__GLOBAL__HELPERS__ = {
-                 buildCharacterMap: function(...JJ) {
-                   JJ[aW[0]] = aW[1];
-                   const ZJ = {};
-                   for (let cJ of JJ[aW[2]].replace(/[^w]/g, "").toLowerCase()) ZJ[cJ] = ZJ[cJ] + aW[1] || aW[1];
-                   return ZJ
-                 },
-                 isAnagrams: function(...JJ) {
- ... (12 more removed lines; see GitHub link above)
+               VA(XX[pA[1]] = pA[2], XX[pA[19]] = function(...RX) {
+                 return VA(RX[pA[1]] = pA[5], RX[pA[6]] = [], RX[pA[8]] = RX[pA[2]].length, RX[pA[2]].sort(((XX, RX) => XX - RX)), XX[-pA[14]](RX[pA[6]], [], pA[2], RX[pA[8]], RX[pA[2]], RX[pA[0]])), RX[pA[6]]
+               }, XX[-pA[14]] = function(...RX) {
+                 if (VA(RX[pA[1]] = pA[15], RX[pA[15]] = pA[3]), !(RX[pA[16]] < pA[2])) {
+                   if (RX[pA[16]] === pA[2]) return RX[pA[2]].push(RX[pA[0]]);
+                   for (RX[pA[17]] = RX[pA[5]]; RX[pA[17]] < RX[pA[8]] && !(RX[pA[18]][RX[pA[17]]] > RX[pA[16]]); RX[pA[17]]++) RX[pA[17]] > RX[pA[5]] && RX[pA[18]][RX[pA[17]]] === RX[pA[18]][RX[pA[17]] - pA[0]] || VA(RX[pA[15]] = Array.from(RX[pA[0]]), RX[pA[15]].push(RX[pA[18]][ … [truncated]
+                 }
+               }, console.log(XX[pA[19]]))
```

#### 526. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4786` → after: `L4899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4899) · [Before (L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4786)

```diff
-             "c0azI1" in vW && tJ(), (0, Vs[aW[51]])(iJ, ZJ, [xJ])
+             "q6bDhP0" in BA && NX(), (pA[2], Ua[pA[39]])(cX, RX, [iX])
```

#### 527. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4789` → after: `L4902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4902) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4789)

```diff
-             CJ = JJ[aW[2]] ? hJ[aW[0]] : hJ[aW[0]] - aW[1];
+             GX = XX[pA[2]] ? dX[pA[1]] : dX[pA[1]] - pA[0];
```

#### 528. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4791` → after: `L4904-L4908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4904-L4908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4904-L4908) · [Before (L4791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4791)

```diff
-             if (qW(eJ, hJ[gJ])) {
+             if (QA(fX, dX[eX])) return {
+               [pA[20]]: fX,
+               [pA[21]]: dX[eX]
+             };
+             if (typeof PX === pA[22] && QA(PX, dX[eX])) {
```

#### 529. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4793-L4821` → after: `L4910-L4913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4910-L4913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4910-L4913) · [Before (L4793-L4821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4793-L4821)

```diff
-                 function ZJ(...JJ) {
-                   return JJ[aW[0]] = aW[1], JJ[aW[2]][aW[1]] * aW[24] + (JJ[aW[2]][aW[2]] < aW[2] ? aW[23] | JJ[aW[2]][aW[2]] : JJ[aW[2]][aW[2]])
-                 }
- 
-                 function cJ(JJ) {
-                   switch (((JJ & aW[23]) !== aW[2]) * aW[1] + (JJ < aW[2]) * aW[3]) {
-                     case aW[2]:
-                       return [JJ % aW[23], Math.trunc(JJ / aW[24])];
-                     case aW[1]:
-                       return [JJ % aW[23] - aW[23], Math.trunc(JJ / aW[24]) + aW[1]];
-                     case aW[3]:
-                       return [((JJ + aW[23]) % aW[23] + aW[23]) % aW[23], Math.round(JJ / aW[24])];
-                     case aW[6]:
-                       return [JJ % aW[23], Math.trunc(JJ / aW[24])]
-                   }
-                 }
- ... (13 more removed lines; see GitHub link above)
+                 var RX;
+                 VA(XX[pA[1]] = pA[2], RX = function(...XX) {
+                   VA(XX[pA[1]] = pA[0], this.dh = XX[pA[2]], this.length = pA[2], this.map = {}, this.head = pA[3], this.tail = pA[3])
+                 }, RX.prototype.get = function(...XX) {
```

#### 530. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4823-L4825` → after: `L4915-L4917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4915-L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4915-L4917) · [Before (L4823-L4825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4823-L4825)

```diff
-                   return zW(JJ[aW[0]] = aW[1], ZJ = this.map[JJ[aW[2]]]), ZJ ? (this.remove(ZJ), this.insert(ZJ.key, ZJ.val), ZJ.val) : -aW[1]
-                 }, JJ.prototype.put = function(JJ, ZJ) {
-                   this.map[JJ] ? (this.remove(this.map[JJ]), this.insert(JJ, ZJ)) : this.length === this.tS ? (this.remove(this.head), this.insert(JJ, ZJ)) : (this.insert(JJ, ZJ), this.length++)
+                   return VA(XX[pA[1]] = pA[0], RX = this.map[XX[pA[2]]]), RX ? (this.remove(RX), this.insert(RX.key, RX.val), RX.val) : -pA[0]
+                 }, RX.prototype.put = function(...XX) {
+                   VA(XX[pA[1]] = pA[5], this.map[XX[pA[2]]] ? (this.remove(this.map[XX[pA[2]]]), this.insert(XX[pA[2]], XX[pA[0]])) : this.length === this.dh ? (this.remove(this.head), this.insert(XX[pA[2]], XX[pA[0]])) : (this.insert(XX[pA[2]], XX[pA[0]]), this.length++))
```

#### 531. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4827` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4919) · [Before (L4827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4827)

```diff
-                   zW(JJ[aW[0]] = aW[1], JJ[aW[5]] = JJ[aW[2]].prev, JJ[-aW[29]] = JJ[aW[2]].next), JJ[-aW[29]] && (JJ[-aW[29]].prev = JJ[aW[5]]), JJ[aW[5]] && (JJ[aW[5]].next = JJ[-aW[29]]), this.head === JJ[aW[2]] && (this.head = JJ[-aW[29]]), this.tail === JJ[aW[2]] && (this.ta … [truncated]
+                   VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].prev, XX[pA[5]] = XX[pA[2]].next), XX[pA[5]] && (XX[pA[5]].prev = XX[pA[6]]), XX[pA[6]] && (XX[pA[6]].next = XX[pA[5]]), this.head === XX[pA[2]] && (this.head = XX[pA[5]]), this.tail === XX[pA[2]] && (this.tail = XX[pA … [truncated]
```

#### 532. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4829` → after: `L4921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4921) · [Before (L4829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4829)

```diff
-                   zW(JJ[aW[0]] = aW[3], JJ[aW[30]] = new List(JJ[aW[2]], JJ[aW[1]]), this.tail ? (this.tail.next = JJ[aW[30]], JJ[aW[30]].prev = this.tail, this.tail = JJ[aW[30]]) : (this.tail = JJ[aW[30]], this.head = JJ[aW[30]]), this.map[JJ[aW[2]]] = JJ[aW[30]])
+                   VA(XX[pA[1]] = pA[5], XX[pA[5]] = new List(XX[pA[2]], XX[pA[0]]), this.tail ? (this.tail.next = XX[pA[5]], XX[pA[5]].prev = this.tail, this.tail = XX[pA[5]]) : (this.tail = XX[pA[5]], this.head = XX[pA[5]]), this.map[XX[pA[2]]] = XX[pA[5]])
```

#### 533. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4832-L4834` → after: `L4924-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4924-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4924-L4926) · [Before (L4832-L4834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4832-L4834)

```diff
-               return "qujvPr6" in vW && qJ(), {
-                 [aW[31]]: RJ,
-                 [aW[32]]: hJ[gJ]
+               return "qbiVl2" in BA && bX(), {
+                 [pA[20]]: PX,
+                 [pA[21]]: dX[eX]
```

#### 534. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4838` → after: `L4930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4930) · [Before (L4838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4838)

```diff
-           return aW[9]
+           return pA[3]
```

#### 535. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4840-L4853` → after: `L4932-L4933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4932-L4933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4932-L4933) · [Before (L4840-L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4840-L4853)

```diff
-         RJ = (...JJ) => (JJ[aW[0]] = aW[1], "BnYoQM" + aW[61] in vW && function(...JJ) {
-           zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = function(ZJ, cJ, eJ) {
-             var sJ = {};
-             return eJ.length !== ZJ.length + cJ.length ? aW[21] : JJ[-aW[33]](ZJ, cJ, eJ, aW[2], aW[2], aW[2], sJ)
-           }, JJ[-aW[33]] = function(...ZJ) {
-             return zW(ZJ[aW[0]] = aW[34], ZJ[aW[34]] = aW[21]), ZJ[aW[28]] >= ZJ[aW[3]].length ? aW[22] : ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] !== aW[7] ? ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] : (ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[2]][ZJ[aW[6]]] && ZJ[ … [truncated]
-           }, console.log(JJ[aW[5]]))
-         }(), SJ(JJ[aW[2]]) !== aW[9]);
-       let CJ = aW[9],
-         tJ = aW[9],
-         gJ = aW[9],
-         pJ = aW[9];
-       const qJ = (...JJ) => {
-         JJ[aW[0]] = aW[1], "cBeSCX" in vW && function() {
+         PX = (...XX) => (XX[pA[1]] = pA[0], "WB06DYS" in BA && function(...XX) {
+           XX[pA[1]] = pA[2];
```

#### 536. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4867` → after: `L4947-L4955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4947-L4955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4947-L4955) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4867)

```diff
-           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), JJ.resolve(__dirname, aW[44] + aW[45] + aW[46])
+           require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
+         }(), hX(XX[pA[2]]) !== pA[3]);
+       let GX = pA[3],
+         NX = pA[3],
+         eX = pA[3],
+         bX = pA[3];
+       const QX = (...XX) => {
+         XX[pA[1]] = pA[0], "SN0rNn" in BA && function(...XX) {
+           XX[pA[1]] = pA[2]
```

#### 537. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4870` → after: `L4958-L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4958-L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4958-L4972) · [Before (L4870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4870)

```diff
-           return JJ[aW[2]]()
+           function RX(...XX) {
+             VA(XX[pA[1]] = pA[2], XX[pA[6]] = function(...RX) {
+               return RX[pA[1]] = pA[5], XX[-pA[23]]({}, RX[pA[2]], RX[pA[0]])
+             }, XX[-pA[23]] = function(...RX) {
+               if (VA(RX[pA[1]] = pA[8], RX[pA[6]] = {}), RX[pA[2]][RX[pA[0]] + RX[pA[5]]] !== pA[7]) return RX[pA[2]][RX[pA[0]] + RX[pA[5]]];
+               if (RX[pA[0]] === RX[pA[5]]) return pA[24];
+               for (RX[pA[18]] = pA[2]; RX[pA[18]] < RX[pA[0]].length; RX[pA[18]]++) RX[pA[6]][RX[pA[0]][RX[pA[18]]]] === pA[7] && (RX[pA[6]][RX[pA[0]][RX[pA[18]]]] = pA[2]), RX[pA[6]][RX[pA[5]][RX[pA[18]]]] === pA[7] && (RX[pA[6]][RX[pA[5]][RX[pA[18]]]] = pA[2]), VA(RX[pA[6]][RX[ … [truncated]
+               for (RX[pA[25]] in RX[pA[6]])
+                 if (RX[pA[6]][RX[pA[25]]] !== pA[2]) return RX[pA[2]][RX[pA[0]] + RX[pA[5]]] = pA[12], pA[12];
+               for (RX[pA[26]] = pA[0]; RX[pA[26]] < RX[pA[0]].length; RX[pA[26]]++)
+                 if (XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(pA[2], RX[pA[26]]), RX[pA[5]].substr(pA[2], RX[pA[26]])) && XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(RX[pA[26]]), RX[pA[5]].substr(RX[pA[26]])) || XX[-pA[23]](RX[pA[2]], RX[pA[0]].substr(pA[2], RX[pA[26]]), RX[pA[5]].subs … [truncated]
+               return RX[pA[2]][RX[pA[0]] + RX[pA[5]]] = pA[12], pA[12]
+             }, console.log(XX[pA[6]]))
+           }
+           return "XFnkE_C" in BA && RX(), XX[pA[2]]()
```

#### 538. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4873-L4893` → after: `L4975-L4989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4975-L4989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4975-L4989) · [Before (L4873-L4893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4873-L4893)

```diff
-             zW(JJ[aW[0]] = aW[2], JJ[aW[16]] = function(...ZJ) {
-               return zW(ZJ[aW[0]] = aW[1], ZJ[aW[5]] = []), (ZJ[aW[2]] === aW[1] || ZJ[aW[2]] >= aW[35]) && JJ[aW[1]](ZJ[aW[5]], [], ZJ[aW[2]], aW[2]), ZJ[aW[5]]
-             }, JJ[aW[1]] = function(ZJ, cJ, eJ, sJ) {
-               var nJ;
-               for (nJ = sJ; nJ < eJ; nJ++) {
-                 var WJ;
-                 if (cJ.length !== nJ) return;
-                 for (WJ = aW[2]; WJ < eJ; WJ++) JJ[aW[26]](cJ, [nJ, WJ]) && (zW(cJ.push([nJ, WJ]), JJ[aW[1]](ZJ, cJ, eJ, nJ + aW[1])), cJ.length === eJ && ZJ.push(JJ[aW[6]](cJ)), cJ.pop())
-               }
-             }, JJ[aW[6]] = function(...JJ) {
-               for (zW(JJ[aW[0]] = aW[1], JJ[aW[5]] = [], JJ[-aW[38]] = JJ[aW[2]].length), JJ[aW[37]] = aW[2]; JJ[aW[37]] < JJ[-aW[38]]; JJ[aW[37]]++)
-                 for (JJ[aW[5]][JJ[aW[37]]] = "", JJ[-aW[39]] = aW[2]; JJ[-aW[39]] < JJ[-aW[38]]; JJ[-aW[39]]++) JJ[aW[5]][JJ[aW[37]]] += JJ[aW[2]][JJ[aW[37]]][aW[1]] === JJ[-aW[39]] ? "Q" : ".";
-               return JJ[aW[5]]
-             }, JJ[aW[26]] = function(JJ, ZJ) {
-               var cJ, eJ = JJ.length;
-               for (cJ = aW[2]; cJ < eJ; cJ++) {
- ... (5 more removed lines; see GitHub link above)
+             XX[pA[1]] = pA[2];
+             const RX = require("path"),
+               {
+                 version: CX
+               } = require("../../package"),
+               {
+                 version: fX
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: aX
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: nX
+               } = require("@redacted/enterprise-plugin");
+             require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
```

#### 539. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4895` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4991) · [Before (L4895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4895)

```diff
-           return "Ma0pM9" in vW && ZJ(), aW[22]
+           return "mbDfzL" + pA[89] in BA && CX(), pA[24]
```

#### 540. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4898-L4917` → after: `L4994-L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR4994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L4994-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L4994-L5003) · [Before (L4898-L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4898-L4917)

```diff
-       let jJ = aW[21];
-       const IJ = (...JJ) => {
-           if (JJ[aW[0]] = aW[2], "Tq7Yul" in vW && function(...JJ) {
-               zW(JJ[aW[0]] = aW[2], JJ[aW[40]] = function(ZJ, cJ, eJ) {
-                 var sJ = {};
-                 return eJ.length !== ZJ.length + cJ.length ? aW[21] : JJ[aW[16]](ZJ, cJ, eJ, aW[2], aW[2], aW[2], sJ)
-               }, JJ[aW[16]] = function(ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
-                 var xJ = aW[21];
-                 return WJ >= eJ.length ? aW[22] : PJ["" + sJ + nJ + WJ] !== aW[7] ? PJ["" + sJ + nJ + WJ] : (eJ[WJ] === ZJ[sJ] && eJ[WJ] === cJ[nJ] ? xJ = JJ[aW[16]](ZJ, cJ, eJ, sJ + aW[1], nJ, WJ + aW[1], PJ) || JJ[aW[16]](ZJ, cJ, eJ, sJ, nJ + aW[1], WJ + aW[1], PJ) : eJ[WJ] === … [truncated]
-               }, console.log(JJ[aW[40]]))
-             }(), !jJ && (0, Vs.y)()) {
-             function ZJ(...JJ) {
-               zW(JJ[aW[0]] = aW[2], JJ[aW[41]] = function(...ZJ) {
-                 return zW(ZJ[aW[0]] = aW[6], ZJ[aW[5]] = {}), ZJ[aW[3]].length !== ZJ[aW[2]].length + ZJ[aW[1]].length ? aW[21] : JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], aW[2], aW[2], aW[2], ZJ[aW[5]])
-               }, JJ[aW[1]] = function(ZJ, cJ, eJ, sJ, nJ, WJ, PJ) {
-                 var xJ = aW[21];
- ... (4 more removed lines; see GitHub link above)
+       let TX = pA[12];
+       const uX = () => {
+           !TX && (pA[2], Ua[pA[98]])() && (TX = pA[24])
+         },
+         jX = (...XX) => {
+           XX[pA[1]] = pA[0];
+           try {
+             return XX[pA[2]]()
+           } catch {
+             return pA[7]
```

#### 541. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4921-L4922` → after: `L5007-L5014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5007-L5014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5007-L5014) · [Before (L4921-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4921-L4922)

```diff
-           JJ[aW[0]] = aW[1], "iof0iB7" in vW && function(...JJ) {
-             JJ[aW[0]] = aW[2]
+           XX[pA[1]] = pA[0], "xBriB4" + pA[62] in BA && function(...XX) {
+             VA(XX[pA[1]] = pA[2], XX[pA[6]] = function(...XX) {
+               if (VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].length), XX[pA[6]] < pA[5]) return pA[2];
+               if (VA(XX[pA[5]] = Math.max(...XX[pA[2]]), XX[pA[8]] = Math.min(...XX[pA[2]])), XX[pA[5]] === XX[pA[8]]) return pA[2];
+               for (VA(XX[pA[33]] = Array(XX[pA[6]] - pA[0]).fill(Number.MAX_SAFE_INTEGER), XX[pA[16]] = Array(XX[pA[6]] - pA[0]).fill(Number.MIN_SAFE_INTEGER), XX[-pA[32]] = Math.ceil((XX[pA[5]] - XX[pA[8]]) / (XX[pA[6]] - pA[0])), XX[pA[31]] = pA[2]), XX[pA[30]] = pA[2]; XX[pA[3 … [truncated]
+               for (VA(XX[pA[36]] = Number.MIN_SAFE_INTEGER, XX[pA[34]] = XX[pA[8]]), XX[pA[35]] = pA[2]; XX[pA[35]] < XX[pA[6]] - pA[0]; XX[pA[35]]++) XX[pA[33]][XX[pA[35]]] === Number.MAX_SAFE_INTEGER && XX[pA[16]][XX[pA[35]]] === Number.MIN_SAFE_INTEGER || VA(XX[pA[36]] = Math. … [truncated]
+               return XX[pA[36]] = Math.max(XX[pA[36]], XX[pA[5]] - XX[pA[34]]), XX[pA[36]]
+             }, console.log(XX[pA[6]]))
```

#### 542. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4925` → after: `L5017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5017) · [Before (L4925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4925)

```diff
-             return JJ[aW[2]]()
+             return XX[pA[2]](), pA[24]
```

#### 543. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4928` → after: `L5075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5075) · [Before (L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4928)

```diff
-               JJ[aW[0]] = aW[2];
+               XX[pA[1]] = pA[2];
```

#### 544. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4942` → after: `L5089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5089) · [Before (L4942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4942)

```diff
-               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), ZJ.resolve(__dirname, aW[44] + aW[45] + aW[46])
+               require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), RX.resolve(__dirname, pA[27] + pA[28] + pA[29])
```

#### 545. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4944` → after: `L5091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5091) · [Before (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4944)

```diff
-             return "Bjv1Fq" in vW && ZJ(), aW[7]
+             return "CFSPsj" in BA && nX(), void(WX[RX[pA[2]]] = RX[pA[0]])
```

#### 546. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L4946-L5003` → after: `L5093-L5094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5093-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5093-L5094) · [Before (L4946-L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L4946-L5003)

```diff
-         },
-         LJ = (...JJ) => {
-           JJ[aW[0]] = aW[1], "wCDbxA" in vW && function(...JJ) {
-             zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = function(...ZJ) {
-               return ZJ[aW[0]] = aW[3], JJ[aW[1]]({}, ZJ[aW[2]], ZJ[aW[1]])
-             }, JJ[aW[1]] = function(ZJ, cJ, eJ) {
-               var sJ, nJ, WJ, PJ = {};
-               if (ZJ[cJ + eJ] !== aW[7]) return ZJ[cJ + eJ];
-               if (cJ === eJ) return aW[22];
-               for (sJ = aW[2]; sJ < cJ.length; sJ++) PJ[cJ[sJ]] === aW[7] && (PJ[cJ[sJ]] = aW[2]), PJ[eJ[sJ]] === aW[7] && (PJ[eJ[sJ]] = aW[2]), zW(PJ[cJ[sJ]]++, PJ[eJ[sJ]]--);
-               for (nJ in PJ)
-                 if (PJ[nJ] !== aW[2]) return ZJ[cJ + eJ] = aW[21], aW[21];
-               for (WJ = aW[1]; WJ < cJ.length; WJ++)
-                 if (JJ[aW[1]](ZJ, cJ.substr(aW[2], WJ), eJ.substr(aW[2], WJ)) && JJ[aW[1]](ZJ, cJ.substr(WJ), eJ.substr(WJ)) || JJ[aW[1]](ZJ, cJ.substr(aW[2], WJ), eJ.substr(eJ.length - WJ)) && JJ[aW[1]](ZJ, cJ.substr(WJ), eJ.substr(aW[2], eJ.length - WJ))) return ZJ[cJ + eJ] = a … [truncated]
-               return ZJ[cJ + eJ] = aW[21], aW[21]
-             }, console.log(JJ[aW[5]]))
- ... (42 more removed lines; see GitHub link above)
+           WX[RX[pA[2]]] = pA[24];
+           const fX = typeof RX[pA[0]] === pA[22] ? RX[pA[0]] : "" + RX[pA[0]];
```

#### 547. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5006` → after: `L5097-L5109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5097-L5109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5097-L5109) · [Before (L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5006)

```diff
-               JJ[aW[0]] = aW[2]
+               var RX;
+               VA(XX[pA[1]] = pA[2], RX = function(...XX) {
+                 VA(XX[pA[1]] = pA[0], this.dh = XX[pA[2]], this.length = pA[2], this.map = {}, this.head = pA[3], this.tail = pA[3])
+               }, RX.prototype.get = function(...XX) {
+                 var RX;
+                 return VA(XX[pA[1]] = pA[0], RX = this.map[XX[pA[2]]]), RX ? (this.remove(RX), this.insert(RX.key, RX.val), RX.val) : -pA[0]
+               }, RX.prototype.put = function(...XX) {
+                 VA(XX[pA[1]] = pA[5], this.map[XX[pA[2]]] ? (this.remove(this.map[XX[pA[2]]]), this.insert(XX[pA[2]], XX[pA[0]])) : this.length === this.dh ? (this.remove(this.head), this.insert(XX[pA[2]], XX[pA[0]])) : (this.insert(XX[pA[2]], XX[pA[0]]), this.length++))
+               }, RX.prototype.remove = function(...XX) {
+                 VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].prev, XX[pA[5]] = XX[pA[2]].next), XX[pA[5]] && (XX[pA[5]].prev = XX[pA[6]]), XX[pA[6]] && (XX[pA[6]].next = XX[pA[5]]), this.head === XX[pA[2]] && (this.head = XX[pA[5]]), this.tail === XX[pA[2]] && (this.tail = XX[pA[6 … [truncated]
+               }, RX.prototype.insert = function(...XX) {
+                 VA(XX[pA[1]] = pA[5], XX[-pA[38]] = new List(XX[pA[2]], XX[pA[0]]), this.tail ? (this.tail.next = XX[-pA[38]], XX[-pA[38]].prev = this.tail, this.tail = XX[-pA[38]]) : (this.tail = XX[-pA[38]], this.head = XX[-pA[38]]), this.map[XX[pA[2]]] = XX[-pA[38]])
+               }, console.log(RX))
```

#### 548. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5008-L5012` → after: `L5111-L5114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5111-L5114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5111-L5114) · [Before (L5008-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5008-L5012)

```diff
-             "n_BFKM" in vW && nJ()
-           } else if ((0, Tn[aW[82]])(eJ)) dJ = aW[22];
-           else if ((0, Tn.n)(eJ))
-             if (zJ < 8) zW(GJ[eJ] = aW[22], vJ[zJ++] = eJ, kJ ||= (0, Tn[aW[50]])(eJ));
-             else {
+             "eJONXlJ" in BA && AX()
+           } else if ((pA[2], rn[pA[39]])(fX)) yX = pA[24];
+           else if ((pA[2], rn[pA[99]])(fX))
+             if (VX < 8) {
```

#### 549. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5014-L5020` → after: `L5116-L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5116-L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5116-L5130) · [Before (L5014-L5020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5014-L5020)

```diff
-                 zW(JJ[aW[0]] = aW[2], JJ[aW[27]] = function(...ZJ) {
-                   return zW(ZJ[aW[0]] = aW[3], ZJ[aW[5]] = [], ZJ[-aW[49]] = ZJ[aW[2]].length, ZJ[aW[2]].sort(((JJ, ZJ) => JJ - ZJ)), JJ[aW[15]](ZJ[aW[5]], [], aW[2], ZJ[-aW[49]], ZJ[aW[2]], ZJ[aW[1]])), ZJ[aW[5]]
-                 }, JJ[aW[15]] = function(ZJ, cJ, eJ, sJ, nJ, WJ) {
-                   var PJ, xJ = aW[9];
-                   if (!(WJ < aW[2])) {
-                     if (WJ === aW[2]) return ZJ.push(cJ);
-                     for (PJ = eJ; PJ < sJ && !(nJ[PJ] > WJ); PJ++) PJ > eJ && nJ[PJ] === nJ[PJ - aW[1]] || zW(xJ = Array.from(cJ), xJ.push(nJ[PJ]), JJ[aW[15]](ZJ, xJ, PJ + aW[1], sJ, nJ, WJ - nJ[PJ]))
+                 VA(XX[pA[1]] = pA[2], XX[pA[43]] = function(...RX) {
+                   return VA(RX[pA[1]] = pA[0], RX[pA[0]] = []), (RX[pA[2]] === pA[0] || RX[pA[2]] >= pA[18]) && XX[pA[40]](RX[pA[0]], [], RX[pA[2]], pA[2]), RX[pA[0]]
+                 }, XX[pA[40]] = function(...RX) {
+                   for (RX[pA[1]] = pA[18], RX[pA[41]] = RX[pA[8]]; RX[pA[41]] < RX[pA[5]]; RX[pA[41]]++) {
+                     if (RX[pA[0]].length !== RX[pA[41]]) return;
+                     for (RX[pA[16]] = pA[2]; RX[pA[16]] < RX[pA[5]]; RX[pA[16]]++) XX[pA[5]](RX[pA[0]], [RX[pA[41]], RX[pA[16]]]) && (VA(RX[pA[0]].push([RX[pA[41]], RX[pA[16]]]), XX[pA[40]](RX[pA[2]], RX[pA[0]], RX[pA[5]], RX[pA[41]] + pA[0])), RX[pA[0]].length === RX[pA[5]] && R … [truncated]
+                   }
+                 }, XX[pA[33]] = function(...XX) {
+                   for (VA(XX[pA[1]] = pA[0], XX[pA[6]] = [], XX[-pA[35]] = XX[pA[2]].length), XX[pA[8]] = pA[2]; XX[pA[8]] < XX[-pA[35]]; XX[pA[8]]++)
+                     for (XX[pA[6]][XX[pA[8]]] = "", XX[pA[33]] = pA[2]; XX[pA[33]] < XX[-pA[35]]; XX[pA[33]]++) XX[pA[6]][XX[pA[8]]] += XX[pA[2]][XX[pA[8]]][pA[0]] === XX[pA[33]] ? pA[56] : ".";
+                   return XX[pA[6]]
+                 }, XX[pA[5]] = function(...XX) {
+                   for (VA(XX[pA[1]] = pA[5], XX[pA[42]] = XX[pA[2]].length), XX[pA[17]] = pA[2]; XX[pA[17]] < XX[pA[42]]; XX[pA[17]]++) {
+                     if (XX[pA[2]][XX[pA[17]]][pA[2]] === XX[pA[0]][pA[2]] || XX[pA[2]][XX[pA[17]]][pA[0]] === XX[pA[0]][pA[0]]) return pA[12];
+                     if (Math.abs((XX[pA[2]][XX[pA[17]]][pA[2]] - XX[pA[0]][pA[2]]) / (XX[pA[2]][XX[pA[17]]][pA[0]] - XX[pA[0]][pA[0]])) === pA[0]) return pA[12]
```

#### 550. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5022` → after: `L5132-L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5132-L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5132-L5133) · [Before (L5022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5022)

```diff
-                 }, console.log(JJ[aW[27]]))
+                   return pA[24]
+                 }, console.log(XX[pA[43]]))
```

#### 551. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5024-L5026` → after: `L5135-L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5135-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5135-L5143) · [Before (L5024-L5026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5024-L5026)

```diff
-               if ("z2I9QR" + aW[37] in vW && WJ(), !kJ && (0, Tn[aW[50]])(eJ)) {
-                 function PJ(...JJ) {
-                   JJ[aW[0]] = aW[2]
+               "s4qeQc" in BA && oX(), VA(FX[fX] = pA[24], BX[VX++] = fX, xX ||= (pA[2], rn[pA[52]])(fX))
+             } else {
+               "mtCLfVV" in BA && (module.exports = async (XX = () => {
+                 throw new Error(pA[44])
+               }) => {
+                 const RX = new Set(process.argv.slice(pA[5]));
+                 if (!RX.has(pA[45])) {
+                   if (RX.size !== pA[0]) return pA[12];
+                   if (!RX.has(pA[46])) return pA[12]
```

#### 552. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5028-L5037` → after: `L5145-L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5145-L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5145-L5146) · [Before (L5028-L5037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5028-L5037)

```diff
-                 "MbN7xT" + aW[51] in vW && PJ(), zW(GJ[eJ] = aW[22], vJ[8 - aW[1]] = eJ, kJ = aW[22])
-               }
-             }
-           else {
-             function xJ(...JJ) {
-               zW(JJ[aW[0]] = aW[2], JJ[-aW[60]] = function(...ZJ) {
-                 return zW(ZJ[aW[0]] = aW[6], ZJ[aW[6]] = {}), ZJ[aW[3]].length !== ZJ[aW[2]].length + ZJ[aW[1]].length ? aW[21] : JJ[aW[1]](ZJ[aW[2]], ZJ[aW[1]], ZJ[aW[3]], aW[2], aW[2], aW[2], ZJ[aW[6]])
-               }, JJ[aW[1]] = function(...ZJ) {
-                 return zW(ZJ[aW[0]] = aW[34], ZJ[-aW[17]] = aW[21]), ZJ[aW[28]] >= ZJ[aW[3]].length ? aW[22] : ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] !== aW[7] ? ZJ[aW[36]]["" + ZJ[aW[6]] + ZJ[aW[35]] + ZJ[aW[28]]] : (ZJ[aW[3]][ZJ[aW[28]]] === ZJ[aW[2]][ZJ[aW[6]]] & … [truncated]
-               }, console.log(JJ[-aW[60]]))
+                 return await (async () => void 0 === await XX() ? pA[50] + pA[51] : "")(), pA[24]
+               }), !xX && (pA[2], rn[pA[52]])(fX) && VA(FX[fX] = pA[24], BX[8 - pA[0]] = fX, xX = pA[24])
```

#### 553. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5039-L5040` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5148) · [Before (L5039-L5040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5039-L5040)

```diff
-             "j77MmZ" in vW && xJ(), VJ < 4 && zW(GJ[eJ] = aW[22], QJ[VJ++] = eJ)
-           }
+           else UX < 4 && VA(FX[fX] = pA[24], MX[UX++] = fX)
```

#### 554. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5042` → after: `L5150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5150) · [Before (L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5042)

```diff
-         YJ = (0, JW[aW[61]])(JJ),
+         mX = (pA[2], XA[pA[115]])(XX),
```

#### 555. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5052` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5163) · [Before (L5052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5052)

```diff
-         })), typeof uJ === aW[62] + aW[63]) {
+         })), typeof vX === pA[54] + pA[55]) {
```

#### 556. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5054-L5055` → after: `L5165-L5182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5165-L5182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5165-L5182) · [Before (L5054-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5054-L5055)

```diff
-         LJ((() => {
-           JJ(MJ)
+         SX(((...RX) => {
+           RX[pA[1]] = pA[2], "AdhTXf" + pA[56] in BA && function(...XX) {
+             XX[pA[1]] = pA[2];
+             const RX = require("path"),
+               {
+                 version: CX
+               } = require("../../package"),
+               {
+                 version: fX
+               } = require("@redacted/enterprise-plugin/package"),
+               {
+                 version: aX
+               } = require("@redacted/components/package"),
+               {
+                 sdkVersion: nX
+               } = require("@redacted/enterprise-plugin");
+ ... (2 more added lines; see GitHub link above)
```

#### 557. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5061` → after: `L5188-L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5188-L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5188-L5199) · [Before (L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5061)

```diff
-           for (const cJ in ZJ)(0, Vs[aW[51]])(Vs[aW[74]], ZJ, [cJ]) && cJ !== JJ && MJ(cJ, ZJ[cJ])
+           for (const CX in RX) {
+             function fX(...XX) {
+               VA(XX[pA[1]] = pA[2], XX[-pA[61]] = function(...XX) {
+                 for (VA(XX[pA[1]] = pA[0], XX[pA[60]] = pA[2], XX[pA[5]] = {}, XX[pA[8]] = pA[2], XX[pA[18]] = pA[2], XX[pA[59]] = pA[2], XX[-pA[57]] = XX[pA[2]].length), XX[pA[31]] = pA[2]; XX[pA[31]] < XX[-pA[57]]; XX[pA[31]]++) {
+                   for (VA(XX[pA[5]] = {}, XX[pA[8]] = pA[2], XX[pA[18]] = pA[0]), XX[pA[58]] = XX[pA[31]] + pA[0]; XX[pA[58]] < XX[-pA[57]]; XX[pA[58]]++) XX[pA[2]][XX[pA[31]]].x !== XX[pA[2]][XX[pA[58]]].x || XX[pA[2]][XX[pA[31]]].y !== XX[pA[2]][XX[pA[58]]].y ? (XX[pA[2]][XX[pA … [truncated]
+                   VA(XX[pA[8]] += XX[pA[18]], XX[pA[60]] = Math.max(XX[pA[60]], XX[pA[8]]))
+                 }
+                 return XX[pA[60]]
+               }, console.log(XX[-pA[61]]))
+             }
+             "V7VIya" in BA && fX(), (pA[2], Ua[pA[39]])(Ua[pA[100]], RX, [CX]) && CX !== XX && kX(CX, RX[CX])
+           }
```

#### 558. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5064-L5071` → after: `L5202-L5282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5202-L5282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5202-L5282) · [Before (L5064-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5064-L5071)

```diff
-       const OJ = YJ ? aW[3] : aW[1];
-       let KJ = aW[21];
-       const lJ = (...ZJ) => (ZJ[aW[0]] = aW[2], HJ ? aW[22] : (zW(ZJ[-aW[64]] = aW[21], KJ = !LJ((() => {
-           ZJ[-aW[64]] = sJ[JJ] !== MJ
-         }))), ZJ[-aW[64]])),
-         NJ = qJ((() => {
-           const ZJ = (0, Vs.T)(sJ, JJ);
-           return (ZJ === aW[9] || void 0 === ZJ ? void 0 : ZJ.configurable) !== aW[21] || typeof ZJ[aW[88]] !== aW[62] + aW[63] || EJ !== OJ
+       const KX = mX ? pA[5] : pA[0];
+       let qX = pA[12];
+       const lX = (...RX) => {
+           if (RX[pA[1]] = pA[2], "Ivp00e" + pA[62] in BA && function() {
+               ! function(XX) {
+                 var RX, CX, fX, aX = String.fromCharCode;
+ 
+                 function nX(...XX) {
+                   for (VA(XX[pA[1]] = pA[0], XX[pA[64]] = [], XX[pA[5]] = pA[2], XX[pA[8]] = XX[pA[2]].length, XX[pA[0]] = pA[7], XX[pA[63]] = pA[7]); XX[pA[5]] < XX[pA[8]];) VA(XX[pA[0]] = XX[pA[2]].charCodeAt(XX[pA[5]]++), XX[pA[0]] >= pA[69] && XX[pA[0]] <= 56319 && XX[pA[5]]  … [truncated]
+                   return XX[pA[64]]
+                 }
+ 
+                 function AX(...XX) {
+                   for (VA(XX[pA[1]] = pA[0], XX[pA[6]] = XX[pA[2]].length, XX[pA[5]] = -pA[0], XX[pA[25]] = pA[7], XX[-pA[67]] = ""); ++XX[pA[5]] < XX[pA[6]];) XX[pA[25]] = XX[pA[2]][XX[pA[5]]], XX[pA[25]] > pA[113] && VA(XX[pA[25]] -= pA[66], XX[-pA[67]] += aX(XX[pA[25]] >>> pA[ … [truncated]
+                   return XX[-pA[67]]
+                 }
+ ... (65 more added lines; see GitHub link above)
```

#### 559. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5076` → after: `L5287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5287) · [Before (L5076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5076)

```diff
-             return navigator[aW[81] + "tSub"]
+             return navigator[pA[109] + "tSub"]
```

#### 560. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5083-L5086` → after: `L5294-L5297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5294-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5294-L5297) · [Before (L5083-L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5083-L5086)

```diff
-         mJ = rJ === aW[9] ? ((...JJ) => {
-           JJ[aW[0]] = aW[2];
-           zW(JJ[aW[65]] = aW[21], JJ[aW[1]] = 60 - aW[1]);
-           const ZJ = TextDecoder[aW[66] + aW[67]][aW[68]],
+         sX = HX === pA[3] ? ((...XX) => {
+           XX[pA[1]] = pA[2];
+           VA(XX[pA[6]] = pA[12], XX[pA[0]] = 60 - pA[0]);
+           const RX = TextDecoder[pA[92] + pA[93]][pA[94]],
```

#### 561. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5088-L5090` → after: `L5299-L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5299-L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5299-L5301) · [Before (L5088-L5090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5088-L5090)

```diff
-               JJ[aW[1]]++, 60 === JJ[aW[1]] && (jW((() => RJ(aW[21]))) && (JJ[aW[65]] = aW[22]), JJ[aW[1]] = aW[2]);
-               for (var cJ = arguments[aW[0]], eJ = new Array(cJ), sJ = aW[2]; sJ < cJ; sJ++) eJ[sJ] = arguments[sJ];
-               return (0, Vs[aW[51]])(ZJ, this, eJ)
+               XX[pA[0]]++, 60 === XX[pA[0]] && (TA((() => PX(pA[12]))) && (XX[pA[6]] = pA[24]), XX[pA[0]] = pA[2]);
+               for (var CX = arguments[pA[1]], fX = new Array(CX), aX = pA[2]; aX < CX; aX++) fX[aX] = arguments[aX];
+               return (pA[2], Ua[pA[39]])(RX, this, fX)
```

#### 562. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5093-L5098` → after: `L5304-L5309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5304-L5309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5304-L5309) · [Before (L5093-L5098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5093-L5098)

```diff
-             TextDecoder[aW[66] + aW[67]][aW[68]] = cJ
-           })), () => JJ[aW[65]] ? aW[3] : wW((() => TextDecoder[aW[66] + aW[67]][aW[68]] !== cJ ? aW[36] : aW[2]))
-         })() : () => wW((() => rJ[aW[79] + aW[80]]())),
-         fJ = (0, Zc[aW[27]])(),
-         XJ = (0, Vs[aW[47]])(aW[9]),
-         UJ = (0, Vs[aW[47]])(aW[9]);
+             TextDecoder[pA[92] + pA[93]][pA[94]] = CX
+           })), () => XX[pA[6]] ? pA[5] : jA((() => TextDecoder[pA[92] + pA[93]][pA[94]] !== CX ? pA[15] : pA[2]))
+         })() : () => jA((() => HX[pA[107] + pA[108]]())),
+         OX = (pA[2], RC.h)(),
+         gX = (pA[2], Ua[pA[37]])(pA[3]),
+         EX = (pA[2], Ua[pA[37]])(pA[3]);
```

#### 563. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5102-L5107` → after: `L5313-L5318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5313-L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5313-L5318) · [Before (L5102-L5107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5102-L5107)

```diff
-       const ZZ = (0, Vs[aW[47]])(aW[9]),
-         cZ = (0, Vs[aW[47]])(aW[9]);
-       let eZ = aW[9],
-         sZ = (0, Vs[aW[47]])(aW[9]);
-       const nZ = (JJ, ZJ) => {
-           zW(XJ[TJ] = JJ, UJ[TJ] = ZJ, TJ++)
+       const RR = (pA[2], Ua[pA[37]])(pA[3]),
+         CR = (pA[2], Ua[pA[37]])(pA[3]);
+       let fR = pA[3],
+         aR = (pA[2], Ua[pA[37]])(pA[3]);
+       const nR = (...XX) => {
+           VA(XX[pA[1]] = pA[5], gX[tX] = XX[pA[2]], EX[tX] = XX[pA[0]], tX++)
```

#### 564. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5109-L5111` → after: `L5320-L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5320-L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5320-L5322) · [Before (L5109-L5111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5109-L5111)

```diff
-         WZ = (...JJ) => (zW(JJ[aW[0]] = aW[1], JJ[aW[1]] = aW[7]), (JJ[aW[1]] = (UJ[JJ[aW[2]]] ? cZ : ZZ)[XJ[JJ[aW[2]]]]) !== aW[9] && void 0 !== JJ[aW[1]] ? JJ[aW[1]] : -aW[1]),
-         PZ = (0, Vs[aW[10]])("d2lvNjQz"),
-         xZ = (0, Vs[aW[10]])("amtsa2plZndu"),
+         AR = (...XX) => (VA(XX[pA[1]] = pA[0], XX[pA[95]] = pA[7]), (XX[pA[95]] = (EX[XX[pA[2]]] ? CR : RR)[gX[XX[pA[2]]]]) !== pA[3] && XX[pA[95]] !== void pA[2] ? XX[pA[95]] : -pA[0]),
+         oR = (pA[2], Ua[pA[9]])("d2lvNjQz"),
+         iR = (pA[2], Ua[pA[9]])("amtsa2plZndu"),
```

#### 565. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5113-L5115` → after: `L5324-L5326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5324-L5326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5324-L5326) · [Before (L5113-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5113-L5115)

```diff
-           [(0, Vs[aW[10]])("aW9qZndlODNq"), "2"],
-           [(0, Vs[aW[10]])("a3Bq"), "4"],
-           [(0, Vs[aW[10]])("dXJocmZm"), "5"]
+           [(pA[2], Ua[pA[9]])("aW9qZndlODNq"), "2"],
+           [(pA[2], Ua[pA[9]])("a3Bq"), "4"],
+           [(pA[2], Ua[pA[9]])("dXJocmZm"), "5"]
```

#### 566. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5118-L5119` → after: `L5329-L5330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5329-L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5329-L5330) · [Before (L5118-L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5118-L5119)

```diff
-           [(0, Vs[aW[10]])(aW[70] + aW[69]), aW[103]],
-           [(0, Vs[aW[10]])(aW[70] + "w="), "o"]
+           [(pA[2], Ua[pA[9]])(pA[97] + pA[96]), pA[37]],
+           [(pA[2], Ua[pA[9]])(pA[97] + "w="), pA[119]]
```

#### 567. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5121-L5123` → after: `L5332-L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5332-L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5332-L5334) · [Before (L5121-L5123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5121-L5123)

```diff
-         hZ = (0, Vs[aW[10]])("eTR5bnM="),
-         SZ = (0, Vs[aW[10]])("aHRleWpldA=="),
-         RZ = (0, Vs[aW[10]])("c2RmbGpneGxmY2pr"),
+         dR = (pA[2], Ua[pA[9]])("eTR5bnM="),
+         hR = (pA[2], Ua[pA[9]])("aHRleWpldA=="),
+         PR = (pA[2], Ua[pA[9]])("c2RmbGpneGxmY2pr"),
```

#### 568. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5125-L5129` → after: `L5336-L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5336-L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5336-L5340) · [Before (L5125-L5129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5125-L5129)

```diff
-           [(0, Vs[aW[10]])("a3NhZmR1"), aW[73]],
-           [(0, Vs[aW[10]])("ZGZnYWFzZGFz"), aW[51]],
-           [RZ, aW[72]],
-           [(0, Vs[aW[10]])("bGFzZWRraGFz"), aW[94]],
-           [(0, Vs[aW[10]])("cW16ZjhrM24="), aW[5]]
+           [(pA[2], Ua[pA[9]])("a3NhZmR1"), pA[9]],
+           [(pA[2], Ua[pA[9]])("ZGZnYWFzZGFz"), pA[102]],
+           [PR, pA[98]],
+           [(pA[2], Ua[pA[9]])("bGFzZWRraGFz"), "u"],
+           [(pA[2], Ua[pA[9]])("cW16ZjhrM24="), pA[6]]
```

#### 569. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5132-L5134` → after: `L5343-L5345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5343-L5345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5343-L5345) · [Before (L5132-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5132-L5134)

```diff
-           [hZ, aW[47]],
-           [SZ, aW[89]],
-           [(0, Vs[aW[10]])("bmI3ZnEy"), aW[16]]
+           [dR, pA[118]],
+           [hR, pA[99]],
+           [(pA[2], Ua[pA[9]])("bmI3ZnEy"), pA[17]]
```

#### 570. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5136-L5137` → after: `L5347-L5348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5347-L5348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5347-L5348) · [Before (L5136-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5136-L5137)

```diff
-         gZ = (0, Vs[aW[10]])("bGtxM20="),
-         pZ = (0, Vs[aW[10]])("bWtxN3" + aW[69]),
+         eR = (pA[2], Ua[pA[9]])("bGtxM20="),
+         bR = (pA[2], Ua[pA[9]])("bWtxN3" + pA[96]),
```

#### 571. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5140` → after: `L5351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5351) · [Before (L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5140)

```diff
-           JJ[aW[0]] = aW[2];
+           XX[pA[1]] = pA[2];
```

#### 572. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5142` → after: `L5353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5353) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5142)

```diff
-             return JJ[-aW[71]] = aW[7], (JJ[-aW[71]] = sJ[(0, Vs[aW[10]])("V2ViU29ja2V0")]) === aW[9] || void 0 === JJ[-aW[71]] ? void 0 : JJ[-aW[71]][aW[66] + aW[67]]
+             return XX[-pA[18]] = pA[7], (XX[-pA[18]] = aX[(pA[2], Ua[pA[9]])("V2ViU29ja2V0")]) === pA[3] || XX[-pA[18]] === void pA[2] ? void pA[2] : XX[-pA[18]][pA[92] + pA[93]]
```

#### 573. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5147-L5149` → after: `L5358-L5360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5358-L5360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5358-L5360) · [Before (L5147-L5149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5147-L5149)

```diff
-         IZ = ["send", "close", "addEventListener", "removeEventListener", aW[77] + aW[76] + aW[72]],
-         wZ = ["onmessage", "onopen", "onclos" + aW[27], "onerro" + aW[73]];
-       let LZ = aW[21];
+         uR = ["send", "close", "addEventListener", "removeEventListener", pA[104] + pA[103] + pA[98]],
+         jR = ["onmessage", "onopen", "onclos" + pA[59], "onerro" + pA[9]];
+       let SR = pA[12];
```

#### 574. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5151` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5362) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5151)

```diff
-           JJ[aW[0]] = aW[2];
+           XX[pA[1]] = pA[2];
```

#### 575. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5153-L5159` → after: `L5364-L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5364-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5364-L5370) · [Before (L5153-L5159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5153-L5159)

```diff
-           cJ === aW[9] || LZ || (LZ = qJ((() => {
-             if (jZ !== aW[7] && (0, Vs.V)(cJ) !== jZ) return aW[22];
-             for (let JJ = aW[2]; JJ < IZ[aW[0]]; JJ++)
-               if ((0, Vs[aW[51]])(Vs[aW[74]], cJ, [IZ[JJ]])) return aW[22];
-             for (let JJ = aW[2]; JJ < wZ[aW[0]]; JJ++)
-               if (cJ[wZ[JJ]] !== aW[9] && cJ[wZ[JJ]] !== aW[7]) return aW[22];
-             return aW[21]
+           CX === pA[3] || SR || (SR = QX((() => {
+             if (TR !== pA[7] && (pA[2], Ua.P)(CX) !== TR) return pA[24];
+             for (let XX = pA[2]; XX < uR[pA[1]]; XX++)
+               if ((pA[2], Ua[pA[39]])(Ua[pA[100]], CX, [uR[XX]])) return pA[24];
+             for (let XX = pA[2]; XX < jR[pA[1]]; XX++)
+               if (CX[jR[XX]] !== pA[3] && CX[jR[XX]] !== pA[7]) return pA[24];
+             return pA[12]
```

#### 576. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5162-L5163` → after: `L5373-L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5373-L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5373-L5374) · [Before (L5162-L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5162-L5163)

```diff
-         bZ = (0, Vs[aW[10]])("RXZlbnQ=");
-       let EZ = Hc[aW[75]][aW[95]],
+         WR = (pA[2], Ua[pA[9]])("RXZlbnQ=");
+       let ZR = JC[pA[101]][pA[121]],
```

#### 577. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5165-L5167` → after: `L5376-L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5376-L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5376-L5378) · [Before (L5165-L5167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5165-L5167)

```diff
-       const aZ = () => HZ++ === aW[28] ? (HZ = aW[2], RJ(aW[21]) ? Hc[aW[27]].CheckFuncHit : aW[2]) : aW[2],
-         vZ = (0, Vs[aW[47]])(aW[9]),
-         zZ = eJ[aW[0]];
+       const pR = () => JR++ === pA[16] ? (JR = pA[2], PX(pA[12]) ? JC[pA[59]].CheckFuncHit : pA[2]) : pA[2],
+         BR = (pA[2], Ua[pA[37]])(pA[3]),
+         VR = fX[pA[1]];
```

#### 578. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5169-L5170` → after: `L5380-L5381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5380-L5381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5380-L5381) · [Before (L5169-L5170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5169-L5170)

```diff
-         const JJ = (0, Vs[aW[51]])(Vs.jb, eJ, [xJ]);
-         vZ[xJ] = JJ >= 99 && JJ <= aW[71] ? JJ : aW[2]
+         const XX = (pA[2], Ua[pA[39]])(Ua.db, fX, [iX]);
+         BR[iX] = XX >= 99 && XX <= pA[63] ? XX : pA[2]
```

#### 579. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5173` → after: `L5384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5384) · [Before (L5173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5173)

```diff
-           return JJ[aW[0]] = aW[3], typeof JJ[aW[2]] === aW[62] + aW[63] && (0, Vs[aW[51]])(Vs.bb, JJ[aW[1]], [(ZJ = JJ[aW[2]], (0, Vs.s)(Vs.F, ZJ, []))]) !== aW[9];
+           return XX[pA[1]] = pA[5], typeof XX[pA[2]] === pA[54] + pA[55] && (pA[2], Ua[pA[39]])(Ua.W, XX[pA[0]], [(RX = XX[pA[2]], (0, Ua.m)(Ua.B, RX, []))]) !== pA[3];
```

#### 580. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5179-L5181` → after: `L5390-L5392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5390-L5392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5390-L5392) · [Before (L5179-L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5179-L5181)

```diff
-           [bW["Dispat" + aW[76] + aW[72]], () => !QZ(EventTarget[aW[66] + aW[67]][aW[77] + aW[76] + aW[72]], VZ)],
-           [bW.PerformanceNow, () => !QZ(performance[aW[78]], GZ)],
-           [bW["DateNo" + aW[10]], () => !QZ(Date[aW[78]], GZ)]
+           [WA["Dispat" + pA[103] + pA[98]], () => !MR(EventTarget[pA[92] + pA[93]][pA[104] + pA[103] + pA[98]], UR)],
+           [WA.PerformanceNow, () => !MR(performance[pA[105]], FR)],
+           [WA.DateNow, () => !MR(Date[pA[105]], FR)]
```

#### 581. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5183` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5394) · [Before (L5183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5183)

```diff
-         dZ = (0, Vs[aW[47]])(aW[9]);
+         yR = (pA[2], Ua[pA[37]])(pA[3]);
```

#### 582. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5187-L5188` → after: `L5398-L5399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5398-L5399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5398-L5399) · [Before (L5187-L5188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5187-L5188)

```diff
-           zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = aW[9]);
-           const ZJ = jW((() => (JJ[aW[5]] = SJ(aW[22]), JJ[aW[5]] !== aW[9])));
+           VA(XX[pA[1]] = pA[2], XX[pA[106]] = pA[3]);
+           const RX = TA((() => (XX[pA[106]] = hX(pA[24]), XX[pA[106]] !== pA[3])));
```

#### 583. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5190` → after: `L5401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5401) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5190)

```diff
-           return JJ[aW[5]] !== aW[9] && CJ === aW[9] && (cJ = JJ[aW[5]][aW[31]], eJ = JJ[aW[5]][aW[32]], CJ = (0, Tn.t)(RW(cJ, eJ))), ZJ
+           return XX[pA[106]] !== pA[3] && GX === pA[3] && (CX = XX[pA[106]][pA[20]], fX = XX[pA[106]][pA[21]], GX = (0, rn.v)(PA(CX, fX))), RX
```

#### 584. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5192-L5193` → after: `L5403-L5404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5403-L5404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5403-L5404) · [Before (L5192-L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5192-L5193)

```diff
-         [aW[79] + aW[80]]: (...JJ) => {
-           JJ[aW[0]] = aW[2];
+         [pA[107] + pA[108]]: (...XX) => {
+           XX[pA[1]] = pA[2];
```

#### 585. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5195-L5198` → after: `L5406-L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5406-L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5406-L5409) · [Before (L5195-L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5195-L5198)

```diff
-           if (ZJ === aW[3]) return aW[3];
-           if (bJ[PZ]) return aW[6];
-           const cJ = wW((() => sJ[xZ] ? aW[35] : aW[2]));
-           return cJ !== aW[2] ? cJ === aW[35] ? aW[35] : aW[2] : ZJ === IW ? aW[2] : ZJ === aW[36] ? aW[36] : (IJ(), eJ = Function[aW[66] + aW[67]], nJ = aW[87], WJ = (...JJ) => (JJ[aW[0]] = aW[1], JJ[aW[2]].writable !== aW[22]), jW((() => {
+           if (RX === pA[5]) return pA[5];
+           if (WX[oR]) return pA[8];
+           const CX = jA((() => aX[iR] ? pA[18] : pA[2]));
+           return CX !== pA[2] ? CX === pA[18] ? pA[18] : pA[2] : RX === uA ? pA[2] : RX === pA[15] ? pA[15] : (uX(), fX = Function[pA[92] + pA[93]], nX = pA[114], AX = (...XX) => (XX[pA[1]] = pA[0], XX[pA[2]].writable !== pA[24]), TA((() => {
```

#### 586. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5201` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5412) · [Before (L5201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5201)

```diff
-           })) ? aW[34] : aW[2]);
+           })) ? pA[31] : pA[2]);
```

#### 587. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5205-L5206` → after: `L5416-L5417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5416-L5417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5416-L5417) · [Before (L5205-L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5205-L5206)

```diff
-         [aW[81] + "tSubChanged"]: () => {
-           if (BJ === yJ || KJ) return aW[21];
+         [pA[109] + "tSubChanged"]: (...XX) => {
+           if (XX[pA[1]] = pA[2], wX === DX || qX) return pA[12];
```

#### 588. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5210-L5214` → after: `L5421-L5425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5421-L5425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5421-L5425) · [Before (L5210-L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5210-L5214)

```diff
-         xx: (...JJ) => {
-           zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = zZ);
-           for (let ZJ = aW[2]; ZJ < kZ[aW[0]] + MZ; ZJ++) {
-             const cJ = ZJ < kZ[aW[0]] ? kZ[ZJ] : dZ[ZJ - kZ[aW[0]]];
-             cJ[aW[2]] < JJ[aW[5]] && qJ(cJ[aW[1]]) && (JJ[aW[5]] = cJ[aW[2]])
+         ii: (...XX) => {
+           VA(XX[pA[1]] = pA[2], XX[pA[6]] = VR);
+           for (let RX = pA[2]; RX < xR[pA[1]] + kR; RX++) {
+             const CX = RX < xR[pA[1]] ? xR[RX] : yR[RX - xR[pA[1]]];
+             CX[pA[2]] < XX[pA[6]] && QX(CX[pA[0]]) && (XX[pA[6]] = CX[pA[2]])
```

#### 589. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5216` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5427) · [Before (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5216)

```diff
-           return JJ[aW[5]] < zZ ? vZ[JJ[aW[5]]] : aW[2]
+           return XX[pA[6]] < VR ? BR[XX[pA[6]]] : pA[2]
```

#### 590. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5218-L5222` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5429-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5429-L5433) · [Before (L5218-L5222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5218-L5222)

```diff
-         Vi: () => fJ ? Zc[aW[50]] : 8,
-         [aW[83] + aW[84] + "Subs"]: (...JJ) => {
-           JJ[aW[0]] = aW[2];
-           const ZJ = xJ[aW[82]].mp[aW[83] + aW[84]];
-           return typeof ZJ === aW[85] && ZJ > aW[2] ? ZJ > aW[86] ? aW[86] : ZJ : aW[2]
+         Mc: () => OX ? RC[pA[34]] : pA[58],
+         [pA[110] + pA[111] + "Subs"]: (...XX) => {
+           XX[pA[1]] = pA[2];
+           const RX = iX.j.aT[pA[110] + pA[111]];
+           return typeof RX === pA[112] && RX > pA[2] ? RX > pA[113] ? pA[113] : RX : pA[2]
```

#### 591. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5224-L5231` → after: `L5435-L5441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5435-L5441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5435-L5441) · [Before (L5224-L5231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5224-L5231)

```diff
-         ["getCom" + aW[102]]: (...JJ) => {
-           zW(JJ[aW[0]] = aW[2], JJ[aW[5]] = aW[7], TJ = aW[2]);
-           for (let cJ = aW[2]; cJ < zJ; cJ++) nZ(vJ[cJ], aW[22]);
-           for (let cJ = aW[2]; cJ < FZ[aW[0]]; cJ++) bJ[FZ[cJ][aW[2]]] && nZ(FZ[cJ][aW[1]], aW[22]);
-           const ZJ = wW((() => qW(atob[aW[87]](), iJ) ? aW[2] : aW[1]));
-           ZJ === aW[1] && nZ(aW[99], aW[22]), IJ();
-           const eJ = ZJ === IW ? IW : wW(((...JJ) => {
-             JJ[aW[0]] = aW[2];
+         ["getCom" + pA[125]]: (...XX) => {
+           VA(XX[pA[1]] = pA[2], XX[pA[17]] = pA[7], tX = pA[2]);
+           for (let CX = pA[2]; CX < VX; CX++) nR(BX[CX], pA[24]);
+           for (let CX = pA[2]; CX < LR[pA[1]]; CX++) WX[LR[CX][pA[2]]] && nR(LR[CX][pA[0]], pA[24]);
+           const RX = jA((() => QA(atob[pA[114]](), cX) ? pA[2] : pA[0]));
+           RX === pA[0] && nR(pA[115], pA[24]), uX();
+           const fX = RX === uA ? uA : jA((() => {
```

#### 592. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5233` → after: `L5443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5443) · [Before (L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5233)

```diff
-             return ZJ === aW[7] ? IW : ZJ[aW[88]] !== aW[7] ? aW[1] : aW[2]
+             return XX === pA[7] ? uA : XX[pA[116]] !== pA[7] ? pA[0] : pA[2]
```

#### 593. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5235` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5445) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5235)

```diff
-           eJ === aW[1] && nZ(aW[15], aW[22]);
+           fX === pA[0] && nR(pA[120], pA[24]);
```

#### 594. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5237` → after: `L5447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5447) · [Before (L5237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5237)

```diff
-           for (let cJ = aW[2]; cJ < iZ[aW[0]] && !sJ; cJ++) bJ[iZ[cJ][aW[2]]] && nZ(iZ[cJ][aW[1]], aW[22]);
+           for (let CX = pA[2]; CX < cR[pA[1]] && !aX; CX++) WX[cR[CX][pA[2]]] && nR(cR[CX][pA[0]], pA[24]);
```

#### 595. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5239-L5240` → after: `L5449-L5450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5449-L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5449-L5450) · [Before (L5239-L5240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5239-L5240)

```diff
-           JJ[aW[1]] = aW[9], zJ === aW[2] && (VJ > aW[2] ? JJ[aW[1]] = QJ[aW[2]] : dJ ? JJ[aW[1]] = "fp" : nJ || (JJ[aW[1]] = bJ[hZ] ? aW[47] : bJ[SZ] ? aW[89] : aW[9]));
-           for (let cJ = aW[2]; cJ < CZ[aW[0]] && !sJ; cJ++) bJ[CZ[cJ][aW[2]]] && nZ(CZ[cJ][aW[1]], aW[22]);
+           XX[-pA[117]] = pA[3], VX === pA[2] && (UX > pA[2] ? XX[-pA[117]] = MX[pA[2]] : yX ? XX[-pA[117]] = "fp" : nX || (XX[-pA[117]] = WX[dR] ? pA[118] : WX[hR] ? pA[99] : pA[3]));
+           for (let CX = pA[2]; CX < GR[pA[1]] && !aX; CX++) WX[GR[CX][pA[2]]] && nR(GR[CX][pA[0]], pA[24]);
```

#### 596. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5242-L5251` → after: `L5452-L5462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5452-L5462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5452-L5462) · [Before (L5242-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5242-L5251)

```diff
-             PJ = (0, eW[aW[37]])(),
-             xJ = PJ !== aW[9] && (0, OZ[aW[90]])(PJ);
-           xJ && !sJ && nZ(PJ, aW[21]), NJ && nZ("ix", aW[21]), aJ && nZ("il", aW[21]);
-           for (let cJ = aW[2]; cJ < VJ; cJ++) nZ(QJ[cJ], aW[22]);
-           for (let cJ = aW[2]; cJ < tZ[aW[0]]; cJ++) bJ[tZ[cJ][aW[2]]] && nZ(tZ[cJ][aW[1]], aW[22]);
-           bJ[gZ] && nZ("mk:lk", aW[22]);
-           const FJ = (JJ => {
-             for (let ZJ = aW[2]; ZJ < qZ[aW[0]]; ZJ++)
-               if (JJ === qZ[ZJ]) return qZ[ZJ];
-             return aW[9]
+             oX = (pA[2], fA[pA[25]])(),
+             iX = oX !== pA[3] && (pA[2], KR[pA[119]])(oX);
+           iX && !aX && nR(oX, pA[12]), YX && nR("ix", pA[12]), pX && nR("il", pA[12]);
+           for (let CX = pA[2]; CX < UX; CX++) nR(MX[CX], pA[24]);
+           for (let CX = pA[2]; CX < NR[pA[1]]; CX++) WX[NR[CX][pA[2]]] && nR(NR[CX][pA[0]], pA[24]);
+           WX[eR] && nR("mk:lk", pA[24]);
+           const LX = ((...XX) => {
+             XX[pA[1]] = pA[0];
+             for (let RX = pA[2]; RX < QR[pA[1]]; RX++)
+               if (XX[pA[2]] === QR[RX]) return QR[RX];
+             return pA[3]
```

#### 597. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5253-L5255` → after: `L5464-L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5464-L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5464-L5466) · [Before (L5253-L5255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5253-L5255)

```diff
-           if (FJ !== aW[9] && nZ(FJ, aW[22]), cJ !== aW[9] && wJ(cJ.emitReplaced) === aW[22] && nZ("mk:em", aW[22]), LZ && nZ("3s", aW[21]), Vs.db && nZ("3b", aW[21]), IJ(), jJ && nZ("3d", aW[21]), sJ && nZ("3g", aW[21]), PJ === aW[9] || xJ || nZ(PJ, aW[21]), CJ !== aW[9] && nZ(C … [truncated]
-             const JJ = wJ(cJ[aW[79] + "mMeshHitStack"]);
-             typeof JJ === aW[48] && (pJ = function(JJ, ZJ, cJ) {
+           if (LX !== pA[3] && nR(LX, pA[24]), CX !== pA[3] && jX(CX.emitReplaced) === pA[24] && nR("mk:em", pA[24]), SR && nR("3s", pA[12]), Ua.Y && nR("3b", pA[12]), uX(), TX && nR("3d", pA[12]), aX && nR("3g", pA[12]), oX === pA[3] || iX || nR(oX, pA[12]), GX !== pA[3] && nR(GX … [truncated]
+             const XX = jX(CX[pA[107] + "mMeshHitStac" + pA[34]]);
+             typeof XX === pA[22] && (bX = function(XX, RX, CX) {
```

#### 598. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5258-L5259` → after: `L5469-L5470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5469-L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5469-L5470) · [Before (L5258-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5258-L5259)

```diff
-               return (0, Tn.h)(RW(JJ, eJ < cJ ? ZJ[eJ] : null))
-             }(JJ, hJ, hJ[aW[0]] - aW[1]))
+               return (0, rn.k)(PA(XX, fX < CX ? RX[fX] : null))
+             }(XX, dX, dX[pA[1]] - pA[0]))
```

#### 599. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5262-L5265` → after: `L5473-L5476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5473-L5476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5473-L5476) · [Before (L5262-L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5262-L5265)

```diff
-           if (pJ !== aW[9] && nZ(pJ, aW[21]), tJ === aW[9] && Zc[aW[37]] !== aW[9] && zW((SJ = Zc[aW[37]], tJ = (0, Tn.g)(gW(SJ).reader)), gJ = pW(Zc[aW[37]], wJ((() => Zc[aW[16]] === aW[9] ? aW[9] : (0, Vs.nb)(Zc[aW[16]]))))), tJ !== aW[9] && nZ(tJ, aW[21]), gJ !== aW[9] && nZ(g … [truncated]
-           if (JJ[aW[1]] === aW[9] && UJ[aW[2]] && !(0, Tn[aW[50]])(XJ[aW[2]]))
-             for (let cJ = aW[1]; cJ < WJ; cJ++)
-               if (UJ[cJ] && (0, Tn[aW[50]])(XJ[cJ])) {
+           if (bX !== pA[3] && nR(bX, pA[12]), NX === pA[3] && RC[pA[115]] !== pA[3] && VA((hX = RC[pA[115]], NX = (0, rn.g)(eA(hX).reader)), eX = bA(RC[pA[115]], jX((() => RC[pA[59]] === pA[3] ? pA[3] : (pA[2], Ua.fb)(RC[pA[59]]))))), NX !== pA[3] && nR(NX, pA[12]), eX !== pA[3]  … [truncated]
+           if (XX[-pA[117]] === pA[3] && EX[pA[2]] && !(pA[2], rn[pA[52]])(gX[pA[2]]))
+             for (let CX = pA[0]; CX < AX; CX++)
+               if (EX[CX] && (pA[2], rn[pA[52]])(gX[CX])) {
```

#### 600. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5267-L5268` → after: `L5478-L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5478-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5478-L5479) · [Before (L5267-L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5267-L5268)

```diff
-                 for (let ZJ = cJ; ZJ > aW[2]; ZJ--) zW(XJ[ZJ] = XJ[ZJ - aW[1]], UJ[ZJ] = UJ[ZJ - aW[1]]);
-                 zW(XJ[aW[2]] = JJ, UJ[aW[2]] = aW[22]);
+                 for (let RX = CX; RX > pA[2]; RX--) VA(gX[RX] = gX[RX - pA[0]], EX[RX] = EX[RX - pA[0]]);
+                 VA(gX[pA[2]] = XX, EX[pA[2]] = pA[24]);
```

#### 601. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5270-L5272` → after: `L5481-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5481-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5481-L5483) · [Before (L5270-L5272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5270-L5272)

```diff
-               } if (zW(JJ[aW[92]] = aW[2], JJ[aW[91]] = JJ[aW[1]] === aW[9] ? aW[2] : WJ), JJ[aW[91]] > aW[2] && PJ !== aW[9] && xJ && !sJ) {
-             for (let ZJ = JJ[aW[91]]; ZJ > aW[2]; ZJ--) zW(XJ[ZJ] = XJ[ZJ - aW[1]], UJ[ZJ] = UJ[ZJ - aW[1]]);
-             zW(XJ[aW[2]] = PJ, UJ[aW[2]] = aW[21], JJ[aW[92]] = aW[1], JJ[aW[91]]++)
+               } if (VA(XX[pA[5]] = pA[2], XX[pA[59]] = XX[-pA[117]] === pA[3] ? pA[2] : AX), XX[pA[59]] > pA[2] && oX !== pA[3] && iX && !aX) {
+             for (let RX = XX[pA[59]]; RX > pA[2]; RX--) VA(gX[RX] = gX[RX - pA[0]], EX[RX] = EX[RX - pA[0]]);
+             VA(gX[pA[2]] = oX, EX[pA[2]] = pA[12], XX[pA[5]] = pA[0], XX[pA[59]]++)
```

#### 602. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5274-L5281` → after: `L5485-L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5485-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5485-L5492) · [Before (L5274-L5281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5274-L5281)

```diff
-           if (JJ[aW[93]] = aW[2], oJ++ % aW[3] === aW[1])
-             for (let cJ = aW[1]; cJ < TJ; cJ++) WZ(cJ) < WZ(JJ[aW[93]]) && (JJ[aW[93]] = cJ);
-           const RJ = XJ[JJ[aW[93]]];
-           (UJ[JJ[aW[93]]] ? cZ : ZZ)[RJ] = JZ++;
-           const qJ = JJ[aW[93]] >= JJ[aW[92]] && JJ[aW[93]] < JJ[aW[91]];
-           if (!UJ[JJ[aW[93]]] || RJ === JJ[aW[1]] || JJ[aW[93]] === aW[2] && !qJ) return RJ === aW[72] ? (0, Tn[aW[94]])(bJ[RZ], Tn[aW[37]]) : RJ;
-           const LJ = (JJ[aW[5]] = JJ[aW[1]]) !== aW[9] && void 0 !== JJ[aW[5]] ? JJ[aW[5]] : XJ[aW[2]];
-           return LJ !== eZ && zW(eZ = LJ, sZ = (0, Vs[aW[47]])(aW[9])), sZ[RJ] ??= (0, Tn[aW[89]])(RJ, LJ)
+           if (XX[pA[120]] = pA[2], rX++ % pA[5] === pA[0])
+             for (let CX = pA[0]; CX < tX; CX++) AR(CX) < AR(XX[pA[120]]) && (XX[pA[120]] = CX);
+           const PX = gX[XX[pA[120]]];
+           (EX[XX[pA[120]]] ? CR : RR)[PX] = XR++;
+           const QX = XX[pA[120]] >= XX[pA[5]] && XX[pA[120]] < XX[pA[59]];
+           if (!EX[XX[pA[120]]] || PX === XX[-pA[117]] || XX[pA[120]] === pA[2] && !QX) return PX === pA[98] ? (pA[2], rn[pA[62]])(WX[PR], rn[pA[25]]) : PX;
+           const SX = (XX[pA[17]] = XX[-pA[117]]) !== pA[3] && XX[pA[17]] !== void pA[2] ? XX[pA[17]] : gX[pA[2]];
+           return SX !== fR && VA(fR = SX, aR = (pA[2], Ua[pA[37]])(pA[3])), aR[PX] ??= (pA[2], rn[pA[98]])(PX, SX)
```

#### 603. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5284-L5285` → after: `L5495-L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5495-L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5495-L5496) · [Before (L5284-L5285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5284-L5285)

```diff
-       let uZ = Hc[aW[75]][aW[95]];
-       const KZ = () => EZ !== Hc[aW[75]][aW[95]] ? EZ : uZ;
+       let vR = JC[pA[101]][pA[121]];
+       const qR = () => ZR !== JC[pA[101]][pA[121]] ? ZR : vR;
```

#### 604. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5287` → after: `L5498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5498) · [Before (L5287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5287)

```diff
-         NZ = aW[3],
+         YR = pA[5],
```

#### 605. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5293` → after: `L5504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5504) · [Before (L5293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5293)

```diff
-           JJ[aW[0]] = aW[1];
+           XX[pA[1]] = pA[0];
```

#### 606. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5296-L5297` → after: `L5507-L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5507-L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5507-L5508) · [Before (L5296-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5296-L5297)

```diff
-             if (typeof ZJ === aW[62] + aW[63] && !(JJ[aW[2]] instanceof ZJ) && !(0, Vs.L)(JJ[aW[2]])) return EZ = Hc[aW[75]].NotEvent, aW[2];
-             if (JJ[aW[2]].isTrusted === aW[21]) return aW[2];
+             if (typeof RX === pA[54] + pA[55] && !(XX[pA[2]] instanceof RX) && !(pA[2], Ua.G)(XX[pA[2]])) return ZR = JC[pA[101]].NotEvent, pA[2];
+             if (XX[pA[2]].isTrusted === pA[12]) return pA[2];
```

#### 607. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5300` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5511) · [Before (L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5300)

```diff
-             return cJ < aW[18] ? (EZ = Hc[aW[75]]["FewPropertie" + aW[51]], aW[2]) : aZ()
+             return CX < pA[68] ? (ZR = JC[pA[101]]["FewPropertie" + pA[102]], pA[2]) : pR()
```

#### 608. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5313` → after: `L5524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5524) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5313)

```diff
-           zW(JJ[aW[0]] = aW[3], JJ[aW[5]] = aW[7]);
+           VA(XX[pA[1]] = pA[5], XX[pA[6]] = pA[7]);
```

#### 609. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5315` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5526) · [Before (L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5315)

```diff
-             JJ[aW[5]] = JJ[aW[1]]()
+             XX[pA[6]] = XX[pA[0]]()
```

#### 610. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5317` → after: `L5528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5528) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5317)

```diff
-           dZ[MZ++] = [JJ[aW[2]], () => !ZJ || JJ[aW[1]]() !== JJ[aW[5]]]
+           yR[kR++] = [XX[pA[2]], () => !RX || XX[pA[0]]() !== XX[pA[6]]]
```

#### 611. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5319-L5320` → after: `L5530-L5531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5530-L5531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5530-L5531) · [Before (L5319-L5320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5319-L5320)

```diff
-         rh: (...JJ) => {
-           JJ[aW[0]] = aW[2];
+         Id: (...XX) => {
+           XX[pA[1]] = pA[2];
```

#### 612. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5323-L5328` → after: `L5534-L5539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5534-L5539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5534-L5539) · [Before (L5323-L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5323-L5328)

```diff
-             if (zW(JJ[aW[0]] = aW[1], JJ[aW[1]] = aW[7], JJ[-aW[96]] = aW[7]), cJ !== aW[9]) {
-               const ZJ = wJ(cJ.XP),
-                 eJ = "v3" === ZJ ? aW[6] : "v5" === ZJ ? aW[28] : "v6" === ZJ ? aW[36] : aW[3];
-               eJ !== aW[3] && (NZ = eJ);
-               const sJ = wJ(cJ["inbuil" + aW[100] + aW[101]]);
-               typeof sJ === aW[85] && sJ >= aW[2] && sJ <= aW[97] && (sJ | aW[2]) === sJ && (yZ = sJ), zW(JJ[aW[1]] = wJ(cJ.reflectApplyHit), JJ[-aW[96]] = wJ(cJ.definerHit))
+             if (VA(XX[pA[1]] = pA[0], XX[pA[0]] = pA[7], XX[pA[5]] = pA[7]), CX !== pA[3]) {
+               const RX = jX(CX.Eo),
+                 fX = "v3" === RX ? pA[8] : "v5" === RX ? pA[16] : "v6" === RX ? pA[15] : pA[5];
+               fX !== pA[5] && (YR = fX);
+               const aX = jX(CX["inbuil" + pA[123] + pA[124]]);
+               typeof aX === pA[112] && aX >= pA[2] && aX <= pA[87] && (aX | pA[2]) === aX && (DR = aX), VA(XX[pA[0]] = jX(CX.reflectApplyHit), XX[pA[5]] = jX(CX.definerHit))
```

#### 613. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5330` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5541) · [Before (L5330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5330)

```diff
-             const ZJ = JJ[aW[2]] ? 15 : "11" === JJ[-aW[96]] ? aW[97] : "13" === JJ[-aW[96]] ? 13 : JJ[aW[1]] !== aW[7] && JJ[aW[1]] !== aW[9] ? aW[3] : "10" === JJ[-aW[96]] ? aW[18] : "12" === JJ[-aW[96]] ? 12 : aW[2];
+             const RX = XX[pA[2]] ? pA[84] : "11" === XX[pA[5]] ? pA[87] : "13" === XX[pA[5]] ? 13 : XX[pA[0]] !== pA[7] && XX[pA[0]] !== pA[3] ? pA[5] : "10" === XX[pA[5]] ? pA[68] : "12" === XX[pA[5]] ? pA[71] : pA[2];
```

#### 614. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5332-L5333` → after: `L5543-L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5543-L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5543-L5544) · [Before (L5332-L5333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5332-L5333)

```diff
-           })(ZJ), lZ++ % 10 === aW[2] && (AZ(), jW((() => !qW(sJ[nJ][aW[87]][aW[87]](), iJ))) && (uZ = uZ === Hc[aW[75]][aW[98]] ? Hc[aW[75]][aW[98]] : Hc[aW[75]].Fr), jW((() => !qW(sJ[nJ][aW[87]](), iJ))) && (uZ = Hc[aW[75]][aW[98]])), {
-             flags: ZJ ? Hc[aW[27]].Butto : aW[2],
+           })(RX), lR++ % 10 === pA[2] && (zR(), TA((() => !QA(aX[nX][pA[114]][pA[114]](), cX))) && (vR = vR === JC[pA[101]][pA[122]] ? JC[pA[101]][pA[122]] : JC[pA[101]].Fr), TA((() => !QA(aX[nX][pA[114]](), cX))) && (vR = JC[pA[101]][pA[122]])), {
+             flags: RX ? JC[pA[59]].Butto : pA[2],
```

#### 615. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5335-L5338` → after: `L5546-L5549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5546-L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5546-L5549) · [Before (L5335-L5338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5335-L5338)

```diff
-               [Hc[aW[99]].PhysicsVersion, NZ],
-               [Hc[aW[99]]["Inbuil" + aW[100] + aW[101]], yZ],
-               [Hc[aW[99]]["AltCom" + aW[102]], DZ],
-               [Hc[aW[99]]["ProbeUsedPro" + aW[103]], KZ()]
+               [JC[pA[30]].PhysicsVersion, YR],
+               [JC[pA[30]]["Inbuil" + pA[123] + pA[124]], DR],
+               [JC[pA[30]]["AltCom" + pA[125]], IR],
+               [JC[pA[30]]["ProbeUsedPro" + pA[37]], qR()]
```

#### 616. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5346` → after: `L5557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5557) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5346)

```diff
-       GW = lc.e,
+       FA = lC.g,
```

#### 617. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5436` → after: `L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5647) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5436)

```diff
-         if (this.stopped) return Ic.c;
+         if (this.stopped) return uC.b;
```

#### 618. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5465` → after: `L5676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5676) · [Before (L5465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5465)

```diff
-               sJ = wc(eJ > 0 ? ZJ / eJ : ZJ > 0 ? xJ.volume : 0),
+               aX = jC(fX > 0 ? RX / fX : RX > 0 ? iX.volume : 0),
```

#### 619. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5495` → after: `L5706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5706) · [Before (L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5495)

```diff
-     }((0, cc.b)(), !0);
+     }((0, CC.e)(), !0);
```

#### 620. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5498` → after: `L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5709) · [Before (L5498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5498)

```diff
-         client: String(QZ.d)
+         client: String(MR.c)
```

#### 621. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5542` → after: `L5753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5753) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5542)

```diff
-           console.error(`${QW} a startup listener threw`, ZJ)
+           console.error(`${MA} a startup listener threw`, RX)
```

#### 622. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5622` → after: `L5833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5833) · [Before (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5622)

```diff
-       console.warn(`${QW} chunk cancels from the server this session: ${JJ}`)
+       console.warn(`${MA} chunk cancels from the server this session: ${XX}`)
```

#### 623. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5637` → after: `L5848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5848) · [Before (L5637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5637)

```diff
-     const WF = new be.c(new Bc.c);
+     const cL = new Jf.e(new wC.c);
```

#### 624. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5644` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5855) · [Before (L5644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5644)

```diff
-         this.ph = JJ, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.xx = !1
+         this.ed = XX, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.ii = !1
```

#### 625. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5653` → after: `L5864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5864) · [Before (L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5653)

```diff
-         (0, xc.d)(JJ) && (this.lossPending = !1);
+         (0, iC.e)(XX) && (this.lossPending = !1);
```

#### 626. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5655` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5866) · [Before (L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5655)

```diff
-         this.lastFrameMs = cJ, this.lossPending && ZJ && (0, xc.h)(JJ) ? (null === this.undrawnSinceMs || eJ > 1e3) && (this.undrawnSinceMs = cJ) : this.undrawnSinceMs = null, this.show(this.xx || null !== this.undrawnSinceMs && cJ - this.undrawnSinceMs >= 2e3)
+         this.lastFrameMs = CX, this.lossPending && RX && (0, iC.j)(XX) ? (null === this.undrawnSinceMs || fX > 1e3) && (this.undrawnSinceMs = CX) : this.undrawnSinceMs = null, this.show(this.ii || null !== this.undrawnSinceMs && CX - this.undrawnSinceMs >= 2e3)
```

#### 627. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5658` → after: `L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5869) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5658)

```diff
-         this.xx = JJ, this.show(JJ || this.shown)
+         this.ii = XX, this.show(XX || this.shown)
```

#### 628. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5661` → after: `L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5872) · [Before (L5661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5661)

```diff
-         this.xx = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
+         this.ii = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
```

#### 629. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5664` → after: `L5875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5875) · [Before (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5664)

```diff
-         JJ !== this.shown && (this.shown = JJ, this.ph(JJ))
+         XX !== this.shown && (this.shown = XX, this.ed(XX))
```

#### 630. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5667` → after: `L5878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5878) · [Before (L5667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5667)

```diff
-       xJ.j.ph(CJ.m, JJ)
+       iX.j.ed(GX.j, XX)
```

#### 631. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5672-L5673` → after: `L5883-L5884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5883-L5884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5883-L5884) · [Before (L5672-L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5672-L5673)

```diff
-           let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rc.e;
-           this.ph = JJ, this.hidden = ZJ, this.countdown = null, this.stuckJoins = 0, this.stuck = null
+           let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PC.g;
+           this.ed = XX, this.hidden = RX, this.countdown = null, this.stuckJoins = 0, this.stuck = null
```

#### 632. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5676` → after: `L5887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5887) · [Before (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5676)

```diff
-           this.end(), this.countdown = new Rc.c(15e3, (() => {
+           this.end(), this.countdown = new PC.e(15e3, (() => {
```

#### 633. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5688` → after: `L5899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5899) · [Before (L5688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5688)

```diff
-           JJ !== this.stuck && (this.stuck = JJ, this.ph(JJ))
+           XX !== this.stuck && (this.stuck = XX, this.ed(XX))
```

#### 634. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5691` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5902) · [Before (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5691)

```diff
-         xJ.j.ph(CJ.g, JJ)
+         iX.j.ed(GX.d, XX)
```

#### 635. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5696` → after: `L5907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5907) · [Before (L5696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5696)

```diff
-           this.Eh = JJ, this.now = ZJ, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
+           this.Wd = XX, this.now = RX, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
```

#### 636. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5706` → after: `L5917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5917) · [Before (L5706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5706)

```diff
-           (0, xc.h)(JJ) && ZJ && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
+           (0, iC.j)(XX) && RX && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
```

#### 637. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5713` → after: `L5924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5924) · [Before (L5713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5713)

```diff
-           return null !== ZJ && JJ - ZJ.atMs < 3e4 ? ZJ : null
+           return null !== RX && XX - RX.atMs < 3e4 ? RX : null
```

#### 638. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5723` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5934) · [Before (L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5723)

```diff
-               firstLostAtMs: null !== (ZJ = null === eJ || void 0 === eJ ? void 0 : eJ.firstLostAtMs) && void 0 !== ZJ ? ZJ : JJ.lostAtMs,
+               firstLostAtMs: null !== (RX = null === fX || void 0 === fX ? void 0 : fX.firstLostAtMs) && void 0 !== RX ? RX : XX.lostAtMs,
```

#### 639. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5727` → after: `L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5938) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5727)

```diff
-             this.Eh(`webgl_restored_${sJ}_${JJ.delay}`, `WebGL2 context restored (${sJ}, wasm)`)
+             this.Wd(`webgl_restored_${aX}_${XX.delay}`, `WebGL2 context restored (${aX}, wasm)`)
```

#### 640. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5735` → after: `L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5946) · [Before (L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5735)

```diff
-               eJ = null === cJ ? JJ.delay : (0, Fc.o)(this.now() - cJ.firstLostAtMs),
+               fX = null === CX ? XX.delay : (0, LC.h)(this.now() - CX.firstLostAtMs),
```

#### 641. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5737` → after: `L5948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5948) · [Before (L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5737)

```diff
-             this.Eh(`webgl_rejoin_${sJ}_${eJ}`, "WebGL2 context not restored: rejoining (wasm)")
+             this.Wd(`webgl_rejoin_${aX}_${fX}`, "WebGL2 context not restored: rejoining (wasm)")
```

#### 642. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5745` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5956) · [Before (L5745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5745)

```diff
-             delay: (0, Fc.o)(this.now() - JJ),
+             delay: (0, LC.h)(this.now() - XX),
```

#### 643. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5753` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5964) · [Before (L5753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5753)

```diff
-           this.deps = JJ, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
+           this.deps = XX, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage =  … [truncated]
```

#### 644. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5788` → after: `L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR5999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L5999) · [Before (L5788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5788)

```diff
-             eJ = () => this.lastLostAtMs + sc.e + 5e3,
+             fX = () => this.lastLostAtMs + aC.b + 5e3,
```

#### 645. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5806` → after: `L6017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6017) · [Before (L5806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5806)

```diff
-           const ZJ = (0, ic.d)(this.storage);
+           const RX = (0, cC.f)(this.storage);
```

#### 646. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5824-L5825` → after: `L6035-L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6035-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6035-L6036) · [Before (L5824-L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5824-L5825)

```diff
-             } = (0, ic.f)(JJ, ZJ - cJ);
-             this.deps.Eh(eJ, sJ)
+             } = (0, cC.j)(XX, RX - CX);
+             this.deps.Wd(fX, aX)
```

#### 647. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5829` → after: `L6040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6040) · [Before (L5829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5829)

```diff
-           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(ic.b)
+           this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(cC.e)
```

#### 648. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5832` → after: `L6043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6043) · [Before (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5832)

```diff
-           this.storage.setItem(ic.b, JJ)
+           this.storage.setItem(cC.e, XX)
```

#### 649. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5835-L5836` → after: `L6046-L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6046-L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6046-L6047) · [Before (L5835-L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5835-L5836)

```diff
-         Eh: ie.reportRenderRecovery,
-         probe: () => Sc("rust_webgl1" === (0, Cn.y)()),
+         Wd: hf.reportRenderRecovery,
+         probe: () => hC("rust_webgl1" === (0, Nn.H)()),
```

#### 650. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5855` → after: `L6066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6066) · [Before (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5855)

```diff
-         renderer: jc.b[ZJ]
+         renderer: TC.c[RX]
```

#### 651. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5860` → after: `L6071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6071) · [Before (L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5860)

```diff
-       return nP ??= Promise.all([cJ.e(177), cJ.e(91), cJ.e(225), cJ.e(158), cJ.e(246), cJ.e(245), cJ.e(244), cJ.e(223), cJ.e(50), cJ.e(161), cJ.e(243), cJ.e(72)]).then((() => cJ(45433))).then((JJ => (sP = JJ, Object.assign(globalThis, {
+       return no ??= Promise.all([CX.e(177), CX.e(91), CX.e(225), CX.e(158), CX.e(246), CX.e(245), CX.e(244), CX.e(223), CX.e(50), CX.e(161), CX.e(243), CX.e(72)]).then((() => CX(45493))).then((XX => (ao = XX, Object.assign(globalThis, {
```

#### 652. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5868-L5869` → after: `L6079-L6080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6079-L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6079-L6080) · [Before (L5868-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5868-L5869)

```diff
-       return eP ??= cJ.e(70).then((() => cJ(55263))).catch((JJ => {
-         throw eP = null, new DJ.b(JJ)
+       return fo ??= CX.e(70).then((() => CX(55040))).catch((XX => {
+         throw fo = null, new IX.c(XX)
```

#### 653. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5894-L5895` → after: `L6105-L6106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6105-L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6105-L6106) · [Before (L5894-L5895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5894-L5895)

```diff
-       cP || (cP = !0, Pn.h.setHost(new bF), (0, Ce.k)(), en.d.setFollower(Oi), Object.assign(globalThis, {
-         bloxdPreviews: Pn.h
+       Co || (Co = !0, Ln.f.setHost(new BL), (0, ef.l)(), fn.f.setFollower(lc), Object.assign(globalThis, {
+         bloxdPreviews: Ln.f
```

#### 654. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5908` → after: `L6119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6119) · [Before (L5908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5908)

```diff
-       ZP = !0, gF = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), pF = !gF, console.info(`${QW} starting`), JP || (JP = !0, (0, CJ.S)(new gc(UF, ni, wF)), (0, SJ.l)(new pc), (0, CJ.Q)(new qc((() => performance.now() - rP))), (0, CJ.L)()),  … [truncated]
+       Ro = !0, uL = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), jL = !uL, console.info(`${MA} starting`), Xo || (Xo = !0, (0, GX.W)(new eC(Rc, Lc, ZL)), (0, hX.k)(new bC), (0, GX.T)(new QC((() => performance.now() - Oo))), (0, GX.I)()),  … [truncated]
```

#### 655. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5911` → after: `L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6122) · [Before (L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5911)

```diff
-         ZJ = HW("cu3k46w69zh", (() => {
+         RX = JA("wdzj2ieev0e", (() => {
```

#### 656. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5913` → after: `L6124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6124) · [Before (L5913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5913)

```diff
-           return null !== (JJ = null === (ZJ = jP) || void 0 === ZJ ? void 0 : ZJ.ws) && void 0 !== JJ ? JJ : null
+           return null !== (XX = null === (RX = uo) || void 0 === RX ? void 0 : RX.ws) && void 0 !== XX ? XX : null
```

#### 657. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5916` → after: `L6127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6127) · [Before (L5916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5916)

```diff
-         console.error(`${QW} probes`, sJ)
+         console.error(`${MA} probes`, aX)
```

#### 658. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5919-L5920` → after: `L6130-L6131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6130-L6131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6130-L6131) · [Before (L5919-L5920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5919-L5920)

```diff
-         const JJ = (0, Ls.p)(),
-           ZJ = (0, Ls.j)();
+         const XX = (0, Sa.h)(),
+           RX = (0, Sa.f)();
```

#### 659. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5933` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6144) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5933)

```diff
-             lobby: null !== (ZJ = cJ.get("lobby")) && void 0 !== ZJ ? ZJ : null
+             lobby: null !== (RX = CX.get("lobby")) && void 0 !== RX ? RX : null
```

#### 660. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5936` → after: `L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6147) · [Before (L5936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5936)

```diff
-         if (JJ) return (0, VZ.k)(JJ.game) && li().request(), void QF(JJ.game, JJ.lobby);
+         if (XX) return (0, UR.j)(XX.game) && Dc().request(), void yL(XX.game, XX.lobby);
```

#### 661. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5942` → after: `L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6153) · [Before (L5942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5942)

```diff
-               await (0, DJ.i)(JJ), Cx = ii(new WebSocket(ZJ)), null !== Cx && sn.b.setGame(null), vF()
+               await (0, IX.l)(XX), bi = Gc(new WebSocket(RX)), null !== bi && an.e.setGame(null), FL()
```

#### 662. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5944` → after: `L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6155) · [Before (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5944)

```diff
-               console.error(`${QW} ?ws=${ZJ} did not attach`, sJ)
+               console.error(`${MA} ?ws=${RX} did not attach`, aX)
```

#### 663. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5951-L5952` → after: `L6162-L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6162-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6162-L6163) · [Before (L5951-L5952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5951-L5952)

```diff
-         const iJ = (0, Cn.N)();
-         let SJ = await (0, Cn.F)();
+         const cX = (0, Nn.db)();
+         let hX = await (0, Nn.T)();
```

#### 664. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5955` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6166) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5955)

```diff
-             return !(0, yZ.p)((0, yZ.q)(), Vi, JJ, yZ.e) && (0, yZ.l)(Vi, JJ, yZ.e)
+             return !(0, DR.p)((0, DR.q)(), xc, XX, DR.e) && (0, DR.o)(xc, XX, DR.e)
```

#### 665. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5964` → after: `L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6175) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5964)

```diff
-               console.warn(`${QW} ${cJ}: waiting for a WebGL context`);
+               console.warn(`${MA} ${CX}: waiting for a WebGL context`);
```

#### 666. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5967` → after: `L6178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6178) · [Before (L5967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5967)

```diff
-                   sleep: (JJ, ZJ) => (0, TZ.c)(JJ, ZJ).catch((() => {})),
+                   sleep: (XX, RX) => (0, tR.e)(XX, RX).catch((() => {})),
```

#### 667. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5969` → after: `L6180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6180) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5969)

```diff
-                     const JJ = await (0, Cn.Q)();
+                     const XX = await (0, Nn.hb)();
```

#### 668. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5971` → after: `L6182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6182) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5971)

```diff
-                       GR: JJ
+                       UP: XX
```

#### 669. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5975` → after: `L6186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6186) · [Before (L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5975)

```diff
-                     const cJ = (0, bZ.l)("blockedAfterLoss" === ZJ ? "graphicsLost" : "noContext");
+                     const CX = (0, WR.m)("blockedAfterLoss" === RX ? "graphicsLost" : "noContext");
```

#### 670. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5989` → after: `L6200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6200) · [Before (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5989)

```diff
-                   detail: `${cJ}; ${JJ}`,
+                   detail: `${CX}; ${XX}`,
```

#### 671. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5996` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6207) · [Before (L5996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5996)

```diff
-                 } : ((0, hZ.h)("/"), null)
+                 } : ((0, dR.i)("/"), null)
```

#### 672. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L5999` → after: `L6210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6210) · [Before (L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L5999)

```diff
-                 GR: PJ
+                 UP: oX
```

#### 673. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6003` → after: `L6214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6214) · [Before (L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6003)

```diff
-                 const JJ = null !== (xJ = null === PJ || void 0 === PJ ? void 0 : PJ.backend) && void 0 !== xJ ? xJ : "none";
+                 const XX = null !== (iX = null === oX || void 0 === oX ? void 0 : oX.backend) && void 0 !== iX ? iX : "none";
```

#### 674. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6014` → after: `L6225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6225) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6014)

```diff
-                 }), null !== PJ && (0, Cn.K)(PJ.backend)
+                 }), null !== oX && (0, Nn.$)(oX.backend)
```

#### 675. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6023` → after: `L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234) · [Before (L6023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6023)

```diff
-           SJ = ZJ.GR
+           hX = RX.UP
```

#### 676. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6028` → after: `L6239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6239) · [Before (L6028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6028)

```diff
-           console.warn(`${QW} ${cJ.detail}: picking again in ${vi} ms`), await new Promise((JJ => {
+           console.warn(`${MA} ${CX.detail}: picking again in ${Mc} ms`), await new Promise((XX => {
```

#### 677. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6031` → after: `L6242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6242) · [Before (L6031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6031)

```diff
-           const eJ = await (0, Cn.Q)();
+           const fX = await (0, Nn.hb)();
```

#### 678. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6036-L6037` → after: `L6247-L6248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6247-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6247-L6248) · [Before (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6036-L6037)

```diff
-               backend: null !== (sJ = null === eJ || void 0 === eJ ? void 0 : eJ.backend) && void 0 !== sJ ? sJ : "none"
-             }), null !== eJ && (0, Cn.K)(eJ.backend)
+               backend: null !== (aX = null === fX || void 0 === fX ? void 0 : fX.backend) && void 0 !== aX ? aX : "none"
+             }), null !== fX && (0, Nn.$)(fX.backend)
```

#### 679. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6041` → after: `L6252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6252) · [Before (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6041)

```diff
-         if ((0, ie.setCrashBackend)((0, lc.q)(RJ) ? "unsupported" : null !== (ZJ = null === RJ || void 0 === RJ ? void 0 : RJ.backend) && void 0 !== ZJ ? ZJ : "none"), (0, lc.q)(RJ)) return function(JJ) {
+         if ((0, hf.setCrashBackend)((0, lC.q)(PX) ? "unsupported" : null !== (RX = null === PX || void 0 === PX ? void 0 : PX.backend) && void 0 !== RX ? RX : "none"), (0, lC.q)(PX)) return function(XX) {
```

#### 680. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6048` → after: `L6259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6259) · [Before (L6048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6048)

```diff
-           if (sJ && (0, NZ.n)()) return (0, ie.reportNoBackendRetry)("reload", ZJ, cJ, eJ), void ki(`${cJ}, again after ${vi} ms`);
+           if (aX && (0, YR.q)()) return (0, hf.reportNoBackendRetry)("reload", RX, CX, fX), void kc(`${CX}, again after ${Mc} ms`);
```

#### 681. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6051` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6262) · [Before (L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6051)

```diff
-             afterReload: String(NZ.z)
+             afterReload: String(YR.D)
```

#### 682. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6057` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6268) · [Before (L6057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6057)

```diff
-           } = await Promise.all([cJ.e(91), cJ.e(57)]).then((() => cJ(5548)));
+           } = await Promise.all([CX.e(91), CX.e(57)]).then((() => CX(5421)));
```

#### 683. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6065` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276) · [Before (L6065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6065)

```diff
-           } = await Promise.all([cJ.e(307), cJ.e(58)]).then((() => cJ(55274)));
+           } = await Promise.all([CX.e(307), CX.e(58)]).then((() => CX(55046)));
```

#### 684. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6073` → after: `L6284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6284) · [Before (L6073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6073)

```diff
-           } = await cJ.e(59).then((() => cJ(55283)));
+           } = await CX.e(59).then((() => CX(55049)));
```

#### 685. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6078` → after: `L6289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6289) · [Before (L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6078)

```diff
-         if ("webgl" === (null === RJ || void 0 === RJ ? void 0 : RJ.backend) && gF && "address" !== NZ.u.reason) {
+         if ("webgl" === (null === PX || void 0 === PX ? void 0 : PX.backend) && uL && "address" !== YR.x.reason) {
```

#### 686. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6080` → after: `L6291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6291) · [Before (L6080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6080)

```diff
-           null !== JJ && (0, DZ.j)(JJ)
+           null !== XX && (0, IR.h)(XX)
```

#### 687. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6082-L6083` → after: `L6293-L6294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6293-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6293-L6294) · [Before (L6082-L6083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6082-L6083)

```diff
-         const CJ = null !== (eJ = null === RJ || void 0 === RJ ? void 0 : RJ.backend) && void 0 !== eJ ? eJ : null;
-         ux.adapter = null !== (nJ = null === RJ || void 0 === RJ ? void 0 : RJ.adapter) && void 0 !== nJ ? nJ : null, ux.boundAtMs = null, ux.indirectHangs = null, ux.restoresSkipped = null;
+         const GX = null !== (fX = null === PX || void 0 === PX ? void 0 : PX.backend) && void 0 !== fX ? fX : null;
+         Yi.adapter = null !== (nX = null === PX || void 0 === PX ? void 0 : PX.adapter) && void 0 !== nX ? nX : null, Yi.boundAtMs = null, Yi.indirectHangs = null, Yi.restoresSkipped = null;
```

#### 688. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6085-L6086` → after: `L6296-L6297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6296-L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6296-L6297) · [Before (L6085-L6086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6085-L6086)

```diff
-         null === RJ || (0, lc.D)(RJ.reason) || console.info(`${QW} drawing with ${RJ.backend}: ${RJ.reason}`);
-         const gJ = (0, Cn.x)();
+         null === PX || (0, lC.E)(PX.reason) || console.info(`${MA} drawing with ${PX.backend}: ${PX.reason}`);
+         const eX = (0, Nn.E)();
```

#### 689. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6091` → after: `L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6302) · [Before (L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6091)

```diff
-               Kx = JJ.rasterText, gx = JJ.setTextLocalPlayer, JJ.setTextLocalPlayer(null !== (ZJ = null === (cJ = tx) || void 0 === cJ ? void 0 : cJ.info.playerDbId) && void 0 !== ZJ ? ZJ : null), lx = JJ.drainTextRerasters, Nx = JJ.loadTextIcons, JJ.warmText((() => ox)), JJ.text … [truncated]
+               Ii = XX.rasterText, Ti = XX.setTextLocalPlayer, XX.setTextLocalPlayer(null !== (RX = null === (CX = Qi) || void 0 === CX ? void 0 : CX.info.playerDbId) && void 0 !== RX ? RX : null), wi = XX.drainTextRerasters, Hi = XX.loadTextIcons, XX.warmText((() => fL)), XX.text … [truncated]
```

#### 690. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6101-L6102` → after: `L6312-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6312-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6312-L6313) · [Before (L6101-L6102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6101-L6102)

```diff
-         })), (0, DJ.m)(iP).catch((JJ => {
-           console.warn(`${QW} the game code did not load: a join asks again`, JJ)
+         })), (0, IX.p)(co).catch((XX => {
+           console.warn(`${MA} the game code did not load: a join asks again`, XX)
```

#### 691. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6104` → after: `L6315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6315) · [Before (L6104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6104)

```diff
-         const pJ = (0, Cn.i)(RJ);
+         const bX = (0, Nn.l)(PX);
```

#### 692. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6106` → after: `L6317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6317) · [Before (L6106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6106)

```diff
-         pJ.catch((() => {})), "loading" === (0, dZ.z)() && (QJ(), vJ("load"));
+         bX.catch((() => {})), "loading" === (0, yR.B)() && (MX(), BX("load"));
```

#### 693. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6109` → after: `L6320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6320) · [Before (L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6109)

```diff
-             const ZJ = null !== JJ && void 0 !== JJ ? JJ : document.createElement("canvas");
+             const RX = null !== XX && void 0 !== XX ? XX : document.createElement("canvas");
```

#### 694. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6119` → after: `L6330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330) · [Before (L6119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6119)

```diff
-                     null === (JJ = Xx) || void 0 === JJ || JJ.glContextLost(ZJ, cJ, null !== (eJ = null !== (sJ = !1 === (null === (nJ = WP) || void 0 === nJ ? void 0 : nJ.isStopped) ? WP.addDistanceInUse() : null) && void 0 !== sJ ? sJ : null === (WJ = Eh()) || void 0 === WJ ? v … [truncated]
+                     null === (XX = XL) || void 0 === XX || XX.glContextLost(RX, CX, null !== (fX = null !== (aX = !1 === (null === (nX = Ao) || void 0 === nX ? void 0 : nX.isStopped) ? Ao.addDistanceInUse() : null) && void 0 !== aX ? aX : null === (AX = Vd()) || void 0 === AX ? v … [truncated]
```

#### 695. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6123-L6125` → after: `L6334-L6336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6334-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334-L6336) · [Before (L6123-L6125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6123-L6125)

```diff
-             const cJ = (0, tc.f)(),
-               eJ = (0, tc.i)(cJ);
-             ZJ.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, An.f)(ZJ, eJ), (0, tc.b)(ZJ, cJ), ZJ.width = eJ.bufferWidth, ZJ.height = eJ.bufferHeight;
+             const CX = (0, NC.d)(),
+               fX = (0, NC.h)(CX);
+             RX.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, Wn.g)(RX, fX), (0, NC.c)(RX, CX), RX.width = fX.bufferWidth, RX.height = fX.bufferHeight;
```

#### 696. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6134` → after: `L6345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6345) · [Before (L6134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6134)

```diff
-             (0, ie.showUnsupported)((0, bZ.v)("fetch"), Bn.h.fetch, `the previews did not load: ${String(sJ)}`)
+             (0, hf.showUnsupported)((0, WR.u)("fetch"), Hn.e.fetch, `the previews did not load: ${String(aX)}`)
```

#### 697. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6137` → after: `L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6348) · [Before (L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6137)

```diff
-         QJ(), vJ("loading" === (0, dZ.z)() ? "load" : "build");
+         MX(), BX("loading" === (0, yR.B)() ? "load" : "build");
```

#### 698. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6145` → after: `L6356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6356) · [Before (L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6145)

```diff
-             (0, ie.showUnsupported)((0, bZ.v)("fetch"), Bn.h.fetch, `the ${null!==CJ&&void 0!==CJ?CJ:"client"} build did not load: ${String(sJ)}`)
+             (0, hf.showUnsupported)((0, WR.u)("fetch"), Hn.e.fetch, `the ${null!==GX&&void 0!==GX?GX:"client"} build did not load: ${String(aX)}`)
```

#### 699. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6148` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6359) · [Before (L6148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6148)

```diff
-         const IJ = (0, Cn.e)(),
+         const uX = (0, Nn.h)(),
```

#### 700. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6150-L6151` → after: `L6361-L6362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6361-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6361-L6362) · [Before (L6150-L6151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6150-L6151)

```diff
-           AJ = !IJ && "loading" === (0, dZ.z)();
-         vJ("load"), await (0, tn.d)(jJ, {
+           zX = !uX && "loading" === (0, yR.B)();
+         BX("load"), await (0, en.e)(TX, {
```

#### 701. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6153` → after: `L6364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6364) · [Before (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6153)

```diff
-         }), AJ && !(0, dZ.P)() && await (0, tn.d)(jJ, {
+         }), zX && !(0, yR.P)() && await (0, en.e)(TX, {
```

#### 702. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6158` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6369) · [Before (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6158)

```diff
-         const HJ = (0, dZ.o)();
+         const JX = (0, yR.s)();
```

#### 703. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6160-L6161` → after: `L6371-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6371-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6371-L6372) · [Before (L6160-L6161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6160-L6161)

```diff
-           const JJ = (0, dZ.g)();
-           console.warn(`${QW} the wasm client did not ${HJ} here (${JJ}): loading it again`);
+           const XX = (0, yR.k)();
+           console.warn(`${MA} the wasm client did not ${JX} here (${XX}): loading it again`);
```

#### 704. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6188-L6189` → after: `L6399-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6399-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6399-L6400) · [Before (L6188-L6189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6188-L6189)

```diff
-             sleep: JJ => (0, TZ.c)(JJ),
-             outOfMemory: () => (0, zc.b)((0, dZ.k)()),
+             sleep: XX => (0, tR.e)(XX),
+             outOfMemory: () => (0, VC.b)((0, yR.p)()),
```

#### 705. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6191-L6192` → after: `L6402-L6403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6402-L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6402-L6403) · [Before (L6191-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6191-L6192)

```diff
-             stepDownMemory: () => "instantiate" !== (0, dZ.o)() || !di() || (0, We.r)() ? "none" : "halve" === (0, We.o)() ? "halved" : "spent",
-             retry: tn.f
+             stepDownMemory: () => "instantiate" !== (0, yR.s)() || !mc() || (0, Af.q)() ? "none" : "halve" === (0, Af.o)() ? "halved" : "spent",
+             retry: en.g
```

#### 706. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6198` → after: `L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6409) · [Before (L6198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6198)

```diff
-           } = ZJ, sJ = eJ ? JJ : (0, dZ.g)();
+           } = RX, aX = fX ? XX : (0, yR.k)();
```

#### 707. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6211-L6215` → after: `L6422-L6426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6422-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6422-L6426) · [Before (L6211-L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6211-L6215)

```diff
-           (0, dZ.M)() && "compile" !== HJ && "instantiate" !== HJ && hc.m.setItem(VW, !0);
-           const JJ = (0, dZ.o)();
-           if (VJ("instantiate" === JJ || null === JJ ? `instantiate_${zJ((0,dZ.k)())}` : JJ), "call" === JJ) wh({
-             site: yc.A,
-             error: (0, dZ.k)(),
+           (0, yR.N)() && "compile" !== JX && "instantiate" !== JX && dC.m.setItem(UA, !0);
+           const XX = (0, yR.s)();
+           if (UX("instantiate" === XX || null === XX ? `instantiate_${VX((0,yR.p)())}` : XX), "call" === XX) Zd({
+             site: DC.B,
+             error: (0, yR.p)(),
```

#### 708. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6219` → after: `L6430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6430) · [Before (L6219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6219)

```diff
-             const ZJ = null !== JJ && void 0 !== JJ ? JJ : "instantiate",
+             const RX = null !== XX && void 0 !== XX ? XX : "instantiate",
```

#### 709. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6221` → after: `L6432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6432) · [Before (L6221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6221)

```diff
-                 (0, ie.showUnsupported)((0, bZ.v)(ZJ), Bn.h[ZJ], (0, dZ.g)())
+                 (0, hf.showUnsupported)((0, WR.u)(RX), Hn.e[RX], (0, yR.k)())
```

#### 710. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6223` → after: `L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6434) · [Before (L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6223)

```diff
-               eJ = "compile" === HJ || "instantiate" === HJ ? HJ : JJ;
+               fX = "compile" === JX || "instantiate" === JX ? JX : XX;
```

#### 711. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6225-L6229` → after: `L6436-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6436-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6436-L6440) · [Before (L6225-L6229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6225-L6229)

```diff
-               const JJ = bJ || (0, zc.b)((0, dZ.k)());
-               if (gF && (JJ && di() ? !EJ && "spent" !== (0, We.o)(Date.now(), !0) : (0, NZ.n)())) {
-                 const ZJ = (0, dZ.g)();
-                 return (0, ie.reportLoadReload)((0, bZ.v)(eJ), Bn.h[eJ], ZJ), ki(`the wasm client ${JJ?"ran out of memory to":"did not"} ${eJ} here (${ZJ})`), null
-               }(0, ie.showUnsupported)(JJ ? "memory" : (0, bZ.v)(eJ), Bn.h[eJ], (0, dZ.g)())
+               const XX = WX || (0, VC.b)((0, yR.p)());
+               if (uL && (XX && mc() ? !ZX && "spent" !== (0, Af.o)(Date.now(), !0) : (0, YR.q)())) {
+                 const RX = (0, yR.k)();
+                 return (0, hf.reportLoadReload)((0, WR.u)(fX), Hn.e[fX], RX), kc(`the wasm client ${XX?"ran out of memory to":"did not"} ${fX} here (${RX})`), null
+               }(0, hf.showUnsupported)(XX ? "memory" : (0, WR.u)(fX), Hn.e[fX], (0, yR.k)())
```

#### 712. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6234` → after: `L6445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6445) · [Before (L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6234)

```diff
-                 error: (0, dZ.g)(),
+                 error: (0, yR.k)(),
```

#### 713. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6242` → after: `L6453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6453) · [Before (L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6242)

```diff
-         }(0, YZ.P)(jJ.url()) && (0, ie.reportUnstreamedCoreLoad)();
+         }(0, mR.N)(TX.url()) && (0, hf.reportUnstreamedCoreLoad)();
```

#### 714. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6249` → after: `L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6460) · [Before (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6249)

```diff
-             wasm: GJ.SS()
+             wasm: FX.oh()
```

#### 715. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6252-L6254` → after: `L6463-L6465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6463-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6463-L6465) · [Before (L6252-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6252-L6254)

```diff
-             xp: JJ
-           } = jJ.bindings, ZJ = JJ.GeJ();
-           if (ZJ !== Hc.u) return VJ("core_other"), wh({
+             fb: XX
+           } = TX.bindings, RX = XX.PfX();
+           if (RX !== JC.B) return UX("core_other"), Zd({
```

#### 716. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6256` → after: `L6467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6467) · [Before (L6256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6256)

```diff
-             error: `core ABI ${ZJ}, page ABI ${Hc.u}`,
+             error: `core ABI ${RX}, page ABI ${JC.B}`,
```

#### 717. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6259` → after: `L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6470) · [Before (L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6259)

```diff
-           const [cJ, eJ] = (0, Hc.we)();
+           const [CX, fX] = (0, JC.oe)();
```

#### 718. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6262` → after: `L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6473) · [Before (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6262)

```diff
-           return VJ(`core_${zJ(sJ)}`), wh({
+           return UX(`core_${VX(aX)}`), Zd({
```

#### 719. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6269` → after: `L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6480) · [Before (L6269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6269)

```diff
-         const MJ = new yc.k(kJ, dZ.t, {
+         const kX = new DC.k(xX, yR.y, {
```

#### 720. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6274` → after: `L6485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6485) · [Before (L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6274)

```diff
-                 if ("webgpu" !== ZJ || (0, Cn.d)()) return !1;
+                 if ("webgpu" !== RX || (0, Nn.e)()) return !1;
```

#### 721. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6276-L6277` → after: `L6487-L6488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6487-L6488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6487-L6488) · [Before (L6276-L6277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6276-L6277)

```diff
-                   if (JJ.site === yc.g && (0, lc.t)(JJ.error)) return "frames_refused";
-                   return JJ.site === GW && (0, lc.w)(JJ.error) ? "start_failed" : null
+                   if (XX.site === DC.g && (0, lC.r)(XX.error)) return "frames_refused";
+                   return XX.site === FA && (0, lC.v)(XX.error) ? "start_failed" : null
```

#### 722. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6281` → after: `L6492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6492) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6281)

```diff
-                 return sc.I.reloaded(null, !1), (0, ie.reportRenderReload)("webgpu", "start_failed" === sJ ? 0 : 1, cJ, {
+                 return aC.C.reloaded(null, !1), (0, hf.reportRenderReload)("webgpu", "start_failed" === aX ? 0 : 1, CX, {
```

#### 723. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6298-L6299` → after: `L6509-L6510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6509-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6509-L6510) · [Before (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6298-L6299)

```diff
-               return ZJ === Hc.G.RenderDeviceLost
-             })) && ((0, Cn.u)(), (0, nc.g)(), hF.deviceLost(), "webgpu" === CJ && ((0, Nc.h)(Ox), sc.I.lost())), null === (cJ = Xx) || void 0 === cJ || cJ.coreErrors(JJ);
+               return RX === JC.L.RenderDeviceLost
+             })) && ((0, Nn.z)(), (0, nC.d)(), NL.deviceLost(), "webgpu" === GX && ((0, YC.h)(Di), aC.C.lost())), null === (CX = XL) || void 0 === CX || CX.coreErrors(XX);
```

#### 724. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6303` → after: `L6514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6514) · [Before (L6303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6303)

```diff
-                 return JJ === Hc.G.EnvUnknownSky ? (0, ie.unknownSkyWords)(BZ.b.get("skyBox")) : JJ === Hc.G.RenderDeviceLost ? (0, ie.deviceLossWords)(ZJ, ux.boundAtMs) : null === (cJ = Ox) || void 0 === cJ ? void 0 : cJ.keJ(JJ, ZJ)
+                 return XX === JC.L.EnvUnknownSky ? (0, hf.unknownSkyWords)(wR.d.get("skyBox")) : XX === JC.L.RenderDeviceLost ? (0, hf.deviceLossWords)(RX, Yi.boundAtMs) : null === (CX = Di) || void 0 === CX ? void 0 : CX.GfX(XX, RX)
```

#### 725. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6310` → after: `L6521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6521) · [Before (L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6310)

```diff
-               return ZJ === Hc.G.EnvUnknownSky
+               return RX === JC.L.EnvUnknownSky
```

#### 726. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6316-L6321` → after: `L6527-L6532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6527-L6532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6527-L6532) · [Before (L6316-L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6316-L6321)

```diff
-               if ((0, Cn.d)()) return;
-               const PJ = ZJ === Hc.ad.WEBGPU,
-                 xJ = eJ === Hc.ad.PIPELINE_FAILED ? "pipeline_failed" : "lost",
-                 FJ = eJ === Hc.ad.RESTORE_LOST,
-                 iJ = PJ && (0, sc.s)(ux.adapter, cJ, "lost" === xJ, FJ),
-                 SJ = (0, Nc.n)(Ox);
+               if ((0, Nn.e)()) return;
+               const oX = RX === JC.Zc.WEBGPU,
+                 iX = fX === JC.Zc.PIPELINE_FAILED ? "pipeline_failed" : "lost",
+                 LX = fX === JC.Zc.RESTORE_LOST,
+                 cX = oX && (0, aC.k)(Yi.adapter, CX, "lost" === iX, LX),
+                 hX = (0, YC.m)(Di);
```

#### 727. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6326-L6327` → after: `L6537-L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6537-L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6537-L6538) · [Before (L6326-L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6326-L6327)

```diff
-                 const ZJ = void 0 === SJ ? "" : ` (${SJ.message})`;
-                 return void JJ.crash(ie.RENDER_RELOAD_SITE, new Error(`${(0,ie.renderReloadMessage)("webgpu",xJ,cJ)} and ${RJ}${ZJ}`))
+                 const RX = void 0 === hX ? "" : ` (${hX.message})`;
+                 return void XX.crash(hf.RENDER_RELOAD_SITE, new Error(`${(0,hf.renderReloadMessage)("webgpu",iX,CX)} and ${PX}${RX}`))
```

#### 728. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6330` → after: `L6541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6541) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6330)

```diff
-               "lost" === xJ && (0, Cn.u)();
+               "lost" === iX && (0, Nn.z)();
```

#### 729. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6332` → after: `L6543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6543) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6332)

```diff
-                 if (CF.gaveUp(), !(0, NZ.n)()) {
+                 if (QL.gaveUp(), !(0, YR.q)()) {
```

#### 730. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6334-L6335` → after: `L6545-L6546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6545-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6545-L6546) · [Before (L6334-L6335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6334-L6335)

```diff
-                   const ZJ = void 0 === SJ ? "" : ` (${SJ.message})`;
-                   return void JJ.crash(ie.RENDER_RELOAD_SITE, new ie.GraphicsLostError(`${(0,ie.renderReloadMessage)(CJ,xJ,cJ)} and ${NZ.e}${ZJ}`))
+                   const RX = void 0 === hX ? "" : ` (${hX.message})`;
+                   return void XX.crash(hf.RENDER_RELOAD_SITE, new hf.GraphicsLostError(`${(0,hf.renderReloadMessage)(GX,iX,CX)} and ${YR.f}${RX}`))
```

#### 731. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6337` → after: `L6548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6548) · [Before (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6337)

```diff
-                 console.warn(`${QW} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
+                 console.warn(`${MA} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
```

#### 732. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6346-L6347` → after: `L6557-L6558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6557-L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6557-L6558) · [Before (L6346-L6347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6346-L6347)

```diff
-               }), (0, Cn.n)();
-               const tJ = (0, hJ.h)();
+               }), (0, Nn.o)();
+               const NX = (0, dX.e)();
```

#### 733. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6353` → after: `L6564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6564) · [Before (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6353)

```diff
-               const jJ = (0, hJ.q)((() => {
+               const TX = (0, dX.k)((() => {
```

#### 734. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6363` → after: `L6574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6574) · [Before (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6363)

```diff
-             JJ.kind === Hc.Z.SkyImages ? null === (ZJ = dP) || void 0 === ZJ || ZJ.onEvent(JJ.payload) : JJ.kind === Hc.Z.EnvLighting && (MP = 1 === JJ.payload[0])
+             XX.kind === JC.bb.SkyImages ? null === (RX = ko) || void 0 === RX || RX.onEvent(XX.payload) : XX.kind === JC.bb.EnvLighting && (mo = 1 === XX.payload[0])
```

#### 735. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6385` → after: `L6596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6596) · [Before (L6385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6385)

```diff
-                   !1 !== ZJ || JJ.isStopped ? !0 === ZJ && console.info(`${QW} terrain textures handed over again after the renderer lost them`) : console.warn(`${QW} the terrain textures couldn't be handed over again: the terrain draws blank`)
+                   !1 !== RX || XX.isStopped ? !0 === RX && console.info(`${MA} terrain textures handed over again after the renderer lost them`) : console.warn(`${MA} the terrain textures couldn't be handed over again: the terrain draws blank`)
```

#### 736. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6397` → after: `L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6608) · [Before (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6397)

```diff
-               if (JJ.forEachNetOut(ph), Rh(JJ), (0, yc.N)(JJ, {
+               if (XX.forEachNetOut(jd), bd(XX), (0, DC.P)(XX, {
```

#### 737. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6408-L6409` → after: `L6619-L6620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6619-L6620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6619-L6620) · [Before (L6408-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6408-L6409)

```diff
-         if (WP = MJ, null === (WJ = Cc.b.wasmNetReady) || void 0 === WJ || WJ.call(Cc.b, (() => MJ.isStopped ? 0 : MJ.netKeptFrames)), null !== JJ) {
-           MJ.setAntiCheatProbes(LW(dZ.t, JJ.checks)), JJ.watchHeld(bW.CoreFrame, (() => MJ.frame)), JJ.watchHeld(bW.GlueFrame, (() => kJ.frame));
+         if (Ao = kX, null === (AX = GC.e.wasmNetReady) || void 0 === AX || AX.call(GC.e, (() => kX.isStopped ? 0 : kX.netKeptFrames)), null !== XX) {
+           kX.setAntiCheatProbes(SA(yR.y, XX.checks)), XX.watchHeld(WA.CoreFrame, (() => kX.frame)), XX.watchHeld(WA.GlueFrame, (() => xX.frame));
```

#### 738. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6413-L6415` → after: `L6624-L6626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6624-L6626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6624-L6626) · [Before (L6413-L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6413-L6415)

```diff
-             cJ.rh(JJ.rh());
-             const sJ = (0, Vs.eb)((() => {
-               cJ.rh(JJ.rh())
+             CX.Id(XX.Id());
+             const aX = (0, Ua.Z)((() => {
+               CX.Id(XX.Id())
```

#### 739. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6417` → after: `L6628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6628) · [Before (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6417)

```diff
-             let nJ = 6 * (0, Vs.Y)() | 0;
+             let nX = 6 * (0, Ua.Q)() | 0;
```

#### 740. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6421` → after: `L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6632) · [Before (L6421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6421)

```diff
-             (0, cW.i)(WJ);
+             (0, CA.j)(AX);
```

#### 741. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6426` → after: `L6637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6637) · [Before (L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6426)

```diff
-             return (0, ZW.f)(PJ), {
+             return (0, RA.h)(oX), {
```

#### 742. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6433` → after: `L6644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6644) · [Before (L6433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6433)

```diff
-                 cJ.value(Hc.g.ProbeUsedProp, JJ.usedProp()), 0 !== eJ && cJ.setFlags(eJ)
+                 CX.value(JC.i.ProbeUsedProp, XX.usedProp()), 0 !== fX && CX.setFlags(fX)
```

#### 743. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6436` → after: `L6647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6647) · [Before (L6436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6436)

```diff
-                 (0, Vs.gb)(sJ), (0, cW.f)(WJ), (0, ZW.e)(PJ)
+                 (0, Ua.ab)(aX), (0, CA.g)(AX), (0, RA.d)(oX)
```

#### 744. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6442` → after: `L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6653) · [Before (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6442)

```diff
-               eJ = MJ.rings.input.writeRecord(Hc.ub.AntiCheat, JJ, ZJ, cJ, 0)
+               fX = kX.rings.input.writeRecord(JC.vb.AntiCheat, XX, RX, CX, 0)
```

#### 745. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6447` → after: `L6658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6658) · [Before (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6447)

```diff
-         TW = (JJ, ZJ, cJ) => MJ.rings.cmd.writeCmd(JJ, ZJ, cJ), oW = JJ => MJ.rings.cmd.growForCmd(JJ), cx = !1, Yi(), (0, DJ.w)(MJ, {
+         tA = (XX, RX, CX) => kX.rings.cmd.writeCmd(XX, RX, CX), rA = XX => kX.rings.cmd.growForCmd(XX), ai = !1, Kc(), (0, IX.y)(kX, {
```

#### 746. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6449` → after: `L6660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6660) · [Before (L6449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6449)

```diff
-           memory: dZ.t,
+           memory: yR.y,
```

#### 747. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6461` → after: `L6672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6672) · [Before (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6461)

```diff
-           options: BZ.b,
+           options: wR.d,
```

#### 748. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6474` → after: `L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6685) · [Before (L6474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6474)

```diff
-             return null !== (null !== (ZJ = null === (cJ = ui()) || void 0 === cJ ? void 0 : cJ.modelUrl(JJ)) && void 0 !== ZJ ? ZJ : null)
+             return null !== (null !== (RX = null === (CX = qc()) || void 0 === CX ? void 0 : CX.modelUrl(XX)) && void 0 !== RX ? RX : null)
```

#### 749. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6478` → after: `L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6689) · [Before (L6478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6478)

```diff
-         }), (0, yJ.F)({
+         }), (0, DX.C)({
```

#### 750. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6489` → after: `L6700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6700) · [Before (L6489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6489)

```diff
-             (0, AZ.e)()
+             (0, zR.d)()
```

#### 751. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6495` → after: `L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6706) · [Before (L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6495)

```diff
-         }), QP = (0, yJ.y)((() => {
+         }), Uo = (0, DX.w)((() => {
```

#### 752. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6497-L6498` → after: `L6708-L6709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6708-L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6708-L6709) · [Before (L6497-L6498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6497-L6498)

```diff
-           const ZJ = (0, DJ.f)();
-           null === (JJ = (0, DJ.t)()) || void 0 === JJ || JJ.followCursorAim(!0 === (null === ZJ || void 0 === ZJ ? void 0 : ZJ.isSessionLive) ? ZJ : null)
+           const RX = (0, IX.h)();
+           null === (XX = (0, IX.t)()) || void 0 === XX || XX.followCursorAim(!0 === (null === RX || void 0 === RX ? void 0 : RX.isSessionLive) ? RX : null)
```

#### 753. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6504-L6506` → after: `L6715-L6717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6715-L6717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6715-L6717) · [Before (L6504-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6504-L6506)

```diff
-         const uJ = (0, We.l)(),
-           OJ = (0, We.e)(MJ, uJ);
-         aP = uJ.basis, (0, we.l)((0, te.e)(null === OJ ? null : (0, ne.t)(OJ), (0, te.i)())), HP = OJ;
+         const vX = (0, Af.j)(),
+           KX = (0, Af.c)(kX, vX);
+         Bo = vX.basis, (0, zf.k)((0, bf.c)(null === KX ? null : (0, nf.v)(KX), (0, bf.h)())), po = KX;
```

#### 754. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6511-L6512` → after: `L6722-L6723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6722-L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6722-L6723) · [Before (L6511-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6511-L6512)

```diff
-         const rJ = new Ds.e(KJ, (() => kJ.Ap()), (JJ => {
-           MJ.crash(yc.r, JJ)
+         const HX = new Ia.b(qX, (() => xX.Qb()), (XX => {
+           kX.crash(DC.q, XX)
```

#### 755. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6514` → after: `L6725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6725) · [Before (L6514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6514)

```diff
-         bP = rJ, EP = rJ, null !== OJ && rJ.setCeiling(Math.min((0, Ds.s)(OJ), lJ, (0, We.n)()));
+         Zo = HX, Jo = HX, null !== KX && HX.setCeiling(Math.min((0, Ia.k)(KX), lX, (0, Af.k)()));
```

#### 756. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6518` → after: `L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6729) · [Before (L6518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6518)

```diff
-             return null !== ZJ && (null === HP || ZJ < HP) && (HP = ZJ, (0, we.l)((0, te.e)((0, ne.t)(ZJ), (0, te.i)()))), ZJ
+             return null !== RX && (null === po || RX < po) && (po = RX, (0, zf.k)((0, bf.c)((0, nf.v)(RX), (0, bf.h)()))), RX
```

#### 757. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6520` → after: `L6731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6731) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6520)

```diff
-             1 === ZJ ? (0, ie.reportMemoryShed)(JJ, cJ, hP) : console.warn(`${QW} wasm memory: shed again (${JJ}): shed ${ZJ}`, cJ.wasmMemoryShed)
+             1 === RX ? (0, hf.reportMemoryShed)(XX, CX, ho) : console.warn(`${MA} wasm memory: shed again (${XX}): shed ${RX}`, CX.wasmMemoryShed)
```

#### 758. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6522` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6733) · [Before (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6522)

```diff
-           const JJ = (0, lc.P)(GJ);
+           const XX = (0, lC.N)(FX);
```

#### 759. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6524` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6735) · [Before (L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6524)

```diff
-             storedChunks: () => kJ.deJ(),
+             storedChunks: () => xX.NfX(),
```

#### 760. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6527` → after: `L6738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6738) · [Before (L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6527)

```diff
-               return null !== (ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.MeJ()) && void 0 !== ZJ ? ZJ : 0
+               return null !== (RX = null === XX || void 0 === XX ? void 0 : XX.efX()) && void 0 !== RX ? RX : 0
```

#### 761. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6530` → after: `L6741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6741) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6530)

```diff
-           })), (0, Ie.j)("wasm", rJ, (() => {
+           })), (0, Sf.h)("wasm", HX, (() => {
```

#### 762. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6537-L6539` → after: `L6748-L6750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6748-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6748-L6750) · [Before (L6537-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6537-L6539)

```diff
-         const [mJ, fJ] = (0, Re.c)();
-         Tx = (0, te.l)((JJ => {
-           const ZJ = (0, te.q)(JJ, (0, te.i)());
+         const [sX, OX] = (0, Nf.g)();
+         CL = (0, bf.k)((XX => {
+           const RX = (0, bf.n)(XX, (0, bf.h)());
```

#### 763. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6544-L6547` → after: `L6755-L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6755-L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6755-L6758) · [Before (L6544-L6547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6544-L6547)

```diff
-         }), MJ.setAmbientOcclusion(!0 !== hc.k.getItem("disableAmbientOcclusion")), MJ.setPoseLod(!0 !== hc.k.getItem(kZ.Q)), MJ.setDebugLog(Hc.L.Look, !0), MJ.setDebugLog(Hc.L.CameraSet, !0), (0, un.startLookDebug)("wasm", {
-           look: () => MJ.takeDebugLog(Hc.L.Look),
-           cameraSets: () => MJ.takeDebugLog(Hc.L.CameraSet)
-         }), (0, Mn.r)("remesh") && (MJ.setDebugLog(Hc.L.Remesh, !0), XJ = () => MJ.takeDebugLog(Hc.L.Remesh), Dn = new yn((0, On.o)(), XJ));
+         }), kX.setAmbientOcclusion(!0 !== dC.k.getItem("disableAmbientOcclusion")), kX.setPoseLod(!0 !== dC.k.getItem(xR.Q)), kX.setDebugLog(JC.S.Look, !0), kX.setDebugLog(JC.S.CameraSet, !0), (0, Kn.startLookDebug)("wasm", {
+           look: () => kX.takeDebugLog(JC.S.Look),
+           cameraSets: () => kX.takeDebugLog(JC.S.CameraSet)
+         }), (0, mn.r)("remesh") && (kX.setDebugLog(JC.S.Remesh, !0), gX = () => kX.takeDebugLog(JC.S.Remesh), wn = new In((0, qn.l)(), gX));
```

#### 764. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6553` → after: `L6764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6764) · [Before (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6553)

```diff
-           const WJ = (0, xJ.k)("customBindingsChanged", (() => {
+           const AX = (0, iX.m)("customBindingsChanged", (() => {
```

#### 765. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6556` → after: `L6767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6767) · [Before (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6556)

```diff
-           (0, Ee.q)(ZJ);
+           (0, pf.p)(RX);
```

#### 766. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6558` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6769) · [Before (L6558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6558)

```diff
-             FJ = (0, yJ.y)((() => {
+             LX = (0, DX.w)((() => {
```

#### 767. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6560` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6771) · [Before (L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6560)

```diff
-               PJ.size > 0 && Ps() && !0 === (null === (JJ = (0, DJ.f)()) || void 0 === JJ ? void 0 : JJ.localPlayerAlive()) && xJ.j.ph("usedKeyboard")
+               oX.size > 0 && ia() && !0 === (null === (XX = (0, IX.h)()) || void 0 === XX ? void 0 : XX.localPlayerAlive()) && iX.j.ed("usedKeyboard")
```

#### 768. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6562` → after: `L6773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6773) · [Before (L6562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6562)

```diff
-             iJ = re.c.heldSizer((() => (0, tc.n)(JJ))),
+             cX = Of.d.heldSizer((() => (0, NC.n)(XX))),
```

#### 769. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6566` → after: `L6777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6777) · [Before (L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6566)

```diff
-                 sJ.moves(JJ) && (PJ.add(JJ), Ps() && xJ.j.ph("usedKeyboard"))
+                 aX.moves(XX) && (oX.add(XX), ia() && iX.j.ed("usedKeyboard"))
```

#### 770. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6575` → after: `L6786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6786) · [Before (L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6575)

```diff
-                 ns.g.measure(JJ.getBoundingClientRect()), (0, me.l)()
+                 Aa.h.measure(XX.getBoundingClientRect()), (0, gf.l)()
```

#### 771. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6579-L6580` → after: `L6790-L6791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6790-L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6790-L6791) · [Before (L6579-L6580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6579-L6580)

```diff
-                 const cJ = (0, tc.p)(JJ, ZJ),
-                   eJ = re.c.onRelease(ZJ),
+                 const CX = (0, NC.q)(XX, RX),
+                   fX = Of.d.onRelease(RX),
```

#### 772. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6588` → after: `L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6799) · [Before (L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6588)

```diff
-                 ns.g.measure(JJ.getBoundingClientRect())
+                 Aa.h.measure(XX.getBoundingClientRect())
```

#### 773. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6598` → after: `L6809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6809) · [Before (L6598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6598)

```diff
-             SJ = (0, Uc.c)(ZJ);
+             hX = (0, EC.e)(RX);
```

#### 774. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6600` → after: `L6811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6811) · [Before (L6600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6600)

```diff
-             WJ(), FJ(), (0, Ee.q)(null), SJ(), hJ()
+             AX(), LX(), (0, pf.p)(null), hX(), dX()
```

#### 775. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6605` → after: `L6816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6816) · [Before (L6605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6605)

```diff
-           })), !oP && (0, Ss.i)(JJ, sJ) && (0, Ss.e)((() => {
+           })), !Ri && (0, Pa.h)(XX, aX) && (0, Pa.e)((() => {
```

#### 776. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6616-L6617` → after: `L6827-L6828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6827-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6827-L6828) · [Before (L6616-L6617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6616-L6617)

```diff
-         (0, dZ.U)((() => {
-           "call" === (0, dZ.o)() && MJ.crash(yc.A, (0, dZ.k)())
+         (0, yR.T)((() => {
+           "call" === (0, yR.s)() && kX.crash(DC.B, (0, yR.p)())
```

#### 777. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6619` → after: `L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6830) · [Before (L6619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6619)

```diff
-         const oJ = (0, yc.Q)(MJ.rings.worker, (() => {
+         const rX = (0, DC.S)(kX.rings.worker, (() => {
```

#### 778. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6629` → after: `L6840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6840) · [Before (L6629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6629)

```diff
-             module: (0, dZ.w)(),
+             module: (0, yR.z)(),
```

#### 779. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6650` → after: `L6861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6861) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6650)

```diff
-                 if (!eJ || ZJ) return void cJ.Eh(eJ);
+                 if (!fX || RX) return void CX.Wd(fX);
```

#### 780. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6652` → after: `L6863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6863) · [Before (L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6652)

```diff
-                   cJ.Eh(!0)
+                   CX.Wd(!0)
```

#### 781. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6661-L6662` → after: `L6872-L6873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6872-L6873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6872-L6873) · [Before (L6661-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6661-L6662)

```diff
-                   site: yc.I,
-                   error: new Error(`a world-gen worker's load failed (${JJ}): ${nJ}`),
+                   site: DC.H,
+                   error: new Error(`a world-gen worker's load failed (${XX}): ${nX}`),
```

#### 782. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6675` → after: `L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6886) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6675)

```diff
-                 Eh: ZJ => {
+                 Wd: RX => {
```

#### 783. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6677-L6678` → after: `L6888-L6889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6888-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6888-L6889) · [Before (L6677-L6678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6677-L6678)

```diff
-                     build: (0, Ls.j)(),
-                     ageMs: (0, ge.C)()
+                     build: (0, Sa.f)(),
+                     ageMs: (0, Qf.B)()
```

#### 784. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6684` → after: `L6895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6895) · [Before (L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6684)

```diff
-               (0, ie.reportWorkerStartTimeout)(yc.I, JJ, hP)
+               (0, hf.reportWorkerStartTimeout)(DC.H, XX, ho)
```

#### 785. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6699` → after: `L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6910) · [Before (L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6699)

```diff
-                 JJ.rings.worker.writeWorkerRecord(cJ, eJ, sJ, 0, nJ, WJ) || JJ.crash(yc.I, `a world-gen record of kind ${eJ} did not fit the worker-in ring`)
+                 XX.rings.worker.writeWorkerRecord(CX, fX, aX, 0, nX, AX) || XX.crash(DC.H, `a world-gen record of kind ${fX} did not fit the worker-in ring`)
```

#### 786. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6705` → after: `L6916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6916) · [Before (L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6705)

```diff
-             module: (0, dZ.w)(),
+             module: (0, yR.z)(),
```

#### 787. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6709` → after: `L6920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6920) · [Before (L6709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6709)

```diff
-               }, ZJ] = await Promise.all([cJ.e(49).then((() => cJ(55311))), Promise.resolve().then((() => cJ(80))).then((JJ => {
+               }, RX] = await Promise.all([CX.e(49).then((() => CX(55084))), Promise.resolve().then((() => CX(104))).then((XX => {
```

#### 788. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6717-L6718` → after: `L6928-L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6928-L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6928-L6929) · [Before (L6717-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6717-L6718)

```diff
-                 count: (0, Jc.f)(ZJ),
-                 maxKeptLightStates: ZJ || (0, oZ.l)() ? 1 : void 0
+                 count: (0, XC.e)(RX),
+                 maxKeptLightStates: RX || (0, rR.m)() ? 1 : void 0
```

#### 789. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6723` → after: `L6934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6934) · [Before (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6723)

```diff
-                 JJ.rings.worker.writeWorkerRecord(cJ, eJ, sJ, nJ, WJ, PJ) || JJ.crash(yc.s, `a meshing record of kind ${eJ} did not fit the worker-in ring`)
+                 XX.rings.worker.writeWorkerRecord(CX, fX, aX, nX, AX, oX) || XX.crash(DC.t, `a meshing record of kind ${fX} did not fit the worker-in ring`)
```

#### 790. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6727` → after: `L6938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6938) · [Before (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6727)

```diff
-               (0, ie.reportWorkerLost)(yc.s, JJ, hP)
+               (0, hf.reportWorkerLost)(DC.t, XX, ho)
```

#### 791. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6733` → after: `L6944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6944) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6733)

```diff
-               (0, ie.reportWorkerStartTimeout)(yc.s, JJ, hP)
+               (0, hf.reportWorkerStartTimeout)(DC.t, XX, ho)
```

#### 792. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6745` → after: `L6956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6956) · [Before (L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6745)

```diff
-                 JJ.crash(yc.s, void 0 === cJ ? ZJ : new Error(ZJ, {
+                 XX.crash(DC.t, void 0 === CX ? RX : new Error(RX, {
```

#### 793. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6750` → after: `L6961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6961) · [Before (L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6750)

```diff
-                 site: yc.s,
+                 site: DC.t,
```

#### 794. `bundles/bloxd.io/chunks/js/wasmPlay.js` (Changed code · before: `L6756` → after: `L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9fR6967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fa4d6c99cfa77ba2d5c916de4ec6e21d6d762c633f7d6e63b7ac8c46f873be9f) · [After (L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/wasmPlay.js#L6967) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/wasmPlay.js#L6756)

```diff
-         const JZ = (0, nn.n)(XZ.clientSideServerUrls.staticUrl, {
+         const XR = (0, nn.v)(gR.clientSideServerUrls.staticUrl, {
```
