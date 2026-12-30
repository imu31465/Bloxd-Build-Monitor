# Changed — Bundle Modifications Report (Part 022 / 085)

- **Updated at**: `2026-12-31T00:30 JST`
- **Part**: `22 / 85` (**264** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 021](part-021.md) · [Part 023 →](part-023.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/338.js` (sc9uua.5741bbec → f61kqq.249dffbe · continued)

- **File**: `bundles/bloxd.io/chunks/js/338.js` (529 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07)

#### 108. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2060-L2061` → after: `L2166-L2196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2166-L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2166-L2196) · [Before (L2060-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2060-L2061)

```diff
-         get wheelZMoveScene() {
-           return this._wheelZAction !== tm.MoveScene ? null : this._wheelZActionCoordinate
+         const Om = this._typeByName.get(xm.name);
+         void 0 === Om ? this._typeByName.set(xm.name, xm.type) : Om === xm.type || this._typeCollisionWarned.has(xm.name) || (this._typeCollisionWarned.add(xm.name), this._logger.warn(`Metric name '${xm.name}' is already used as a ${Om}; recording it as a ${xm.type} too will blen … [truncated]
+       }
+       _admitNewSeries() {
+         return this._config.maxSeriesPerFlush > this._series.size || (this._seriesCapWarned || (this._seriesCapWarned = !0, this._logger.warn(`Metric series cap reached (${this._config.maxSeriesPerFlush} per flush window); dropping new series until the next flush. Reduce attribut … [truncated]
+       }
+       _fold(mm, xm) {
+         switch (mm.type) {
+           case "count":
+             var Qm;
+             mm.total = (null !== (Qm = mm.total) && void 0 !== Qm ? Qm : 0) + xm;
+             break;
+           case "gauge":
+             mm.last = xm;
+             break;
+           case "histogram": {
+ ... (15 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2063-L2069` → after: `L2198-L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2198-L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2198-L2209) · [Before (L2063-L2069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2063-L2069)

```diff
-         checkInputs() {
-           if (0 === this._wheelDeltaX && 0 === this._wheelDeltaY && 0 == this._wheelDeltaZ) return;
-           this._moveRelative.setAll(0), this._rotateRelative.setAll(0), this._moveScene.setAll(0), this._updateCamera(), this.camera.xUm().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const mm = Am.c.Zero();
-           this.camera.getViewMatrix().invertToRef(mm);
-           const Hm = Am.m.Zero();
-           Am.m.TransformNormalToRef(this._moveRelative, mm, Hm), this.camera.cameraRotation.x += this._rotateRelative.x / 200, this.camera.cameraRotation.y += this._rotateRelative.y / 200, this.camera.cameraDirection.addInPlace(Hm), this.camera.cameraDirection.addInPlace(this._mo … [truncated]
+       }
+       _runBeforeSend(mm) {
+         const xm = this._config.beforeSend;
+         if (!xm) return mm;
+         const Qm = tQ(xm) ? xm : [xm];
+         let am = mm;
+         for (const Xm of Qm) try {
+           const mm = Xm(am);
+           if (!mm) return this._logger.info("Metric was rejected in beforeSend function"), null;
+           am = mm
+         } catch (mm) {
+           return this._logger.error("Error in beforeSend function for metric:", mm), null
```

#### 110. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2071-L2072` → after: `L2211-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2211-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2211-L2308) · [Before (L2071-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2071-L2072)

```diff
-         _updateCamera() {
-           this._updateCameraProperty(this._wheelDeltaX, this._wheelXAction, this._wheelXActionCoordinate), this._updateCameraProperty(this._wheelDeltaY, this._wheelYAction, this._wheelYActionCoordinate), this._updateCameraProperty(this._wheelDeltaZ, this._wheelZAction, this._whee … [truncated]
+         return am
+       }
+       _armFlushTimer() {
+         this._flushTimer.pending || this._flushTimer.arm(this._nextFlushDelay())
+       }
+       _nextFlushDelay() {
+         return Math.max(sn(this._config.flushIntervalMs, this._consecutiveFlushFailures, this._flushJitter, 3e4), this._retryAfter.remainingMs())
+       }
+       _doFlush() {
+         var mm = this;
+         return iQ((function*() {
+           if (mm._flushTimer.clear(), 0 === mm._series.size) return;
+           const xm = mm._series;
+           mm._series = new Map, mm._seriesCapWarned = !1, mm._typeByName = new Map, mm._typeCollisionWarned = new Set;
+           const Qm = mm._generation,
+             am = yield mm._instance._sendMetricsBatch(mm._buildPayload(xm));
+ ... (82 more added lines; see GitHub link above)
```

#### 111. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2074-L2090` → after: `L2310-L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2310-L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2310-L2318) · [Before (L2074-L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2074-L2090)

```diff
-         _updateCameraProperty(mm, Hm, Um) {
-           if (0 === mm) return;
-           if (null === Hm || null === Um) return;
-           let dm = null;
-           switch (Hm) {
-             case tm.MoveRelative:
-               dm = this._moveRelative;
-               break;
-             case tm.RotateRelative:
-               dm = this._rotateRelative;
-               break;
-             case tm.MoveScene:
-               dm = this._moveScene
-           }
-           switch (Um) {
-             case 0:
- ... (1 more removed lines; see GitHub link above)
+         return Array.from(Qm.values())
+       }
+       _mergeWindowBack(mm) {
+         for (const [am, Xm] of mm) {
+           const mm = this._series.get(am);
+           if (mm) switch (mm.windowStartMs = Math.min(mm.windowStartMs, Xm.windowStartMs), mm.type) {
+             case "count":
+               var xm, Qm;
+               mm.total = (null !== (xm = mm.total) && void 0 !== xm ? xm : 0) + (null !== (Qm = Xm.total) && void 0 !== Qm ? Qm : 0);
```

#### 112. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2092-L2093` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2320) · [Before (L2092-L2093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2092-L2093)

```diff
-             case 1:
-               dm.set(0, mm, 0);
+             case "gauge":
```

#### 113. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2095-L2133` → after: `L2322-L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2322-L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2322-L2342) · [Before (L2095-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2095-L2133)

```diff
-             case 2:
-               dm.set(0, 0, mm)
-           }
-         }
-       }, (() => {
-         const Am = "function" === typeof Symbol && Symbol.metadata ? Object.create(am[Symbol.metadata] ?? null) : void 0;
-         Hm = [(0, xm.G)()], Um = [(0, xm.G)()], Dm = [(0, xm.G)()], Bm = [(0, xm.G)()], Pm = [(0, xm.G)()], Lm = [(0, xm.G)()], Fm = [(0, xm.G)()], hm = [(0, xm.G)()], bm = [(0, xm.G)()], (0, dm.h)(mm, null, Hm, {
-           kind: "setter",
-           name: "wheelXMoveRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelXMoveRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelXMoveRelative = Hm
-             }
- ... (23 more removed lines; see GitHub link above)
+             case "histogram":
+               if (Xm.hist)
+                 if (mm.hist) {
+                   mm.hist.count += Xm.hist.count, mm.hist.sum += Xm.hist.sum, mm.hist.min = Math.min(mm.hist.min, Xm.hist.min), mm.hist.max = Math.max(mm.hist.max, Xm.hist.max);
+                   for (let xm = 0; mm.hist.bucketCounts.length > xm; xm++) mm.hist.bucketCounts[xm] += Xm.hist.bucketCounts[xm]
+                 } else mm.hist = Xm.hist
+           } else this._admitNewSeries() && this._series.set(am, Xm)
+         }
+       }
+     };
+     const wn = function(mm) {
+         let {
+           debugEnabled: xm
+         } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qm = {
+           _log(Qm) {
+ ... (5 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2136-L2146` → after: `L2347-L2349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2347-L2349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2347-L2349) · [Before (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2136-L2146)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Bm, {
-           kind: "setter",
-           name: "wheelXRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelXRotateRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelXRotateRelative = Hm
-             }
+           debug() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("debug", ...xm)
```

#### 115. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2148-L2158` → after: `L2351-L2353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2351-L2353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2351-L2353) · [Before (L2148-L2158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2148-L2158)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Pm, {
-           kind: "setter",
-           name: "wheelYRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelYRotateRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelYRotateRelative = Hm
-             }
+           info() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("log", ...xm)
```

#### 116. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2160-L2170` → after: `L2355-L2357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2355-L2357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2355-L2357) · [Before (L2160-L2170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2160-L2170)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Lm, {
-           kind: "setter",
-           name: "wheelZRotateRelative",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelZRotateRelative" in mm,
-             set: (mm, Hm) => {
-               mm.wheelZRotateRelative = Hm
-             }
+           warn() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("warn", ...xm)
```

#### 117. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2172-L2182` → after: `L2359-L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2359-L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2359-L2361) · [Before (L2172-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2172-L2182)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, Fm, {
-           kind: "setter",
-           name: "wheelXMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelXMoveScene" in mm,
-             set: (mm, Hm) => {
-               mm.wheelXMoveScene = Hm
-             }
+           error() {
+             for (var mm = arguments.length, xm = new Array(mm), am = 0; am < mm; am++) xm[am] = arguments[am];
+             Qm._log("error", ...xm)
```

#### 118. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2184-L2194` → after: `L2363-L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2363-L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2363-L2365) · [Before (L2184-L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2184-L2194)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, hm, {
-           kind: "setter",
-           name: "wheelYMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelYMoveScene" in mm,
-             set: (mm, Hm) => {
-               mm.wheelYMoveScene = Hm
-             }
+           critical() {
+             for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
+             console.error(mm, ...Qm)
```

#### 119. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2196-L2206` → after: `L2367-L2368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2367-L2368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2367-L2368) · [Before (L2196-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2196-L2206)

```diff
-           metadata: Am
-         }, null, km), (0, dm.h)(mm, null, bm, {
-           kind: "setter",
-           name: "wheelZMoveScene",
-           static: !1,
-           private: !1,
-           access: {
-             has: mm => "wheelZMoveScene" in mm,
-             set: (mm, Hm) => {
-               mm.wheelZMoveScene = Hm
-             }
+           uninitializedWarning(mm) {
+             Qm.error(`You must initialize PostHog before calling ${mm}`)
```

#### 120. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2208-L2619` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2370) · [Before (L2208-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2208-L2619)

```diff
-           metadata: Am
-         }, null, km), Am && Object.defineProperty(mm, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Am
-         })
-       })(), mm
-     })();
-     Im.FreeCameraMouseWheelInput = jm;
-     let Zm = (() => {
-       var mm;
-       let Hm, Um, Dm = [],
-         Bm = [],
-         Pm = [],
-         Lm = [];
- ... (396 more removed lines; see GitHub link above)
+           createLogger: (xm, Qm) => wn(`${mm} ${xm}`, Qm)
```

#### 121. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2621-L2638` → after: `L2372-L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2372-L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2372-L2378) · [Before (L2621-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2621-L2638)

```diff
-         if (mm && Lm(this.pickedMesh, Um), this.ray) {
-           const Hm = dm.g.hC[0].LHm(Um);
-           mm || Lm(this.pickedMesh, Hm), dm.m.Dot(Hm, this.ray.direction) > 0 && Um.negateInPlace()
-         }
-         return Um.normalize(), Um
-       }
-       getTextureCoordinates() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm.e.UVKind;
-         if (!this.pickedMesh || !this.pickedMesh.isVerticesDataPresent(mm)) return null;
-         const Hm = this.pickedMesh.NUm();
-         if (!Hm) return null;
-         const Um = this.pickedMesh.getVerticesData(mm);
-         if (!Um) return null;
-         let Am = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId]),
-           Dm = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId + 1]),
-           Bm = dm.j.FromArray(Um, 2 * Hm[3 * this.faceId + 2]);
- ... (2 more removed lines; see GitHub link above)
+         return Qm
+       },
+       In = wn("[PostHog.js]"),
+       En = In.createLogger;
+ 
+     function Bn(mm, xm) {
+       tQ(mm) && mm.forEach(xm)
```

#### 122. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2640-L2773` → after: `L2380-L2400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2380-L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2380-L2400) · [Before (L2640-L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2640-L2773)

```diff
-   },
-   44593: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => dm
-     });
-     let dm = !1
-   },
-   44498: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       c: () => bm
-     });
-     var dm = Um(44243),
-       xm = Um(44226),
-       Am = Um(44234);
-     class Dm {
-       constructor(mm, Hm, Um) {
- ... (118 more removed lines; see GitHub link above)
+ 
+     function pn(mm, xm) {
+       if (!rQ(mm))
+         if (tQ(mm)) mm.forEach(xm);
+         else if ((mm => mm instanceof FormData)(mm)) mm.forEach(((mm, Qm) => xm(mm, Qm)));
+       else
+         for (const Qm in mm) uQ.call(mm, Qm) && xm(mm[Qm], Qm)
+     }
+     const Mn = function(mm) {
+       for (var xm = arguments.length, Qm = new Array(xm > 1 ? xm - 1 : 0), am = 1; am < xm; am++) Qm[am - 1] = arguments[am];
+       for (const Xm of Qm)
+         for (const xm in Xm) void 0 !== Xm[xm] && (mm[xm] = Xm[xm]);
+       return mm
+     };
+ 
+     function Wn(mm) {
+ ... (5 more added lines; see GitHub link above)
```

#### 123. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2775-L2804` → after: `L2402-L2409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2402-L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2402-L2409) · [Before (L2775-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2775-L2804)

```diff
-     Dm._TmpVector3 = (0, dm.e)(3, xm.m.Zero);
-     class Bm {
-       constructor(mm, Hm, Um) {
-         this.center = xm.m.Zero(), this.centerWorld = xm.m.Zero(), this.minimum = xm.m.Zero(), this.maximum = xm.m.Zero(), this.reConstruct(mm, Hm, Um)
-       }
-       reConstruct(mm, Hm, Um) {
-         this.minimum.LHm(mm), this.maximum.LHm(Hm);
-         const dm = xm.m.Distance(mm, Hm);
-         Hm.addToRef(mm, this.center).scaleInPlace(.5), this.radius = .5 * dm, this._update(Um || xm.c.IdentityReadOnly)
-       }
-       scale(mm) {
-         const Hm = Bm._TmpVector3,
-           Um = this.maximum.subtractToRef(this.minimum, Hm[0]),
-           dm = Um.length();
-         Um.normalizeFromLength(dm);
-         const xm = dm * mm,
- ... (14 more removed lines; see GitHub link above)
+     const jn = function(mm) {
+         return function() {
+           try {
+             for (var xm = arguments.length, Qm = new Array(xm), am = 0; am < xm; am++) Qm[am] = arguments[am];
+             return mm.apply(this, Qm)
+           } catch (mm) {
+             In.critical("Implementation error. Please turn on debug mode and open a ticket on https://app.posthog.com/home#panel=support%3Asupport%3A."), In.critical(mm)
+           }
```

#### 124. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2849-L2917` → after: `L2412-L2424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2412-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2412-L2424) · [Before (L2849-L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2849-L2917)

```diff
-       hm = (mm, Hm, Um) => (Fm(mm, Hm, Pm), Fm(mm, Um, Lm), !(Pm.min > Lm.max || Lm.min > Pm.max));
-     class bm {
-       constructor(mm, Hm, Um) {
-         this._isLocked = !1, this.boundingBox = new Dm(mm, Hm, Um), this.boundingSphere = new Bm(mm, Hm, Um)
-       }
-       reConstruct(mm, Hm, Um) {
-         this.boundingBox.reConstruct(mm, Hm, Um), this.boundingSphere.reConstruct(mm, Hm, Um)
-       }
-       get minimum() {
-         return this.boundingBox.minimum
-       }
-       get maximum() {
-         return this.boundingBox.maximum
-       }
-       get isLocked() {
-         return this._isLocked
- ... (53 more removed lines; see GitHub link above)
+       qn = function(mm) {
+         const xm = {};
+         return pn(mm, (function(mm, Qm) {
+           (oQ(mm) && mm.length > 0 || dQ(mm)) && (xm[Qm] = mm)
+         })), xm
+       };
+ 
+     function zn(mm) {
+       const xm = PX({}, mm);
+       for (const Qm of ["name", "message", "stack", "cause", "errors"]) try {
+         Qm in mm && (xm[Qm] = mm[Qm])
+       } catch (mm) {}
+       return xm
```

#### 125. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2919-L2926` → after: `L2426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2426) · [Before (L2919-L2926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2919-L2926)

```diff
-     bm._TmpVector3 = (0, dm.e)(2, xm.m.Zero)
-   },
-   44212: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Am
-     });
-     var dm = Um(44157);
-     let xm = !1;
+     const Ln = ["herokuapp.com", "vercel.app", "netlify.app"];
```

#### 126. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2928-L2949` → after: `L2428-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2428-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2428-L2434) · [Before (L2928-L2949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2928-L2949)

```diff
-     function Am() {
-       xm || (xm = !0, dm.e.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, dm.e.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, dm.e.prototype.createRenderPassId = function(mm) {
-         const Hm = ++dm.e._RenderPassIdCounter;
-         return this._renderPassNames[Hm] = mm ?? "NONAME", Hm
-       }, dm.e.prototype.releaseRenderPassId = function(mm) {
-         this._renderPassNames[mm] = void 0;
-         for (let Hm = 0; Hm < this.scenes.length; ++Hm) {
-           const Um = this.scenes[Hm];
-           for (let Hm = 0; Hm < Um.meshes.length; ++Hm) {
-             const dm = Um.meshes[Hm];
-             if (dm._releaseRenderPassId(mm), dm.DUm)
-               for (let Hm = 0; Hm < dm.DUm.length; ++Hm) {
- ... (6 more removed lines; see GitHub link above)
+     function Cn(mm) {
+       const xm = null == mm ? void 0 : mm.hostname;
+       if (!oQ(xm)) return !1;
+       const Qm = xm.split(".").slice(-2).join(".");
+       for (const am of Ln)
+         if (Qm === am) return !1;
+       return !0
```

#### 127. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2959-L2966` → after: `L2437-L2444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2437-L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2437-L2444) · [Before (L2959-L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2959-L2966)

```diff
-     function Am() {
-       xm || (xm = !0, dm.ThinEngine.prototype.updateDynamicIndexBuffer = function(mm, Hm) {
-         let Um;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(mm), Um = mm.is32Bits ? Hm instanceof Uint32Array ? Hm : new Uint32Array(Hm) : Hm instanceof Uint16Array ? Hm : new Uint16Array(Hm), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Um, … [truncated]
-       }, dm.ThinEngine.prototype.updateDynamicVertexBuffer = function(mm, Hm, Um, dm) {
-         this.bindArrayBuffer(mm), void 0 === Um && (Um = 0);
-         const xm = Hm.byteLength || Hm.length;
-         void 0 === dm || dm >= xm && 0 === Um ? Hm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Um, new Float32Array(Hm)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Um, Hm) : Hm instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, Um, new Floa … [truncated]
+     function Rn(mm, xm, Qm, am) {
+       const {
+         capture: Xm = !1,
+         passive: Om = !0
+       } = null != am ? am : {};
+       null == mm || mm.addEventListener(xm, Qm, {
+         capture: Xm,
+         passive: Om
```

#### 128. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L2969-L3008` → after: `L2447-L2449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2447-L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2447-L2449) · [Before (L2969-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L2969-L3008)

```diff
-   },
-   44139: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       d: () => qm,
-       e: () => Km,
-       k: () => Qm,
-       h: () => nm,
-       m: () => om
-     });
-     class dm {
-       constructor() {
-         this.children = []
-       }
-       isValid(mm) {
-         return !0
-       }
- ... (24 more removed lines; see GitHub link above)
+ 
+     function Hn(mm) {
+       return "ph_toolbar_internal" === mm.name
```

#### 129. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3010-L3018` → after: `L2451-L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2451-L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2451-L2463) · [Before (L3010-L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3010-L3018)

```diff
-     class xm {
-       constructor() {
-         this._lines = []
-       }
-       get currentLine() {
-         return this._lines[this.lineIndex]
-       }
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+     const mg = mm => {
+       if (mQ) {
+         try {
+           const xm = mm + "=",
+             Qm = mQ.cookie.split(";").filter((mm => mm.length));
+           for (let mm = 0; Qm.length > mm; mm++) {
+             let am = Qm[mm];
+             for (;
+               " " == am.charAt(0);) am = am.substring(1, am.length);
+             if (0 === am.indexOf(xm)) return decodeURIComponent(am.substring(xm.length, am.length))
+           }
+         } catch (mm) {}
+         return null
```

#### 130. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3020-L3026` → after: `L2465-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2465-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2465-L2495) · [Before (L3020-L3026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3020-L3026)

```diff
-       set lines(mm) {
-         this._lines.length = 0;
-         for (const Hm of mm) {
-           if (!Hm || "\r" === Hm) continue;
-           if ("#" === Hm[0]) {
-             this._lines.push(Hm);
-             continue
+     };
+     Math.trunc || (Math.trunc = function(mm) {
+       return 0 > mm ? Math.ceil(mm) : Math.floor(mm)
+     }), Number.isInteger || (Number.isInteger = function(mm) {
+       return dQ(mm) && isFinite(mm) && Math.floor(mm) === mm
+     });
+     var xg = class mm {
+         constructor(mm) {
+           if (this.bytes = mm, 16 !== mm.length) throw new TypeError("not 128-bit length")
+         }
+         static fromFieldsV7(xm, Qm, am, Xm) {
+           if (!Number.isInteger(xm) || !Number.isInteger(Qm) || !Number.isInteger(am) || !Number.isInteger(Xm) || 0 > xm || 0 > Qm || 0 > am || 0 > Xm || xm > 0xffffffffffff || Qm > 4095 || am > 1073741823 || Xm > 4294967295) throw new RangeError("invalid field value");
+           const Om = new Uint8Array(16);
+           return Om[0] = xm / Math.pow(2, 40), Om[1] = xm / Math.pow(2, 32), Om[2] = xm / Math.pow(2, 24), Om[3] = xm / Math.pow(2, 16), Om[4] = xm / 256, Om[5] = xm, Om[6] = 112 | Qm >>> 8, Om[7] = Qm, Om[8] = 128 | am >>> 24, Om[9] = am >>> 16, Om[10] = am >>> 8, Om[11] = am, O … [truncated]
+         }
+         toString() {
+ ... (15 more added lines; see GitHub link above)
```

#### 131. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3028-L3032` → after: `L2497-L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2497-L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2497-L2508) · [Before (L3028-L3032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3028-L3032)

```diff
-           const mm = Hm.trim();
-           if (!mm) continue;
-           if (mm.startsWith("//")) {
-             this._lines.push(Hm);
-             continue
+           return 0
+         }
+       },
+       Qg = class {
+         generate() {
+           const mm = this.generateOrAbort();
+           if (!kQ(mm)) return mm;
+           {
+             this._timestamp = 0;
+             const mm = this.generateOrAbort();
+             if (kQ(mm)) throw new Error("Could not generate UUID after timestamp reset");
+             return mm
```

#### 132. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3034-L3036` → after: `L2510-L2516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2510-L2516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2510-L2516) · [Before (L3034-L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3034-L3036)

```diff
-           const Um = mm.indexOf(";");
-           if (-1 === Um) this._lines.push(mm);
-           else if (Um === mm.length - 1) mm.length > 1 && this._lines.push(mm);
+         }
+         generateOrAbort() {
+           const mm = (() => {
+             const mm = Date.now();
+             return dQ(mm) && isFinite(mm) ? Math.min(Math.max(Math.floor(mm), 0), 0xffffffffffff) : 0
+           })();
+           if (mm > this._timestamp) this._timestamp = mm, this._resetCounter();
```

#### 133. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3038-L3042` → after: `L2518-L2519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2518-L2519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2518-L2519) · [Before (L3038-L3042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3038-L3042)

```diff
-             const mm = Hm.split(";");
-             for (let Hm = 0; Hm < mm.length; Hm++) {
-               let Um = mm[Hm];
-               Um && (Um = Um.trim(), Um && this._lines.push(Um + (Hm !== mm.length - 1 ? ";" : "")))
-             }
+             if (this._timestamp >= mm + 1e4) return;
+             this._counter++, this._counter > 4398046511103 && (this._timestamp++, this._resetCounter())
```

#### 134. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3045-L3051` → after: `L2523-L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2523-L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2523-L2524) · [Before (L3045-L3051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3045-L3051)

```diff
-       }
-     }
-     class Am extends dm {
-       process(mm, Hm, Um) {
-         for (let dm = 0; dm < this.children.length; dm++) {
-           const xm = this.children[dm];
-           if (xm.isValid(mm)) return xm.process(mm, Hm, Um)
+         _resetCounter() {
+           this._counter = 1024 * this._random.nextUint32() + (1023 & this._random.nextUint32())
```

#### 135. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3053-L3108` → after: `L2526-L2538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2526-L2538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2526-L2538) · [Before (L3053-L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3053-L3108)

```diff
-         return ""
-       }
-     }
-     class Dm extends dm {
-       isValid(mm) {
-         return this.testExpression.isTrue(mm)
-       }
-     }
-     class Bm {
-       isTrue(mm) {
-         return !0
-       }
-       static postfixToInfix(mm) {
-         const Hm = [];
-         for (const Um of mm)
-           if (void 0 === Bm._OperatorPriority[Um]) Hm.push(Um);
- ... (40 more removed lines; see GitHub link above)
+         constructor() {
+           this._timestamp = 0, this._counter = 0, this._random = new Xg
+         }
+       };
+     let ag = mm => {
+       if ("u" > typeof UUIDV7_DENY_WEAK_RNG && UUIDV7_DENY_WEAK_RNG) throw new Error("no cryptographically strong RNG available");
+       for (let xm = 0; mm.length > xm; xm++) mm[xm] = 65536 * Math.trunc(65536 * Math.random()) + Math.trunc(65536 * Math.random());
+       return mm
+     };
+     Cx && !kQ(Cx.crypto) && crypto.getRandomValues && (ag = mm => crypto.getRandomValues(mm));
+     var Xg = class {
+       nextUint32() {
+         return this._buffer.length > this._cursor || (ag(this._buffer), this._cursor = 0), this._buffer[this._cursor++]
```

#### 136. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3110-L3112` → after: `L2540-L2541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2540-L2541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2540-L2541) · [Before (L3110-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3110-L3112)

```diff
-       static ClearCache() {
-         const mm = Array.from(Bm._InfixToPostfixCache.entries()).sort(((mm, Hm) => mm[1].accessTime - Hm[1].accessTime));
-         for (let Hm = 0; Hm < Bm.InfixToPostfixCacheCleanupSize; Hm++) Bm._InfixToPostfixCache.delete(mm[Hm][0])
+       constructor() {
+         this._buffer = new Uint32Array(8), this._cursor = 1 / 0
```

#### 137. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3114-L3124` → after: `L2543-L2784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2543-L2784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2543-L2784) · [Before (L3114-L3124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3114-L3124)

```diff
-     }
-     Bm.InfixToPostfixCacheLimitSize = 5e4, Bm.InfixToPostfixCacheCleanupSize = 25e3, Bm._InfixToPostfixCache = new Map, Bm._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, Bm._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class Pm extends Bm {
-       constructor(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = mm, this.not = Hm
+     };
+     let Og;
+     const ng = () => gg().toString(),
+       gg = () => (Og || (Og = new Qg)).generate();
+     let Yg = "";
+     const vg = /[a-z0-9][a-z0-9-]+\.[a-z]{2,}$/i;
+     let cg = null;
+     const Kg = {
+       _is_supported() {
+         if (!TQ(cg)) return cg;
+         if (cg = !1, mQ) try {
+           const mm = `__ph_cookie_support_${ng()}`;
+           Kg._set(mm, "xyz"), cg = '"xyz"' === mg(mm), Kg._remove(mm)
+         } catch (am) {
+           cg = !1
+         }
+ ... (226 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3126-L3128` → after: `L2786-L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2786-L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2786-L2787) · [Before (L3126-L3128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3126-L3128)

```diff
-       isTrue(mm) {
-         let Hm = void 0 !== mm[this.define];
-         return this.not && (Hm = !Hm), Hm
+       get _config() {
+         return this._instance.config
```

#### 139. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3130-L3133` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2789-L2790) · [Before (L3130-L3133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3130-L3133)

```diff
-     }
-     class Lm extends Bm {
-       isTrue(mm) {
-         return this.leftOperand.isTrue(mm) || this.rightOperand.isTrue(mm)
+       get consent() {
+         return this._getDnt() ? 0 : this._storedConsent
```

#### 140. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3135-L3138` → after: `L2792-L2793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2792-L2793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2792-L2793) · [Before (L3135-L3138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3135-L3138)

```diff
-     }
-     class Fm extends Bm {
-       isTrue(mm) {
-         return this.leftOperand.isTrue(mm) && this.rightOperand.isTrue(mm)
+       isOptedOut() {
+         return "always" === this._config.cookieless_mode || this.isRejected() || -1 === this.consent && "on_reject" === this._config.cookieless_mode
```

#### 141. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3140-L3143` → after: `L2795-L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2795-L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2795-L2796) · [Before (L3140-L3143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3140-L3143)

```diff
-     }
-     class hm extends Bm {
-       constructor(mm, Hm, Um) {
-         super(), this.define = mm, this.operand = Hm, this.testValue = Um
+       isOptedIn() {
+         return !this.isOptedOut()
```

#### 142. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3145-L3146` → after: `L2798-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2798-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2798-L2799) · [Before (L3145-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3145-L3146)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       isExplicitlyOptedOut() {
+         return 0 === this.consent
```

#### 143. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3148-L3172` → after: `L2801-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2801-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2801-L2846) · [Before (L3148-L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3148-L3172)

```diff
-       isTrue(mm) {
-         let Hm = !1;
-         const Um = parseInt(void 0 != mm[this.define] ? mm[this.define] : this.define),
-           dm = parseInt(void 0 != mm[this.testValue] ? mm[this.testValue] : this.testValue);
-         if (isNaN(Um) || isNaN(dm)) return !1;
-         switch (this.operand) {
-           case ">":
-             Hm = Um > dm;
-             break;
-           case "<":
-             Hm = Um < dm;
-             break;
-           case "<=":
-             Hm = Um <= dm;
-             break;
-           case ">=":
- ... (9 more removed lines; see GitHub link above)
+       isRejected() {
+         return 0 === this.consent || -1 === this.consent && this._config.opt_out_capturing_by_default
+       }
+       optInOut(mm) {
+         this.Txm._set(this._storageKey, mm ? 1 : 0, this._config.cookie_expiration, this._config.cross_subdomain_cookie, this._config.secure_cookie)
+       }
+       reset() {
+         this.Txm._remove(this._storageKey, this._config.cross_subdomain_cookie)
+       }
+       get _storageKey() {
+         const {
+           token: mm,
+           opt_out_capturing_cookie_prefix: xm,
+           consent_persistence_name: Qm
+         } = this._instance.config;
+         return Qm || (xm ? xm + mm : "__ph_opt_in_out_" + mm)
+ ... (30 more added lines; see GitHub link above)
```

#### 144. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3187` → after: `L2851-L2852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2851-L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2851-L2852) · [Before (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3187)

```diff
-       mm.processor && mm.processor.initializeShaders && mm.processor.initializeShaders(mm.processingContext)
+       var xm;
+       return mm instanceof Element && ("__POSTHOG_TOOLBAR__" === mm.id || !!(null === (xm = mm.closest) || void 0 === xm ? void 0 : xm.call(mm, ".toolbar-global-fade-container")))
```

#### 145. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3190-L3212` → after: `L2855-L2856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2855-L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2855-L2856) · [Before (L3190-L3212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3190-L3212)

```diff
-     function Qm(mm, Hm, Um, dm) {
-       Hm.processor?.preProcessShaderCode && (mm = Hm.processor.preProcessShaderCode(mm, Hm.isFragment)), nm(mm, Hm, (mm => {
-         Hm.processCodeAfterIncludes && (mm = Hm.processCodeAfterIncludes(Hm.isFragment ? "fragment" : "vertex", mm, Hm.defines));
-         const xm = function(mm, Hm, Um) {
-           let dm = function(mm, Hm) {
-             if (Hm.processor?.noPrecision) return mm;
-             const Um = Hm.shouldUseHighPrecisionShader; - 1 === mm.indexOf("precision highp float") ? mm = Um ? "precision highp float;\n" + mm : "precision mediump float;\n" + mm : Um || (mm = mm.replace("precision highp float", "precision mediump float"));
-             return mm
-           }(mm, Hm);
-           if (!Hm.processor) return dm;
-           if (0 === Hm.processor.shaderLanguage && -1 !== dm.indexOf("#version 3") && (dm = dm.replace("#version 300 es", ""), !Hm.processor.parseGLES3)) return dm;
-           const xm = Hm.defines,
-             Am = Cm(Hm, Um);
-           Hm.processor.preProcessor && (dm = Hm.processor.preProcessor(dm, xm, Am, Hm.isFragment, Hm.processingContext));
-           const Dm = {};
-           dm = Zm(dm, Am, Hm, Dm), Hm.processor.postProcessor && (dm = Hm.processor.postProcessor(dm, xm, Hm.isFragment, Hm.processingContext, Um ? {
- ... (7 more removed lines; see GitHub link above)
+     function Gg(mm) {
+       return !!mm && 1 === mm.nodeType
```

#### 146. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3215-L3219` → after: `L2859-L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2859-L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2859-L2860) · [Before (L3215-L3219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3215-L3219)

```diff
-     function qm(mm, Hm, Um) {
-       return Um.processor && Um.processor.finalizeShaders ? Um.processor.finalizeShaders(mm, Hm, Um.processingContext) : {
-         vertexCode: mm,
-         fragmentCode: Hm
-       }
+     function fg(mm, xm) {
+       return !!mm && !!mm.tagName && mm.tagName.toLowerCase() === xm.toLowerCase()
```

#### 147. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3223-L3233` → after: `L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2864) · [Before (L3223-L3233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3223-L3233)

```diff
-       const Hm = /defined\((.+)\)/.exec(mm);
-       if (Hm && Hm.length) return new Pm(Hm[1].trim(), "!" === mm[0]);
-       const Um = ["==", "!=", ">=", "<=", "<", ">"];
-       let dm = "",
-         xm = 0;
-       for (dm of Um)
-         if (xm = mm.indexOf(dm), xm > -1) break;
-       if (-1 === xm) return new Pm(mm);
-       const Am = mm.substring(0, xm).trim(),
-         Dm = mm.substring(xm + dm.length).trim();
-       return new hm(Am, dm, Dm)
+       return !!mm && 3 === mm.nodeType
```

#### 148. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3236-L3255` → after: `L2867-L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2867-L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2867-L2868) · [Before (L3236-L3255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3236-L3255)

```diff
-     function Xm(mm, Hm) {
-       const Um = new Dm,
-         dm = mm.substring(0, Hm);
-       let xm = mm.substring(Hm);
-       return xm = xm.substring(0, (xm.indexOf("//") + 1 || xm.length + 1) - 1).trim(), Um.testExpression = "#ifdef" === dm ? new Pm(xm) : "#ifndef" === dm ? new Pm(xm, !0) : function(mm) {
-         mm = mm.replace(km, "defined[$1]");
-         const Hm = Bm.infixToPostfix(mm),
-           Um = [];
-         for (const xm of Hm)
-           if ("||" !== xm && "&&" !== xm) Um.push(xm);
-           else if (Um.length >= 2) {
-           let mm = Um[Um.length - 1],
-             Hm = Um[Um.length - 2];
-           Um.length -= 2;
-           const dm = "&&" == xm ? new Fm : new Lm;
-           "string" === typeof mm && (mm = mm.replace(Rm, "defined($1)")), "string" === typeof Hm && (Hm = Hm.replace(Rm, "defined($1)")), dm.leftOperand = "string" === typeof Hm ? cm(Hm) : Hm, dm.rightOperand = "string" === typeof mm ? cm(mm) : mm, Um.push(dm)
- ... (4 more removed lines; see GitHub link above)
+     function Ug(mm) {
+       return !!mm && 11 === mm.nodeType && Gg(mm.host)
```

#### 149. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3258-L3271` → after: `L2871-L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2871-L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2871-L2872) · [Before (L3258-L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3258-L3271)

```diff
-     function tm(mm, Hm, Um, xm) {
-       let Am;
-       for (; jm(mm, Um, xm);) {
-         Am = mm.currentLine;
-         const Dm = Am.substring(0, 5).toLowerCase();
-         if ("#else" === Dm) {
-           const Um = new dm;
-           return Hm.children.push(Um), void jm(mm, Um, xm)
-         }
-         if ("#elif" === Dm) {
-           const mm = Xm(Am, 5);
-           Hm.children.push(mm), Um = mm
-         }
-       }
+     function Ng(mm) {
+       return mm ? FQ(mm).split(/\s+/) : []
```

#### 150. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3274-L3317` → after: `L2875-L2881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2875-L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2875-L2881) · [Before (L3274-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3274-L3317)

```diff
-     function jm(mm, Hm, Um) {
-       for (; mm.canRead;) {
-         mm.lineIndex++;
-         const xm = mm.currentLine;
-         if (xm.indexOf("#") >= 0) {
-           const dm = Mm.exec(xm);
-           if (dm && dm.length) {
-             switch (dm[0]) {
-               case "#ifdef": {
-                 const dm = new Am;
-                 Hm.children.push(dm);
-                 const Dm = Xm(xm, 6);
-                 dm.children.push(Dm), tm(mm, dm, Dm, Um);
-                 break
-               }
-               case "#else":
- ... (28 more removed lines; see GitHub link above)
+     function wg(mm, xm) {
+       const Qm = function(mm) {
+         var xm;
+         const Qm = null == Cx || null === (xm = Cx.location) || void 0 === xm ? void 0 : xm.href;
+         return kQ(Qm) ? void 0 : dg(mm, Qm)
+       }(xm);
+       return !!(Qm && mm && mm.some((mm => Qm.match(mm))))
```

#### 151. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3320-L3323` → after: `L2884-L2896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2884-L2896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2884-L2896) · [Before (L3320-L3323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3320-L3323)

```diff
-     function Zm(mm, Hm, Um, Am) {
-       const Dm = new dm,
-         Bm = new xm;
-       return Bm.lineIndex = -1, Bm.lines = mm.split("\n"), jm(Bm, Dm, Am), Dm.process(Hm, Um, Am)
+     function Ig(mm) {
+       let xm = "";
+       switch (typeof mm.className) {
+         case "string":
+           xm = mm.className;
+           break;
+         case "object":
+           xm = (mm.className && "baseVal" in mm.className ? mm.className.baseVal : null) || mm.getAttribute("class") || "";
+           break;
+         default:
+           xm = ""
+       }
+       return Ng(xm)
```

#### 152. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3326-L3333` → after: `L2899-L2900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2899-L2900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2899-L2900) · [Before (L3326-L3333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3326-L3333)

```diff
-     function Cm(mm, Hm) {
-       const Um = mm.defines,
-         dm = {};
-       for (const xm of Um) {
-         const mm = xm.replace("#define", "").replace(";", "").trim().split(" ");
-         dm[mm[0]] = mm.length > 1 ? mm[1] : ""
-       }
-       return 0 === mm.processor?.shaderLanguage && (dm.GL_ES = "true"), dm.__VERSION__ = mm.version, dm[mm.platformName] = "true", (0, am.f)(dm, Hm?.isNDCHalfZRange, Hm?.useReverseDepthBuffer, Hm?.useExactSrgbConversions), dm
+     function Eg(mm) {
+       return rQ(mm) ? null : FQ(mm).split(/(\s+)/).filter((mm => VY(mm))).join("").replace(/[\r\n]/g, " ").replace(/[ ]+/g, " ").substring(0, 255)
```

#### 153. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3336-L3380` → after: `L2903-L2908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2903-L2908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2903-L2908) · [Before (L3336-L3380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3336-L3380)

```diff
-     function nm(mm, Hm, Um) {
-       let dm;
-       for (pm.length = 0; null !== (dm = lm.exec(mm));) pm.push(dm);
-       let xm = [mm],
-         Am = !1;
-       for (const Bm of pm) {
-         let mm = Bm[1];
-         if (-1 !== mm.indexOf("__decl__") && (mm = mm.replace(Im, ""), Hm.supportsUniformBuffers && (mm = mm.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), mm += "Declaration"), !Hm.includesShadersStore[mm]) {
-           const dm = Hm.shadersRepository + "ShadersInclude/" + mm + ".fx";
-           return void om.loadFile(dm, (dm => {
-             Hm.includesShadersStore[mm] = dm, nm(xm.join(""), Hm, Um)
-           }))
-         } {
-           let Um = Hm.includesShadersStore[mm];
-           if (Bm[2]) {
-             const mm = Bm[3].split(",");
- ... (29 more removed lines; see GitHub link above)
+     function Bg(mm) {
+       let xm = "";
+       return gY(mm) && !YY(mm) && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
+         var Qm;
+         hg(mm) && mm.textContent && (xm += null !== (Qm = Eg(mm.textContent)) && void 0 !== Qm ? Qm : "")
+       })), FQ(xm)
```

#### 154. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3382-L3385` → after: `L2910-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2910-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2910-L2913) · [Before (L3382-L3385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3382-L3385)

```diff
-     const om = {
-       loadFile: (mm, Hm, Um, dm, xm, Am) => {
-         throw (0, bm.j)("FileTools")
-       }
+ 
+     function pg(mm) {
+       var xm;
+       return kQ(mm.target) ? mm.srcElement || null : (null === (xm = mm.target) || void 0 === xm ? void 0 : xm.shadowRoot) ? mm.composedPath()[0] || null : mm.target || null
```

#### 155. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3387-L3423` → after: `L2915-L2922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2915-L2922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2915-L2922) · [Before (L3387-L3423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3387-L3423)

```diff
-   },
-   44204: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => dm
-     });
-     class dm {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           Hm = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = Hm, !mm && (mm = Hm.createTexture(), !mm)) throw new Error("Unable to create webGL texture");
-         this.set(mm)
-       }
-       setUsage() {}
- ... (21 more removed lines; see GitHub link above)
+     const lg = ["a", "button", "form", "input", "select", "textarea", "label"];
+ 
+     function Mg(mm, xm) {
+       const Qm = mm.matches || mm.matchesSelector || mm.msMatchesSelector || mm.mozMatchesSelector || mm.webkitMatchesSelector || mm.oMatchesSelector;
+       try {
+         return !!Qm && Qm.call(mm, xm)
+       } catch (mm) {
+         return !1
```

#### 156. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3439` → after: `L2927-L2930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2927-L2930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2927-L2930) · [Before (L3439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3439)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Hm ? Hm + "\n" : "") + mm
+       if (kQ(xm)) return !0;
+       for (const Qm of mm)
+         if (xm.some((mm => Mg(Qm, mm)))) return !0;
+       return !1
```

#### 157. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3442-L3446` → after: `L2933-L2944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2933-L2944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2933-L2944) · [Before (L3442-L3446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3442-L3446)

```diff
-     function Dm(mm, Hm, Um, Am, Dm, Bm, Pm) {
-       const Lm = Pm || xm.loadFile;
-       if (!Lm) throw (0, dm.j)("FileTools");
-       return Lm(mm, Hm, Um, Am, Dm, Bm)
-     }
+     function Wg(mm) {
+       const xm = mm.parentNode;
+       return !(!xm || !Gg(xm)) && xm
+     }
+     const jg = [".ph-no-autocapture", "[data-ph-no-autocapture]"],
+       qg = ["next", "previous", "prev", ">", "<", "\u2192", "\u2190", "\u203a", "\u2039", "\xbb", "\xab", "\u25b6", "\u25c0", "\u276f", "\u276e"],
+       zg = [...qg, "+", "-", "\u2212", "\u2013"],
+       Lg = zg.length + 10,
+       Cg = ["button", "a", "input", "select", "textarea", "label"],
+       Rg = ["button", "link", "tab", "menuitem", "option"],
+       Hg = (mm, xm) => /[a-z0-9]/i.test(xm) ? eQ(zg, xm) ? new RegExp(`\\b${xm}\\b`).test(mm) : mm.includes(xm) : mm === xm,
+       mY = mm => eQ(Cg, mm.tagName.toLowerCase()) || eQ(Rg, (mm.getAttribute("role") || "").toLowerCase());
```

#### 158. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3448-L3452` → after: `L2946-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2946-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2946-L2957) · [Before (L3448-L3452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3448-L3452)

```diff
-     function Bm(mm, Hm, Um, dm) {
-       if (mm) return Hm ? mm.IS_NDC_HALF_ZRANGE = "" : delete mm.IS_NDC_HALF_ZRANGE, Um ? mm.USE_REVERSE_DEPTHBUFFER = "" : delete mm.USE_REVERSE_DEPTHBUFFER, void(dm ? mm.USE_EXACT_SRGB_CONVERSIONS = "" : delete mm.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let mm = "";
-         return Hm && (mm += "#define IS_NDC_HALF_ZRANGE"), Um && (mm && (mm += "\n"), mm += "#define USE_REVERSE_DEPTHBUFFER"), dm && (mm && (mm += "\n"), mm += "#define USE_EXACT_SRGB_CONVERSIONS"), mm
+     function xY(mm) {
+       let xm = "",
+         Qm = "";
+       const am = mm => {
+         Gg(mm) && gY(mm) && !YY(mm) && (xm += ` ${Bg(mm)}`, Qm = Qm || mm.getAttribute("aria-label") || "", pn(mm.childNodes, am))
+       };
+       am(mm), xm = FQ(xm.replace(/\s+/g, " "));
+       const Xm = (VY(xm) ? xm : "").toLowerCase(),
+         Om = mm.getAttribute("aria-label") || (Xm ? "" : Qm);
+       return {
+         safeText: Xm,
+         ariaLabel: FQ(Om).toLowerCase()
```

#### 159. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3457-L3499` → after: `L2964-L3004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R2964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L2964-L3004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L2964-L3004) · [Before (L3457-L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3457-L3499)

```diff
-       let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         dm = arguments.length > 3 ? arguments[3] : void 0;
-       switch (mm) {
-         case 3: {
-           const mm = new Int8Array(Hm);
-           return dm && mm.set(new Int8Array(dm)), mm
-         }
-         case 0: {
-           const mm = new Uint8Array(Hm);
-           return dm && mm.set(new Uint8Array(dm)), mm
-         }
-         case 4: {
-           const mm = "number" !== typeof Hm ? new Int16Array(Hm) : new Int16Array(Um ? Hm / 2 : Hm);
-           return dm && mm.set(new Int16Array(dm)), mm
-         }
-         case 5:
- ... (27 more removed lines; see GitHub link above)
+       if (!Cx || OY(mm)) return !1;
+       let Qm, am, Xm;
+       var Om, nm;
+       if (GQ(xm) ? (Qm = !!xm && QY, am = void 0, Xm = !1) : (Qm = null !== (Om = null == xm ? void 0 : xm.css_selector_ignorelist) && void 0 !== Om ? Om : QY, am = null == xm ? void 0 : xm.content_ignorelist, Xm = null !== (nm = null == xm ? void 0 : xm.ignore_text_selection) && … [truncated]
+       if (Xm && function(mm) {
+           return !(!mm || !Gg(mm)) && (!!fg(mm, "textarea") || (fg(mm, "input") ? eQ(aY, (mm.getAttribute("type") || "").toLowerCase()) : function(mm) {
+             var xm;
+             if (mm.isContentEditable) return !0;
+             const Qm = null === (xm = mm.getAttribute) || void 0 === xm ? void 0 : xm.call(mm, "contenteditable");
+             return "true" === Qm || "" === Qm
+           }(mm)))
+         }(mm)) return !1;
+       const {
+         targetElementList: gm
+       } = nY(mm, !1);
+       return !(am && function(mm, xm) {
+ ... (25 more added lines; see GitHub link above)
```

#### 160. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3501-L3572` → after: `L3006-L3049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3006-L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3006-L3049) · [Before (L3501-L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3501-L3572)

```diff
-   },
-   44157: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => Nm
-     });
-     var dm = Um(44085),
-       xm = Um(44105),
-       Am = Um(44094),
-       Dm = Um(44114),
-       Bm = Um(44162),
-       Pm = Um(44164);
-     class Lm {
-       constructor() {
-         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, mm && this.reset()
-       }
- ... (56 more removed lines; see GitHub link above)
+     const OY = mm => !mm || fg(mm, "html") || !Gg(mm),
+       nY = (mm, xm) => {
+         if (!Cx || OY(mm)) return {
+           parentIsUsefulElement: !1,
+           targetElementList: []
+         };
+         let Qm = !1;
+         const am = [mm];
+         let Xm = mm;
+         for (; Xm.parentNode && !fg(Xm, "body");) {
+           if (Ug(Xm.parentNode)) {
+             am.push(Xm.parentNode.host), Xm = Xm.parentNode.host;
+             continue
+           }
+           const Om = Wg(Xm);
+           if (!Om) break;
+ ... (28 more added lines; see GitHub link above)
```

#### 161. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3575-L3662` → after: `L3054-L3056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3054-L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3054-L3056) · [Before (L3575-L3662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3575-L3662)

```diff
-     class Fm {
-       get isDirty() {
-         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
-       }
-       get func() {
-         return this._func
-       }
-       set func(mm) {
-         this._func !== mm && (this._func = mm, this._isStencilFuncDirty = !0)
-       }
-       get backFunc() {
-         return this._func
-       }
-       set backFunc(mm) {
-         this._backFunc !== mm && (this._backFunc = mm, this._isStencilFuncDirty = !0)
-       }
- ... (72 more removed lines; see GitHub link above)
+ 
+     function YY(mm) {
+       return !!(fg(mm, "input") && !["button", "checkbox", "submit", "reset"].includes(mm.type) || fg(mm, "select") || fg(mm, "textarea") || "true" === mm.getAttribute("contenteditable"))
```

#### 162. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3664-L3741` → after: `L3058-L3070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3058-L3070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3058-L3070) · [Before (L3664-L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3664-L3741)

```diff
-     class hm {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = hm.ALWAYS, this.opStencilFail = hm.KEEP, this.opDepthFail = hm.KEEP, this.opStencilDepthPass = hm.REPLACE, this.backFunc = hm.ALWAYS, this.backOpStencilFail = hm.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(mm) {
-         this.func = mm
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (62 more removed lines; see GitHub link above)
+     const vY = new RegExp("^(?:(4[0-9]{12}(?:[0-9]{3})?)|(5[1-5][0-9]{14})|(6(?:011|5[0-9]{2})[0-9]{12})|(3[47][0-9]{13})|(3(?:0[0-5]|[68][0-9])[0-9]{11})|((?:2131|1800|35[0-9]{3})[0-9]{11}))$"),
+       cY = /(^|[^0-9A-Za-z_])([0-9][0-9 -]*[0-9])(?=$|[^0-9A-Za-z_])/g,
+       KY = [16, 15, 14, 13],
+       yY = new RegExp("^(\\d{3}-?\\d{2}-?\\d{4})$"),
+       eY = new RegExp("(^|[^0-9])((?!000|666)[0-9]{3}-?(?!00)[0-9]{2}-?(?!0000)[0-9]{4})(?=$|([^0-9]))", "g"),
+       FY = /[0-9A-Za-z_]/;
+ 
+     function bY(mm) {
+       let xm = 0,
+         Qm = !1;
+       for (let am = mm.length - 1; am >= 0; am--) {
+         let Xm = mm.charCodeAt(am) - 48;
+         Qm && (Xm *= 2, Xm > 9 && (Xm -= 9)), xm += Xm, Qm = !Qm
```

#### 163. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3751-L3756` → after: `L3075-L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3075-L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3075-L3104) · [Before (L3751-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3751-L3756)

```diff
-     function Im(mm, Hm) {
-       if (Hm) {
-         const {
-           requestAnimationFrame: Um
-         } = Hm;
-         if ("function" === typeof Um) return Um(mm)
+     function VY(mm) {
+       let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+       if (rQ(mm)) return !1;
+       if (oQ(mm)) {
+         if (mm = FQ(mm), xm ? vY.test((mm || "").replace(/[- ]/g, "")) : function(mm) {
+             let xm;
+             for (cY.lastIndex = 0; xm = cY.exec(mm);) {
+               const mm = xm[2];
+               if (!mm) continue;
+               const Qm = mm.replace(/[- ]/g, "");
+               for (let xm = 0; Qm.length > xm; xm++)
+                 for (const mm of KY) {
+                   const am = xm + mm;
+                   if (Qm.length >= am) {
+                     const mm = Qm.slice(xm, am);
+                     if (vY.test(mm) && bY(mm)) return !0
+ ... (14 more added lines; see GitHub link above)
```

#### 164. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3758-L3764` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3106) · [Before (L3758-L3764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3758-L3764)

```diff
-       if ((0, Rm.k)()) {
-         const {
-           requestAnimationFrame: Um
-         } = Hm || window;
-         if ("function" === typeof Um) return Um(mm)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(mm);
-       return setTimeout(mm, 16)
+       return !0
```

#### 165. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3766-L3874` → after: `L3108-L3122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3108-L3122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3108-L3122) · [Before (L3766-L3874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3766-L3874)

```diff
-     class Nm {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(mm) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (93 more removed lines; see GitHub link above)
+ 
+     function DY(mm) {
+       let xm = Bg(mm);
+       return xm = `${xm} ${uY(mm)}`.trim(), VY(xm) ? xm : ""
+     }
+ 
+     function uY(mm) {
+       let xm = "";
+       return mm && mm.childNodes && mm.childNodes.length && pn(mm.childNodes, (function(mm) {
+         var Qm;
+         if (mm && "span" === (null === (Qm = mm.tagName) || void 0 === Qm ? void 0 : Qm.toLowerCase())) try {
+           const Qm = Bg(mm);
+           xm = `${xm} ${Qm}`.trim(), mm.childNodes && mm.childNodes.length && (xm = `${xm} ${uY(mm)}`.trim())
+         } catch (mm) {
+           In.error("[AutoCapture]", mm)
```

#### 166. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3876` → after: `L3124-L3145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3124-L3145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3124-L3145) · [Before (L3876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3876)

```diff
-         return this._emptyCubeTexture
+       })), xm
+     }
+ 
+     function PY(mm) {
+       return mm.replace(/"|\\"/g, '\\"')
+     }
+ 
+     function tY(mm) {
+       const xm = mm.attr__class;
+       if (xm) return tQ(xm) ? xm : Ng(xm)
+     }
+     const JY = En("[Dead Clicks]"),
+       AY = () => !0,
+       ZY = mm => {
+         var xm;
+         const Qm = !!(null === (xm = mm.instance.persistence) || void 0 === xm ? void 0 : xm.get_property(pm)),
+ ... (6 more added lines; see GitHub link above)
```

#### 167. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3878-L3879` → after: `L3147-L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3147-L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3147-L3166) · [Before (L3878-L3879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3878-L3879)

```diff
-       set framebufferDimensionsObject(mm) {
-         this._framebufferDimensionsObject = mm
+       constructor(mm, xm, Qm) {
+         this.instance = mm, this.isEnabled = xm, this.onCapture = Qm, this.startIfEnabledOrStop()
+       }
+       onRemoteConfig(mm) {
+         if (!mm.ok) return;
+         const xm = mm.config;
+         "captureDeadClicks" in xm && (this.instance.persistence && this.instance.persistence.register({
+           [pm]: xm.captureDeadClicks
+         }), this.startIfEnabledOrStop())
+       }
+       startIfEnabledOrStop() {
+         this.isEnabled(this) ? this._loadScript((() => {
+           this._start()
+         })) : this.stop()
+       }
+       _loadScript(mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 168. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3881-L3882` → after: `L3168-L3175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3168-L3175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3168-L3175) · [Before (L3881-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3881-L3882)

```diff
-       get activeRenderLoops() {
-         return this._activeRenderLoops
+       _start() {
+         var mm;
+         if (mQ) {
+           if (!this._lazyLoadedDeadClicksAutocapture && (null === (mm = YQ.__PosthogExtensions__) || void 0 === mm ? void 0 : mm.initDeadClicksAutocapture)) {
+             const mm = AQ(this.instance.config.capture_dead_clicks) ? PX({}, this.instance.config.capture_dead_clicks) : {};
+             mm.__onCapture = this.onCapture, this.onCapture && (mm.capture_dead_swipes = !1), this._lazyLoadedDeadClicksAutocapture = YQ.__PosthogExtensions__.initDeadClicksAutocapture(this.instance, mm), this._lazyLoadedDeadClicksAutocapture.start(mQ), JY.info("starting...")
+           }
+         } else JY.error("`document` not found. Cannot start.")
```

#### 169. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3884-L3887` → after: `L3177-L3178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3177-L3178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3177-L3178) · [Before (L3884-L3887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3884-L3887)

```diff
-       stopRenderLoop(mm) {
-         if (!mm) return this._activeRenderLoops.length = 0, void this._cancelFrame();
-         const Hm = this._activeRenderLoops.indexOf(mm);
-         Hm >= 0 && (this._activeRenderLoops.splice(Hm, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       stop() {
+         this._lazyLoadedDeadClicksAutocapture && (this._lazyLoadedDeadClicksAutocapture.stop(), this._lazyLoadedDeadClicksAutocapture = void 0, JY.info("stopping..."))
```

#### 170. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3889-L3896` → after: `L3180-L3305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3180-L3305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3180-L3305) · [Before (L3889-L3896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3889-L3896)

```diff
-       _cancelFrame() {
-         if (this.customAnimationFrameRequester) {
-           if (0 !== this._frameHandler) {
-             this._frameHandler = 0;
-             const {
-               cancelAnimationFrame: mm
-             } = this.customAnimationFrameRequester;
-             mm && mm(this.customAnimationFrameRequester.sUm), delete this.customAnimationFrameRequester.sUm
+     };
+     const oY = En("[SegmentIntegration]");
+ 
+     function SY(mm, xm) {
+       let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       const am = mm.config.segment;
+       if (!am) return xm();
+       const {
+         analytics: Xm,
+         filterProperties: Om
+       } = (mm => JQ(mm.register))(nm = am) ? {
+         analytics: nm
+       } : nm;
+       var nm;
+       ! function(mm, xm, Qm, am) {
+         const Xm = xm => {
+ ... (110 more added lines; see GitHub link above)
```

#### 171. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3908-L3929` → after: `L3308-L3320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3308-L3320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3308-L3320) · [Before (L3908-L3929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3908-L3929)

```diff
-       }
-       beginFrame() {
-         this.onBeginFrameObservable.notifyObservers(this)
-       }
-       endFrame() {
-         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
-       }
-       get maxFPS() {
-         return this._maxFPS
-       }
-       set maxFPS(mm) {
-         this._maxFPS = mm, void 0 !== mm && (this._minFrameTime = mm <= 0 ? Number.MAX_VALUE : 1e3 / mm)
-       }
-       _isOverFrameTime(mm) {
-         if (!mm || void 0 === this._maxFPS) return !1;
-         const Hm = mm - this._lastFrameTime;
- ... (6 more removed lines; see GitHub link above)
+       },
+       sY = class {
+         constructor(mm) {
+           this._onSessionIdChange = (mm, xm, Qm) => {
+             Qm && (Qm.noSessionId || Qm.activityTimeout || Qm.sessionPastMaximumLength || Qm.crossTabAdoption) && (In.info("[PageViewManager] Session rotated, clearing pageview state", {
+               sessionId: mm,
+               changeReason: Qm
+             }), this._currentPageview = void 0, this._instance.scrollManager.resetContext())
+           }, this._instance = mm, this._setupSessionRotationHandler()
+         }
+         _setupSessionRotationHandler() {
+           var mm;
+           this._unsubscribeSessionId = null === (mm = this._instance.sessionManager) || void 0 === mm ? void 0 : mm.onSessionId(this._onSessionIdChange)
```

#### 172. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3931-L3937` → after: `L3322-L3324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3322-L3324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3322-L3324) · [Before (L3931-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3931-L3937)

```diff
-       }
-       _renderLoop(mm) {
-         this._processFrame(mm), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
-       }
-       _renderFrame() {
-         for (let mm = 0; mm < this._activeRenderLoops.length; mm++) {
-           (0, this._activeRenderLoops[mm])()
+         destroy() {
+           var mm;
+           null === (mm = this._unsubscribeSessionId) || void 0 === mm || mm.call(this), this._unsubscribeSessionId = void 0
```

#### 173. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L3939-L4048` → after: `L3326-L3348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3326-L3348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3326-L3348) · [Before (L3939-L4048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L3939-L4048)

```diff
-       }
-       _renderViews() {
-         return !1
-       }
-       _queueNewFrame(mm, Hm) {
-         return Im(mm, Hm)
-       }
-       _queueNewFrameForRenderLoop() {
-         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.sUm = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester. … [truncated]
-       }
-       runRenderLoop(mm) {
-         -1 === this._activeRenderLoops.indexOf(mm) && (this._activeRenderLoops.push(mm), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
-       }
-       getDepthBuffer() {
-         return this._depthCullingState.depthTest
-       }
- ... (94 more removed lines; see GitHub link above)
+         doPageView(mm, xm) {
+           var Qm;
+           const am = this._previousPageViewProperties(mm, xm);
+           return this._currentPageview = {
+             pathname: null !== (Qm = null == Cx ? void 0 : Cx.location.pathname) && void 0 !== Qm ? Qm : "",
+             pageViewId: xm,
+             timestamp: mm
+           }, this._instance.scrollManager.resetContext(), am
+         }
+         doPageLeave(mm) {
+           var xm;
+           return this._previousPageViewProperties(mm, null === (xm = this._currentPageview) || void 0 === xm ? void 0 : xm.pageViewId)
+         }
+         doEvent() {
+           var mm;
+           return {
+ ... (7 more added lines; see GitHub link above)
```

#### 174. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4050-L4070` → after: `L3350-L3352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3350-L3352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3350-L3352) · [Before (L4050-L4070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4050-L4070)

```diff
-           if (hm) {
-             const mm = async mm => {
-               try {
-                 await Hm(mm)
-               } catch (Um) {
-                 Zm("Failed to parse texture data", Um)
-               }
-             };
-             hm instanceof ArrayBuffer ? mm(new Uint8Array(hm)) : ArrayBuffer.isView(hm) ? mm(hm) : Pm && Pm("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(mm, (async mm => {
-             try {
-               await Hm(new Uint8Array(mm))
-             } catch (Um) {
-               Zm("Failed to parse texture data", Um)
-             }
-           }), void 0, dm ? dm.offlineProvider : void 0, !0, ((mm, Hm) => {
- ... (5 more removed lines; see GitHub link above)
+           let am = {
+             $pageview_id: xm,
+             $prev_pageview_id: Qm.pageViewId
```

#### 175. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4072-L4076` → after: `L3354-L3382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3354-L3382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3354-L3382) · [Before (L4072-L4076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4072-L4076)

```diff
-           !pm || Km ? hm && ("string" === typeof hm.decoding || hm.close) ? Um(hm) : Nm._FileToolsLoadImage(mm || "", Um, Zm, dm ? dm.offlineProvider : null, lm, Qm.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : "string" === typeof hm || hm instanceof ArrayBuffer || ArrayBuffer.isView(hm) || hm instanceof Blob ? Nm._FileToolsLoadImage(hm, Um, Zm, dm ? dm.offlineProvider : null, lm, Qm.invertY && this._features.needsInvertingBitmap ? {
-             imageOrientation: "flipY"
-           } : void 0, this) : hm && Um(hm)
+           const Xm = this._instance.scrollManager.getContext();
+           if (Xm && !this._instance.config.disable_scroll_properties) {
+             let {
+               maxScrollHeight: mm,
+               lastScrollY: xm,
+               maxScrollY: Qm,
+               maxContentHeight: Om,
+               lastContentY: nm,
+               maxContentY: gm
+             } = Xm;
+             if (!(kQ(mm) || kQ(xm) || kQ(Qm) || kQ(Om) || kQ(nm) || kQ(gm))) {
+               mm = Math.ceil(mm), xm = Math.ceil(xm), Qm = Math.ceil(Qm), Om = Math.ceil(Om), nm = Math.ceil(nm), gm = Math.ceil(gm);
+               const Xm = mm > 1 ? zQ(xm / mm, 0, 1, In) : 1,
+                 Ym = mm > 1 ? zQ(Qm / mm, 0, 1, In) : 1,
+                 cm = Om > 1 ? zQ(nm / Om, 0, 1, In) : 1,
+                 Km = Om > 1 ? zQ(gm / Om, 0, 1, In) : 1;
+ ... (13 more added lines; see GitHub link above)
```

#### 176. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4078-L4277` → after: `L3384-L3629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3384-L3629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3384-L3629) · [Before (L4078-L4277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4078-L4277)

```diff
-         return Qm
-       }
-       _rebuildBuffers() {
-         for (const mm of this._uniformBuffers) mm._rebuildAfterContextLost()
-       }
-       get _shouldUseHighPrecisionShader() {
-         return !(!this._caps.highPrecisionShaderSupported || !this._highPrecisionShadersAllowed)
-       }
-       getHostDocument() {
-         return this._renderingCanvas && this._renderingCanvas.ownerDocument ? this._renderingCanvas.ownerDocument : (0, Rm.f)() ? document : null
-       }
-       getLoadedTexturesCache() {
-         return this._internalTexturesCache
-       }
-       clearInternalTexturesCache() {
-         this._internalTexturesCache.length = 0
- ... (184 more removed lines; see GitHub link above)
+       };
+     const GY = ["flags", "surveys"],
+       fY = {
+         [Zm]: {
+           exposure: "hidden"
+         },
+         [Tm]: {
+           exposure: "hidden"
+         },
+         [rm]: {
+           exposure: "hidden"
+         },
+         [hm]: {
+           exposure: "hidden"
+         },
+         [sm]: {
+ ... (230 more added lines; see GitHub link above)
```

#### 177. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4279-L4281` → after: `L3631-L3654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3631-L3654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3631-L3654) · [Before (L4279-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4279-L4281)

```diff
-       }
-       static GetCompatibleTextureLoader(mm, Hm) {
-         return null
+       },
+       hY = [
+         ["$posthog_sr_group_event_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_url_trigger_", {
+           exposure: "hidden"
+         }],
+         ["$posthog_sr_group_sampling_", {
+           exposure: "hidden"
+         }]
+       ],
+       UY = mm => {
+         const xm = fY[mm];
+         if (xm) return xm;
+         for (const [Qm, am] of hY)
+ ... (8 more added lines; see GitHub link above)
```

#### 178. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4284-L4304` → after: `L3657-L3669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3657-L3669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3657-L3669) · [Before (L4284-L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4284-L4304)

```diff
-     Nm._RenderPassIdCounter = 0, Nm._RescalePostProcessFactory = null, Nm.CollisionsEpsilon = .001, Nm.QueueNewFrame = Im
-   },
-   44070: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       b: () => Km
-     });
-     var dm = Um(44079),
-       xm = Um(44094),
-       Am = Um(44097),
-       Dm = Um(44164);
-     class Bm {
-       constructor() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
-         this._enabled = !0, this._rollingFrameTime = new Pm(mm)
-       }
-       sampleFrame() {
- ... (5 more removed lines; see GitHub link above)
+     const wY = () => {
+         try {
+           return "u" > typeof window && !1 !== window.navigator.onLine
+         } catch (am) {
+           return !1
+         }
+       },
+       IY = (mm, xm) => mm >= xm && wY(),
+       EY = (mm, xm, Qm, am) => {
+         if (0 === mm) {
+           if (wY()) {
+             const mm = xm + 1;
+             return mm === Qm && am(), mm
```

#### 179. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4306` → after: `L3671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3671) · [Before (L4306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4306)

```diff
-           this._lastFrameTimeMs = mm
+           return xm
```

#### 180. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4308-L4384` → after: `L3673-L3675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3673-L3675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3673-L3675) · [Before (L4308-L4384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4308-L4384)

```diff
-       }
-       get averageFrameTime() {
-         return this._rollingFrameTime.average
-       }
-       get averageFrameTimeVariance() {
-         return this._rollingFrameTime.variance
-       }
-       get instantaneousFrameTime() {
-         return this._rollingFrameTime.history(0)
-       }
-       get averageFPS() {
-         return 1e3 / this._rollingFrameTime.average
-       }
-       get instantaneousFPS() {
-         const mm = this._rollingFrameTime.history(0);
-         return 0 === mm ? 0 : 1e3 / mm
- ... (61 more removed lines; see GitHub link above)
+         return 0
+       },
+       BY = (mm, xm) => {
```

#### 181. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4386-L4388` → after: `L3677-L3683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3677-L3683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3677-L3683) · [Before (L4386-L4388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4386-L4388)

```diff
-           Am = Um.getBoundingClientRect().top - Hm.getBoundingClientRect().top, Um.style.verticalAlign = "baseline", xm = Um.getBoundingClientRect().top - Hm.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(dm)
+           let Qm;
+           return JSON.stringify(mm, ((mm, xm) => {
+             var am;
+             return wQ(xm) ? (null !== (am = Qm) && void 0 !== am || (Qm = new WeakMap), Qm.has(xm) || Qm.set(xm, zn(xm)), Qm.get(xm)) : "bigint" == typeof xm ? xm.toString() : xm
+           }), xm)
+         } catch (xm) {
+           return VQ(mm)
```

#### 182. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4390-L4418` → after: `L3685-L3698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3685-L3698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3685-L3698) · [Before (L4390-L4418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4390-L4418)

```diff
-         const Dm = {
-           ascent: xm,
-           height: Am,
-           descent: Am - xm
-         };
-         return Rm(Dm) ? Dm : null
-       }(mm);
-       if (Hm) return Hm;
-       const Um = function(mm) {
-         let Hm = null;
-         try {
-           "undefined" !== typeof OffscreenCanvas ? Hm = new OffscreenCanvas(64, 64) : (0, am.f)() && "function" === typeof document.createElement && (Hm = document.createElement("canvas"), Hm.width = 64, Hm.height = 64);
-           const Um = Hm?.getContext("2d");
-           if (!Um) return null;
-           Um.font = mm;
-           const dm = Um.measureText("Hg"),
- ... (13 more removed lines; see GitHub link above)
+       },
+       pY = mm => {
+         const xm = null == mQ ? void 0 : mQ.createElement("a");
+         return kQ(xm) ? null : (xm.href = mm, xm)
+       },
+       lY = function(mm, xm) {
+         const Qm = ((mm.split("#")[0] || "").split(/\?(.*)/)[1] || "").replace(/^\?+/g, "").split("&");
+         let am;
+         for (let Xm = 0; Qm.length > Xm; Xm++) {
+           const mm = Qm[Xm].split("=");
+           if (mm[0] === xm) {
+             am = mm;
+             break
+           }
```

#### 183. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4420-L4431` → after: `L3700-L3722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3700-L3722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3700-L3722) · [Before (L4420-L4431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4420-L4431)

```diff
-       }(mm);
-       return Um || function(mm) {
-         const Hm = Math.max(1, function(mm) {
-             const Hm = /(?:^|\s)([0-9]+(?:\.[0-9]+)?)px(?:\/|\s|$)/.exec(String(mm || ""));
-             return Hm ? Number(Hm[1]) : 16
-           }(mm)),
-           Um = .8 * Hm,
-           dm = .2 * Hm;
-         return {
-           ascent: Um,
-           height: Um + dm,
-           descent: dm
+         if (!tQ(am) || 2 > am.length) return "";
+         {
+           let mm = am[1];
+           try {
+             mm = decodeURIComponent(mm)
+           } catch (xm) {
+             In.error("Skipping decoding for malformed query param: " + mm)
+           }
+           return mm.replace(/\+/g, " ")
+         }
+       },
+       MY = function(mm, xm, Qm) {
+         if (!mm || !xm || !xm.length) return mm;
+         const am = mm.split("#"),
+           Xm = am[1],
+           Om = (am[0] || "").split("?"),
+ ... (7 more added lines; see GitHub link above)
```

#### 184. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4433` → after: `L3724-L3747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3724-L3747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3724-L3747) · [Before (L4433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4433)

```diff
-       }(mm)
+         let Km = gm;
+         return null != nm && (Km += "?" + cm.join("&")), null != Xm && (Km += "#" + Xm), Km
+       },
+       iY = function(mm, xm) {
+         const Qm = mm.match(new RegExp(xm + "=([^&]*)"));
+         return Qm ? Qm[1] : null
+       },
+       WY = ["gclid", "gclsrc", "dclid", "gbraid", "wbraid", "fbclid", "msclkid", "twclid", "li_fat_id", "igshid", "ttclid", "rdt_cid", "epik", "qclid", "sccid", "oppref", "irclid", "_kx"],
+       jY = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gad_source", "mc_cid", ...WY],
+       qY = "<masked>",
+       zY = ["li_fat_id"];
+ 
+     function LY(mm, xm, Qm) {
+       if (!mQ) return {};
+       const am = xm ? [...WY, ...Qm || []] : [],
+         Xm = CY(MY(mQ.URL, am, qY), mm),
+ ... (8 more added lines; see GitHub link above)
```

#### 185. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4436-L4437` → after: `L3750-L3756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3750-L3756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3750-L3756) · [Before (L4436-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4436-L4437)

```diff
-     function Rm(mm) {
-       return Number.isFinite(mm.ascent) && Number.isFinite(mm.height) && Number.isFinite(mm.descent) && mm.height > 0
+     function CY(mm, xm) {
+       const Qm = jY.concat(xm || []),
+         am = {};
+       return pn(Qm, (function(xm) {
+         const Qm = lY(mm, xm);
+         am[xm] = Qm || null
+       })), am
```

#### 186. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4441-L4445` → after: `L3760-L3768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3760-L3768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3760-L3768) · [Before (L4441-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4441-L4445)

```diff
-       if (mm.requestPointerLock) {
-         const Hm = mm.requestPointerLock();
-         Hm instanceof Promise ? Hm.then((() => {
-           mm.focus()
-         })).catch((() => {})) : mm.focus()
+       const xm = function(mm) {
+           return mm ? 0 === mm.search("https?://(.*)google.([^/?]*)") ? "google" : 0 === mm.search("https?://(.*)bing.com") ? "bing" : 0 === mm.search("https?://(.*)yahoo.com") ? "yahoo" : 0 === mm.search("https?://(.*)duckduckgo.com") ? "duckduckgo" : null : null
+         }(mm),
+         Qm = "yahoo" != xm ? "q" : "p",
+         am = {};
+       if (!TQ(xm)) {
+         am.$search_engine = xm;
+         const mm = mQ ? lY(mQ.referrer, Qm) : "";
+         mm.length && (am.ph_keyword = mm)
```

#### 187. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4453-L4467` → after: `L3774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3774) · [Before (L4453-L4467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4453-L4467)

```diff
-       sm || (sm = !0, bm.e.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, bm.e.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, bm.e.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, bm.e.prototype.getAspectRatio = function(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const Um = mm.viewport;
-         return this.getRenderWidth(Hm) * Um.width / (this.getRenderHeight(Hm) * Um.height)
-       }, bm.e.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, bm.e.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+       return navigator.language || navigator.userLanguage
```

#### 188. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4469-L4490` → after: `L3776-L3794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3776-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3776-L3794) · [Before (L4469-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4469-L4490)

```diff
-     var Mm = Um(44212);
-     class Km extends Am.ThinEngine {
-       static get NpmPackage() {
-         return bm.e.NpmPackage
-       }
-       static get Version() {
-         return bm.e.Version
-       }
-       static get Instances() {
-         return xm.e.Instances
-       }
-       static get LastCreatedEngine() {
-         return xm.e.LastCreatedEngine
-       }
-       static get LastCreatedScene() {
-         return xm.e.LastCreatedScene
- ... (6 more removed lines; see GitHub link above)
+ 
+     function mv() {
+       const mm = HY();
+       return "string" == typeof mm ? mm.split("-")[0] : void 0
+     }
+     const xv = "$direct";
+ 
+     function Qv() {
+       return (null == mQ ? void 0 : mQ.referrer) || xv
+     }
+ 
+     function av(mm, xm) {
+       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const am = mm ? [...WY, ...xm || []] : [],
+         Xm = Qm ? KX(null == xQ ? void 0 : xQ.href) : null == xQ ? void 0 : xQ.href,
+         Om = null == Xm ? void 0 : Xm.substring(0, 1e3);
+ ... (3 more added lines; see GitHub link above)
```

#### 189. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4492-L4493` → after: `L3796-L3813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3796-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3796-L3813) · [Before (L4492-L4493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4492-L4493)

```diff
-       _measureFps() {
-         this._performanceMonitor.sampleFrame(), this._fps = this._performanceMonitor.averageFPS, this._deltaTime = this._performanceMonitor.instantaneousFrameTime || 0
+     }
+ 
+     function Xv(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       var Qm;
+       const {
+         r: am,
+         u: Xm
+       } = mm, Om = xm ? KX(Xm) : Xm, nm = {
+         $referrer: am,
+         $referring_domain: null == am ? void 0 : am == xv ? xv : null === (Qm = pY(am)) || void 0 === Qm ? void 0 : Qm.host
+       };
+       if (Om) {
+         nm.$current_url = Om;
+         const mm = pY(Om);
+         nm.$host = null == mm ? void 0 : mm.host, nm.$pathname = null == mm ? void 0 : mm.pathname;
+ ... (2 more added lines; see GitHub link above)
```

#### 190. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4495-L4496` → after: `L3815-L3817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3815-L3817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3815-L3817) · [Before (L4495-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4495-L4496)

```diff
-       get performanceMonitor() {
-         return this._performanceMonitor
+       if (am) {
+         const mm = RY(am);
+         Mn(nm, mm)
```

#### 191. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4498-L4552` → after: `L3819-L3826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3819-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3819-L3826) · [Before (L4498-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4498-L4552)

```diff
-       constructor(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         pm(), (0, Mm.e)(), super(mm, Hm, Um, dm), this._performanceMonitor = new Bm, this._drawCalls = new Im.e, mm && (this._features.supportRenderPasses = !0)
-       }
-       _initGLContext() {
-         super._initGLContext(), this._rescalePostProcess = null
-       }
-       _sharedInit(mm) {
-         super._sharedInit(mm),
-           function(mm, Hm, Um) {
-             mm._onCanvasFocus = () => {
-               mm.onCanvasFocusObservable.notifyObservers(mm)
-             }, mm._onCanvasBlur = () => {
-               mm.onCanvasBlurObservable.notifyObservers(mm)
-             }, mm._onCanvasContextMenu = Hm => {
-               mm.disableContextMenu && Hm.preventDefault()
- ... (39 more removed lines; see GitHub link above)
+       return nm
+     }
+ 
+     function Ov() {
+       try {
+         return (new Date).getTimezoneOffset()
+       } catch (am) {
+         return
```

#### 192. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4554-L4555` → after: `L3828-L3900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3828-L3900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3828-L3900) · [Before (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4554-L4555)

```diff
-       switchFullscreen(mm) {
-         this.isFullscreen ? this.exitFullscreen() : this.enterFullscreen(mm)
+     }
+     const nv = {
+         flags: Km,
+         surveys: Yx
+       },
+       gv = ["cookie", "localstorage", "localstorage+cookie", "sessionstorage", "memory"],
+       Yv = mm => `${mm}_cookie_identity_change_pending`,
+       vv = mm => {
+         let xm = "",
+           Qm = 0;
+         for (const am of mm) {
+           const mm = encodeURIComponent(JSON.stringify(am).slice(1, -1)).length;
+           if (Qm + mm > 1e3) break;
+           xm += am, Qm += mm
+         }
+         return xm
+ ... (57 more added lines; see GitHub link above)
```

#### 193. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4557-L4561` → after: `L3902-L3903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3902-L3903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3902-L3903) · [Before (L4557-L4561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4557-L4561)

```diff
-       enterFullscreen(mm) {
-         this.isFullscreen || (this._pointerLockRequested = mm, this._renderingCanvas && function(mm) {
-           const Hm = mm.requestFullscreen || mm.webkitRequestFullscreen;
-           Hm && Hm.call(mm)
-         }(this._renderingCanvas))
+       onCrossTabFeatureFlagChange(mm) {
+         return this._crossTabFeatureFlagHandlers.add(mm), () => this._crossTabFeatureFlagHandlers.delete(mm)
```

#### 194. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4563-L4567` → after: `L3905-L3906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3905-L3906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3905-L3906) · [Before (L4563-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4563-L4567)

```diff
-       exitFullscreen() {
-         this.isFullscreen && function() {
-           const mm = document;
-           document.exitFullscreen ? document.exitFullscreen() : mm.webkitCancelFullScreen && mm.webkitCancelFullScreen()
-         }()
+       destroy() {
+         this._onStorage && Cx && (Cx.removeEventListener("storage", this._onStorage), this._onStorage = void 0), this._crossTabFeatureFlagHandlers.clear()
```

#### 195. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4569-L4570` → after: `L3908-L3923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3908-L3923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3908-L3923) · [Before (L4569-L4570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4569-L4570)

```diff
-       setDitheringState(mm) {
-         mm ? this._gl.enable(this._gl.DITHER) : this._gl.disable(this._gl.DITHER)
+       _syncCrossTabFeatureFlagProperties(mm, xm) {
+         let Qm, am, Xm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         if (this._disabled) return !1;
+         try {
+           if (am = eg._get(mm), TQ(am)) {
+             const mm = this._slotWriteState(xm);
+             return mm.storageValue = null, xm !== cv && (mm.persisted = !1), !1
+           }
+           Qm = Vv(am)
+         } catch (mm) {
+           return !1
+         }
+         const Om = xm === cv ? Qm : eg._parse(this._name);
+         if (Om && this._hasCrossTabFeatureFlagIdentityMismatch(Om)) return !1;
+         const nm = this._mergeCrossTabFeatureFlagProperties(Qm, xm, Xm);
+         return xm === cv && this._splitStorage && !bv(this._partitionProps().main, Qm) || this._rememberCrossTabStorageFingerprint(Qm, xm, !0, am), nm
```

#### 196. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4572-L4573` → after: `L3925-L3928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3925-L3928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3925-L3928) · [Before (L4572-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4572-L4573)

```diff
-       setRasterizerState(mm) {
-         mm ? this._gl.disable(this._gl.RASTERIZER_DISCARD) : this._gl.enable(this._gl.RASTERIZER_DISCARD)
+       _hasCrossTabFeatureFlagIdentityMismatch(mm) {
+         const xm = this.props[km],
+           Qm = mm[km];
+         return !kQ(xm) && !kQ(Qm) && xm !== Qm
```

#### 197. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4575-L4577` → after: `L3930-L3937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3930-L3937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3930-L3937) · [Before (L4575-L4577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4575-L4577)

```diff
-       setDirectViewport(mm, Hm, Um, dm) {
-         const xm = this._cachedViewport;
-         return this._cachedViewport = null, this._viewport(mm, Hm, Um, dm), xm
+       _rememberCrossTabStorageFingerprint(mm, xm, Qm, am) {
+         const Xm = this._slotWriteState(xm);
+         Xm.storageValue = am, xm !== cv && (Xm.persisted = Qm);
+         try {
+           Xm.fingerprint = this._entryFingerprint(mm, xm)
+         } catch (mm) {
+           Xm.fingerprint = void 0
+         }
```

#### 198. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4579-L4580` → after: `L3939-L3979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3939-L3979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3939-L3979) · [Before (L4579-L4580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4579-L4580)

```diff
-       scissorClear(mm, Hm, Um, dm, xm) {
-         this.enableScissor(mm, Hm, Um, dm), this.clear(xm, !0, !0, !0), this.disableScissor()
+       _mergeCrossTabFeatureFlagProperties(mm, xm, Qm) {
+         let am = !1;
+         return Kv.forEach((Qm => {
+           var Xm;
+           const Om = null === (Xm = UY(Qm)) || void 0 === Xm ? void 0 : Xm.storageGroup;
+           if (xm === cv && this._splitStorage && Om || xm !== cv && Om !== xm) return;
+           const nm = Qm in mm,
+             gm = this._mergePendingCrossTabFeatureFlagChanges(Qm, nm ? mm[Qm] : void 0),
+             Ym = this._pendingCrossTabFeatureFlagChanges.has(Qm) ? Qm in this.props : nm;
+           Ym === Qm in this.props && bv(gm, this.props[Qm]) || (Ym ? this._setProp(Qm, gm, !1) : this._deleteProp(Qm, !1), am = !0)
+         })), am && Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())), am
+       }
+       _reconcileCrossTabFeatureFlagPropertiesBeforeWrite() {
+         if (!this._splitStorageEligible) return !1;
+         try {
+           this._crossTabFeatureFlagIdentityMismatch = !1;
+ ... (25 more added lines; see GitHub link above)
```

#### 199. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4582-L4584` → after: `L3981-L3984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3981-L3984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3981-L3984) · [Before (L4582-L4584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4582-L4584)

```diff
-       getVertexShaderSource(mm) {
-         const Hm = this._gl.getAttachedShaders(mm);
-         return Hm ? this._gl.getShaderSource(Hm[0]) : null
+       _setCrossTabFeatureFlagChangesPending(mm, xm) {
+         this._pendingCrossTabFeatureFlagChanges.set(mm, xm);
+         const Qm = UY(mm);
+         (null == Qm ? void 0 : Qm.volatile) || (this._slotWriteState((this._splitStorage ? null == Qm ? void 0 : Qm.storageGroup : void 0) || cv).fingerprint = void 0, this._markGroupDirty(mm))
```

#### 200. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4586-L4588` → after: `L3986-L3987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3986-L3987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3986-L3987) · [Before (L4586-L4588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4586-L4588)

```diff
-       getFragmentShaderSource(mm) {
-         const Hm = this._gl.getAttachedShaders(mm);
-         return Hm ? this._gl.getShaderSource(Hm[1]) : null
+       _markAllCrossTabFeatureFlagChangesPending() {
+         Kv.forEach((mm => this._pendingCrossTabFeatureFlagChanges.set(mm, !0)))
```

#### 201. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4590-L4591` → after: `L3989-L4004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L3989-L4004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L3989-L4004) · [Before (L4590-L4591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4590-L4591)

```diff
-       set framebufferDimensionsObject(mm) {
-         this._framebufferDimensionsObject = mm, this._framebufferDimensionsObject && this.onResizeObservable.notifyObservers(this)
+       _markLoadedCrossTabFeatureFlagChangesPending() {
+         if (this._splitStorageEligible) try {
+           const mm = eg._get(this._name),
+             xm = Vv(mm);
+           this._slotWriteState(cv).storageValue = mm, Kv.forEach((mm => {
+             var Qm;
+             const am = this._splitStorage ? null === (Qm = UY(mm)) || void 0 === Qm ? void 0 : Qm.storageGroup : void 0,
+               Xm = am ? eg._get(this._groupEntryName(am)) : null;
+             if (am) {
+               const mm = this._slotWriteState(am);
+               mm.storageValue = Xm, mm.persisted = !TQ(Xm)
+             }
+             const Om = am && !TQ(Xm) ? Vv(Xm) : xm;
+             mm in this.props ? this._markPendingCrossTabFeatureFlagChanges(mm, Om[mm], this.props[mm]) : mm in Om && this._setCrossTabFeatureFlagChangesPending(mm, !0)
+           }))
+         } catch (am) {}
```

#### 202. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4593-L4596` → after: `L4006-L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4006-L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4006-L4019) · [Before (L4593-L4596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4593-L4596)

```diff
-       _rebuildBuffers() {
-         for (const mm of this.scenes) mm.resetCachedMaterial(), mm._rebuildGeometries();
-         for (const mm of this._virtualScenes) mm.resetCachedMaterial(), mm._rebuildGeometries();
-         super._rebuildBuffers()
+       _mergePendingCrossTabFeatureFlagChanges(mm, xm) {
+         const Qm = this._pendingCrossTabFeatureFlagChanges.get(mm);
+         if (!Qm) return xm;
+         if (!0 === Qm) return this.props[mm];
+         if ("$active_feature_flags" === mm) {
+           const am = new Set(tQ(xm) ? xm : []),
+             Xm = new Set(tQ(this.props[mm]) ? this.props[mm] : []);
+           return Qm.forEach((mm => Xm.has(mm) ? am.add(mm) : am.delete(mm))), Array.from(am)
+         }
+         const am = AQ(xm) ? PX({}, xm) : {},
+           Xm = AQ(this.props[mm]) ? this.props[mm] : {};
+         return Qm.forEach((mm => {
+           mm in Xm ? am[mm] = Xm[mm] : delete am[mm]
+         })), am
```

#### 203. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4598-L4599` → after: `L4021-L4074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4021-L4074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4021-L4074) · [Before (L4598-L4599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4598-L4599)

```diff
-       getFontOffset(mm) {
-         return km(mm)
+       _markPendingCrossTabFeatureFlagChanges(mm, xm, Qm) {
+         if (!yv(mm)) return;
+         const am = this._pendingCrossTabFeatureFlagChanges.get(mm);
+         if (!0 === am) return;
+         let Xm = xm;
+         if (this._splitStorageEligible) try {
+           var Om;
+           const xm = this._splitStorage ? null === (Om = UY(mm)) || void 0 === Om ? void 0 : Om.storageGroup : void 0,
+             Qm = xm ? this._groupEntryName(xm) : this._name;
+           Xm = Vv(eg._get(Qm))[mm]
+         } catch (mm) {}
+         const nm = new Set(am || []);
+         if ("$active_feature_flags" === mm) {
+           if (!kQ(xm) && !tQ(xm) || !kQ(Xm) && !tQ(Xm) || !tQ(Qm)) return void this._setCrossTabFeatureFlagChangesPending(mm, !0);
+           const am = new Set(xm || []),
+             Om = new Set(Xm || []),
+ ... (38 more added lines; see GitHub link above)
```

#### 204. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4601-L4602` → after: `L4076-L4077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4076-L4077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4076-L4077) · [Before (L4601-L4602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4601-L4602)

```diff
-       enterPointerlock() {
-         this._renderingCanvas && lm(this._renderingCanvas)
+       syncCookieProperties() {
+         return this._syncCookieProperties(this._config)
```

#### 205. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4604-L4605` → after: `L4079-L4127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4079-L4127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4079-L4127) · [Before (L4604-L4605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4604-L4605)

```diff
-       exitPointerlock() {
-         document.exitPointerLock && document.exitPointerLock()
+       _syncCookieProperties(mm) {
+         let xm, Qm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this._disabled && !Qm || this._cookieSyncSuppressed || !mm.cookieWinsOnConflict || "localstorage+cookie" !== mm.persistence.toLowerCase()) return !1;
+         try {
+           xm = Kg._get(this._name) || void 0
+         } catch (mm) {}
+         if (!xm || xm === this._lastSeenMainCookieValue) return !1;
+         const am = Zg(this._name, xm);
+         let Xm;
+         try {
+           Xm = ug(JSON.parse(xm))
+         } catch (mm) {
+           return !1
+         }
+         if ((Kg._get(this._name) || void 0) !== xm) return !1;
+         this._lastSeenCookiePropertiesFingerprint = am, this._lastSeenMainCookieValue = xm;
+ ... (33 more added lines; see GitHub link above)
```

#### 206. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4607-L4608` → after: `L4129-L4130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4129-L4130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4129-L4130) · [Before (L4607-L4608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4607-L4608)

```diff
-       beginFrame() {
-         this._measureFps(), super.beginFrame()
+       _publishSuppressedCookieSnapshot() {
+         this._cookieSyncSuppressed && (kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), delete this._slotState[cv], this._writeNow(!0))
```

#### 207. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4610-L4660` → after: `L4132-L4204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4132-L4204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4132-L4204) · [Before (L4610-L4660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4610-L4660)

```diff
-       _deletePipelineContext(mm) {
-         const Hm = mm;
-         Hm && Hm.program && Hm.transformFeedback && (this.deleteTransformFeedback(Hm.transformFeedback), Hm.transformFeedback = null), super._deletePipelineContext(mm)
-       }
-       createShaderProgram(mm, Hm, Um, dm, xm) {
-         let Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null;
-         xm = xm || this._gl, this.onBeforeShaderCompilationObservable.notifyObservers(this);
-         const Dm = super.createShaderProgram(mm, Hm, Um, dm, xm, Am);
-         return this.onAfterShaderCompilationObservable.notifyObservers(this), Dm
-       }
-       _createShaderProgram(mm, Hm, Um, dm) {
-         let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         const Am = dm.createProgram();
-         if (mm.program = Am, !Am) throw new Error("Unable to create program");
-         if (dm.attachShader(Am, Hm), dm.attachShader(Am, Um), this.webGLVersion > 1 && xm) {
-           const Hm = this.createTransformFeedback();
- ... (35 more removed lines; see GitHub link above)
+       _endCookieSyncSuppression() {
+         let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         if (this._cookieSyncSuppressed) try {
+           mm ? this._publishSuppressedCookieSnapshot() : kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0)
+         } finally {
+           this._cookieSyncSuppressed = !1
+         }
+       }
+       isDisabled() {
+         return !!this._disabled
+       }
+       _buildStorage(mm) {
+         -1 === gv.indexOf(mm.persistence.toLowerCase()) && (In.critical("Unknown persistence type " + mm.persistence + "; falling back to localStorage+cookie"), mm.persistence = "localStorage+cookie");
+         const xm = function() {
+           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
+             xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+ ... (57 more added lines; see GitHub link above)
```

#### 208. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4662-L4664` → after: `L4206-L4245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4206-L4245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4206-L4245) · [Before (L4662-L4664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4662-L4664)

```diff
-             Bm = this._rescalePostProcess.getEffect();
-           Bm ? Bm.executeWhenCompiled(Dm) : this._rescalePostProcess.onEffectCreatedObservable.addOnce((mm => {
-             mm.executeWhenCompiled(Dm)
+             _remove(mm, xm) {
+               try {
+                 null == Cx || Cx.localStorage.removeItem(mm), Kg._remove(mm, xm), Kg._remove(Vg(mm), xm)
+               } catch (mm) {
+                 eg._error(mm)
+               }
+             }
+           })
+         }(mm.cookie_persisted_properties || [], mm.cookieWinsOnConflict, (() => !!this._disabled));
+         let Qm, am = !1,
+           Xm = !1;
+         const Om = mm.persistence.toLowerCase();
+         return "localstorage" === Om && eg._is_supported() ? (Qm = eg, Xm = !0) : "localstorage+cookie" === Om && xm._is_supported() ? (Qm = xm, Xm = !0, am = !0) : "sessionstorage" === Om && Tg._is_supported() ? Qm = Tg : "memory" === Om ? Qm = og : "cookie" === Om && Kg._is_sup … [truncated]
+       }
+       _groupEntryName(mm) {
+         return `${this._name}__${mm}`
+ ... (24 more added lines; see GitHub link above)
```

#### 209. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4668-L4695` → after: `L4279-L4285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4279-L4285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4279-L4285) · [Before (L4668-L4695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4668-L4695)

```diff
-       wrapWebGLTexture(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 3,
-           xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Dm = new hm.e(mm, this._gl),
-           Bm = new dm.e(this, 15, !0);
-         return Bm._hardwareTexture = Dm, Bm.baseWidth = xm, Bm.baseHeight = Am, Bm.width = xm, Bm.height = Am, Bm.isReady = !0, Bm.useMipMaps = Hm, this.updateTextureSamplingMode(Um, Bm), Bm
-       }
-       updateWrappedWebGLTexture(mm, Hm) {
-         if (15 !== mm.source) throw new Error("updateWrappedWebGLTexture: target InternalTexture was not produced by wrapWebGLTexture.");
-         for (const dm of this._renderTargetWrapperCache)
-           if (dm.textures?.includes(mm)) {
-             if (dm.isMulti) throw new Error("updateWrappedWebGLTexture: wrapped texture is part of a multi render-target; not supported. Dispose and re-wrap.");
-             if (dm._depthStencilTexture) throw new Error("updateWrappedWebGLTexture: wrapped texture's render-target wrapper has a depth/stencil texture; not supported. Dispose and re-wrap.")
-           } mm._hardwareTexture = new hm.e(Hm, this._gl), mm.isReady = !0, mm._cachedCoordinatesMode = null, mm._cachedWrapU = null, mm._cachedWrapV = null, mm._cachedWrapR = null, mm._cachedAnisotropicFilteringLevel = null;
- ... (12 more removed lines; see GitHub link above)
+       _loadGroupEntries() {
+         for (const mm of GY) {
+           const xm = eg._parse(this._groupEntryName(mm));
+           if (xm && !ZQ(xm)) {
+             const Qm = this._slotWriteState(mm);
+             Qm.persisted = !0, this._mainCarriesGroupKey(mm) || (Qm.fingerprint = this._entryFingerprint(xm, mm)), this._groupEntryIsStale(mm, xm) || Mn(this.props, xm)
+           }
```

#### 210. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4698-L4733` → after: `L4288-L4291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4288-L4291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4288-L4291) · [Before (L4698-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4698-L4733)

```diff
-       _uploadImageToTexture(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         const xm = this._gl,
-           Am = this._getWebGLTextureType(mm.type),
-           Dm = this._getInternalFormat(mm.format),
-           Bm = this._getRGBABufferInternalSizedFormat(mm.type, Dm),
-           Pm = mm.isCube ? xm.TEXTURE_CUBE_MAP : xm.TEXTURE_2D;
-         this._bindTextureDirectly(Pm, mm, !0), this._unpackFlipY(mm.invertY);
-         let Lm = xm.TEXTURE_2D;
-         mm.isCube && (Lm = xm.TEXTURE_CUBE_MAP_POSITIVE_X + Um), xm.texImage2D(Lm, dm, Bm, Dm, Am, Hm), this._bindTextureDirectly(Pm, null, !0)
-       }
-       updateTextureComparisonFunction(mm, Hm) {
-         if (1 === this.webGLVersion) return void Fm.c.Error("WebGL 1 does not support texture comparison.");
-         const Um = this._gl;
-         mm.isCube ? (this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, mm, !0), 0 === Hm ? (Um.texParameteri(Um.TEXTURE_CUBE_MAP, Um.TEXTURE_COMPARE_FUNC, 515), Um.texParameteri(Um.TEXTURE_CUBE_MAP, Um.TEXTURE_COMPARE_MODE, Um.NONE)) : (Um.texParameteri(Um.TEXTURE_CUBE_MAP, Um … [truncated]
- ... (20 more removed lines; see GitHub link above)
+       _mainCarriesGroupKey(mm) {
+         return Object.keys(this.props).some((xm => {
+           var Qm;
+           return (null === (Qm = UY(xm)) || void 0 === Qm ? void 0 : Qm.storageGroup) === mm
```

#### 211. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4736-L4750` → after: `L4294-L4299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4294-L4299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4294-L4299) · [Before (L4736-L4750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4736-L4750)

```diff
-       _readPixelsAsync(mm, Hm, Um, dm, xm, Am, Dm) {
-         if (this._webGLVersion < 2) throw new Error("_readPixelsAsync only work on WebGL2+");
-         const Bm = this._gl,
-           Pm = Bm.createBuffer();
-         Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, Pm), Bm.bufferData(Bm.PIXEL_PACK_BUFFER, Dm.byteLength, Bm.STREAM_READ), Bm.readPixels(mm, Hm, Um, dm, xm, Am, 0), Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, null);
-         const Lm = Bm.fenceSync(Bm.SYNC_GPU_COMMANDS_COMPLETE, 0);
-         return Lm ? (Bm.flush(), this._clientWaitAsync(Lm, 0, 10).then((() => (Bm.deleteSync(Lm), Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, Pm), Bm.getBufferSubData(Bm.PIXEL_PACK_BUFFER, 0, Dm), Bm.bindBuffer(Bm.PIXEL_PACK_BUFFER, null), Bm.deleteBuffer(Pm), Dm)))) : null
-       }
-       dispose() {
-         this.hideLoadingUI?.(), this._rescalePostProcess && this._rescalePostProcess.dispose(),
-           function(mm, Hm) {
-             1 === xm.e.Instances.length && bm.e.audioEngine && (bm.e.audioEngine.dispose(), bm.e.audioEngine = null);
-             const Um = mm.getHostWindow();
-             Um && "function" === typeof Um.removeEventListener && (Um.removeEventListener("blur", mm._onBlur), Um.removeEventListener("focus", mm._onFocus)), Hm && (Hm.removeEventListener("focus", mm._onCanvasFocus), Hm.removeEventListener("blur", mm._onCanvasBlur), Hm.removeEven … [truncated]
-           }(this, this._renderingCanvas), super.dispose()
+       _groupEntryIsStale(mm, xm) {
+         const Qm = nv[mm];
+         if (!Qm) return !1;
+         const am = xm[Qm],
+           Xm = this.props[Qm];
+         return dQ(am) && dQ(Xm) && Xm > am
```

#### 212. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4752-L4761` → after: `L4301-L4313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4301-L4313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4301-L4313) · [Before (L4752-L4761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4752-L4761)

```diff
-     }
-     Km.ALPHA_DISABLE = 0, Km.ALPHA_ADD = 1, Km.ALPHA_COMBINE = 2, Km.ALPHA_SUBTRACT = 3, Km.ALPHA_MULTIPLY = 4, Km.ALPHA_MAXIMIZED = 5, Km.ALPHA_ONEONE = 6, Km.ALPHA_PREMULTIPLIED = 7, Km.ALPHA_PREMULTIPLIED_PORTERDUFF = 8, Km.ALPHA_INTERPOLATE = 9, Km.ALPHA_SCREENMODE = 10, Km.D … [truncated]
-     let Qm = !1;
-     Qm || (Qm = !0, Am.ThinEngine.prototype.setAlphaMode = function(mm) {
-       let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       if (this._alphaMode[Um] === mm) {
-         if (!Hm) {
-           const Hm = 0 === mm;
-           this.depthCullingState.depthMask !== Hm && (this.depthCullingState.depthMask = Hm)
+       refreshKey(mm) {
+         var xm;
+         if (this._disabled) return;
+         if (this._metaIdentifierChangePending.has(mm)) return;
+         const Qm = this._splitStorage ? null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup : void 0,
+           am = Qm ? eg._parse(this._groupEntryName(Qm)) : this.Txm._parse(this._name);
+         if (am && mm in am) this._setProp(mm, am[mm], !1);
+         else {
+           if (Qm) {
+             const xm = this.Txm._parse(this._name);
+             if (xm && mm in xm) return void this._setProp(mm, xm[mm], !1)
+           }
+           this._deleteProp(mm, !1)
```

#### 213. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4765-L4800` → after: `L4316-L4321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4316-L4321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4316-L4321) · [Before (L4765-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4765-L4800)

```diff
-       const dm = 0 === mm;
-       this._alphaState.setAlphaBlend(!dm, Um), this._alphaState.setAlphaMode(mm, Um), Hm || (this.depthCullingState.depthMask = dm), this._alphaMode[Um] = mm
-     });
-     let qm = !1;
-     ! function() {
-       if (qm) return;
-       qm = !0;
-       const mm = new WeakMap,
-         Hm = new WeakMap,
-         Um = new WeakMap,
-         dm = new WeakMap;
-       Am.ThinEngine.prototype.getAlphaToCoverage = function() {
-         return mm.get(this) ?? !1
-       }, Am.ThinEngine.prototype.setAlphaToCoverage = function(Um) {
-         (mm.get(this) !== Um || this._gl && Hm.get(this) !== this._gl) && (mm.set(this, Um), this._gl && (Um ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), Hm.set(this, this._gl)))
-       }, Object.defineProperty(Am.ThinEngine.prototype, "currentSampleCount", {
- ... (20 more removed lines; see GitHub link above)
+       save() {
+         if (this._disabled) return;
+         const mm = this._saveDebounceMs();
+         mm > 0 ? kQ(this._pendingSaveTimer) && (this._pendingSaveTimer = setTimeout((() => {
+           this._pendingSaveTimer = void 0, this._writeNow()
+         }), mm)) : this._writeNow()
```

#### 214. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4802-L4813` → after: `L4323-L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4323-L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4323-L4324) · [Before (L4802-L4813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4802-L4813)

```diff
- 
-       function Hm(mm) {
-         return function(Hm, Um, xm, Am, Dm, Bm, Pm, Lm) {
-           let Fm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-             hm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-           const bm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             am = mm ? 10 : 11,
-             km = new dm.e(this, am);
-           km.baseWidth = Um, km.baseHeight = xm, km.baseDepth = Am, km.width = Um, km.height = xm, km.depth = Am, km.format = Dm, km.type = hm, km.generateMipMaps = Bm, km.samplingMode = Lm, mm ? km.is3D = !0 : km.is2DArray = !0, this._doNotHandleContextLost || (km._bufferView =  … [truncated]
-           const Rm = this._getSamplingParameters(Lm, Bm);
-           return this._gl.texParameteri(bm, this._gl.TEXTURE_MAG_FILTER, Rm.mag), this._gl.texParameteri(bm, this._gl.TEXTURE_MIN_FILTER, Rm.min), Bm && this._gl.generateMipmap(bm), this._bindTextureDirectly(bm, null), this._internalTexturesCache.push(km), km
-         }
+       flush() {
+         kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0, this._writeNow())
```

#### 215. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4815-L4892` → after: `L4326-L4358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4326-L4358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4326-L4358) · [Before (L4815-L4892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4815-L4892)

```diff
- 
-       function Um(mm) {
-         return function(Hm, Um, dm, xm) {
-           let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const Bm = mm ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             Pm = this._getWebGLTextureType(Dm),
-             Lm = this._getInternalFormat(dm),
-             Fm = this._getRGBABufferInternalSizedFormat(Dm, dm);
-           this._bindTextureDirectly(Bm, Hm, !0), this._unpackFlipY(void 0 === xm || !!xm), this._doNotHandleContextLost || (Hm._bufferView = Um, Hm.format = dm, Hm.invertY = xm, Hm._compression = Am), Hm.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), Am && … [truncated]
-         }
-       }
-       Xm || (Xm = !0, Am.ThinEngine.prototype.updateRawTexture = function(mm, Hm, Um, dm) {
-         let xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           Dm = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
- ... (62 more removed lines; see GitHub link above)
+       _writeNow() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._disabled || this._cookieSyncSuppressed && !mm) return;
+         mm || (this.syncCookieProperties(), this._config.cookieWinsOnConflict && "localstorage+cookie" === this._config.persistence.toLowerCase() || ev.forEach((mm => this.refreshKey(mm))));
+         const xm = !mm && !this._storageMigrationInProgress;
+         xm || (this._crossTabFeatureFlagIdentityMismatch = !1);
+         const Qm = !!xm && this._reconcileCrossTabFeatureFlagPropertiesBeforeWrite();
+         if (this._crossTabFeatureFlagIdentityMismatch) return void(this._config.debug && In.warn("skipping persistence write because storage belongs to a different distinct ID"));
+         if (this._splitStorage) return this._writeNowSplit(), void(Qm && this._crossTabFeatureFlagHandlers.forEach((mm => mm())));
+         const am = this._writeEntry(this.Txm, this._name, this.props, cv);
+         "written" === am && this._rememberCurrentCookieProperties(this.props), "failed" !== am && (this._pendingCrossTabFeatureFlagChanges.clear(), this._localIdentityChangePending = !1, this._metaIdentifierChangePending.clear()), Qm && this._crossTabFeatureFlagHandlers.forEach(( … [truncated]
+       }
+       _writeNowSplit() {
+         const {
+           main: mm,
+           groups: xm
+ ... (17 more added lines; see GitHub link above)
```

#### 216. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4894-L4917` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4360) · [Before (L4894-L4917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4894-L4917)

```diff
-             if (!dm) return;
-             const Dm = dm instanceof Promise ? await dm : dm,
-               Fm = km.width;
-             if (Pm) {
-               const Hm = this._getWebGLTextureType(Am);
-               let Um = this._getInternalFormat(xm);
-               const dm = this._getRGBABufferInternalSizedFormat(Am);
-               let Bm = !1;
-               Um === am.RGB && (Um = am.RGBA, Bm = !0), this._bindTextureDirectly(am.TEXTURE_CUBE_MAP, km, !0), this._unpackFlipY(!1);
-               const Lm = Pm(Dm);
-               for (let xm = 0; xm < Lm.length; xm++) {
-                 const Dm = Fm >> xm;
-                 for (let Pm = 0; Pm < 6; Pm++) {
-                   let Fm = Lm[xm][Pm];
-                   Bm && (Fm = mm(Fm, Dm, Dm, Am)), am.texImage2D(Pm, xm, dm, Dm, Dm, 0, Um, Hm, Fm)
-                 }
- ... (8 more removed lines; see GitHub link above)
+             (null == xm ? void 0 : xm.storageGroup) !== Xm || "written" !== Qm && xm.volatile || this._pendingCrossTabFeatureFlagChanges.delete(mm)
```

#### 217. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L4919-L5000` → after: `L4362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4362) · [Before (L4919-L5000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L4919-L5000)

```diff
-         }), void 0, Um?.offlineProvider, !0, Rm), km
-       }, Am.ThinEngine.prototype.createRawTexture2DArray = Hm(!1), Am.ThinEngine.prototype.createRawTexture3D = Hm(!0), Am.ThinEngine.prototype.updateRawTexture2DArray = Um(!1), Am.ThinEngine.prototype.updateRawTexture3D = Um(!0))
-     }();
-     var tm = Um(44131);
-     let jm = !1;
-     jm || (jm = !0, Am.ThinEngine.prototype._readTexturePixelsSync = function(mm, Hm, Um) {
-       let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
-         xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
-         Am = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Dm = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
-         Bm = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Pm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
-         Lm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
-       const Fm = this._gl;
-       if (!Fm) throw new Error("Engine does not have gl rendering context.");
-       if (!this._dummyFramebuffer) {
- ... (66 more removed lines; see GitHub link above)
+         }
```

#### 218. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5002-L5006` → after: `L4364-L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4364-L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4364-L4377) · [Before (L5002-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5002-L5006)

```diff
-     });
-     var Cm = Um(44206);
-     class nm {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
+       _partitionProps() {
+         const mm = {},
+           xm = {
+             flags: {},
+             surveys: {}
+           };
+         return pn(this.props, ((Qm, am) => {
+           var Xm;
+           const Om = null === (Xm = UY(am)) || void 0 === Xm ? void 0 : Xm.storageGroup;
+           Om ? xm[Om][am] = Qm : mm[am] = Qm
+         })), {
+           main: mm,
+           groups: xm
+         }
```

#### 219. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5008-L5009` → after: `L4379-L4385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4379-L4385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4379-L4385) · [Before (L5008-L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5008-L5009)

```diff
-       setDepthStencilTexture(mm) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = mm, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, m … [truncated]
+       _entryFingerprint(mm, xm) {
+         if (xm === cv) return JSON.stringify(mm) + "|" + this._expire_days + "|" + this._cross_subdomain + "|" + this._secure;
+         const Qm = {};
+         return pn(mm, ((mm, xm) => {
+           var am;
+           Qm[xm] = (null === (am = UY(xm)) || void 0 === am ? void 0 : am.volatile) ? "__volatile__" : mm
+         })), JSON.stringify(Qm)
```

#### 220. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5011-L5012` → after: `L4387-L4396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4387-L4396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4387-L4396) · [Before (L5011-L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5011-L5012)

```diff
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
+       _writeEntry(mm, xm, Qm, am) {
+         const Xm = this._slotWriteState(am);
+         if (am !== cv && !Xm.iG && !kQ(Xm.fingerprint)) return "skipped";
+         let Om;
+         try {
+           if (Om = this._entryFingerprint(Qm, am), Om === Xm.fingerprint) return Xm.iG = !1, "skipped"
+         } catch (mm) {
+           Om = void 0
+         }
+         return mm._set(xm, Qm, this._expire_days, this._cross_subdomain, this._secure, this._config.debug) ? (Xm.iG = !1, am !== cv && (Xm.persisted = !0), kQ(Om) || (Xm.fingerprint = Om), this._splitStorageEligible && (Xm.storageValue = eg._get(xm)), "written") : (this._config.d … [truncated]
```

#### 221. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5014-L5015` → after: `L4398-L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4398-L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4398-L4404) · [Before (L5014-L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5014-L5015)

```diff
-       get isCube() {
-         return this._isCube
+       remove() {
+         let {
+           keepGroupEntries: mm = !1
+         } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+         if (this._markAllCrossTabFeatureFlagChangesPending(), kQ(this._pendingSaveTimer) || (clearTimeout(this._pendingSaveTimer), this._pendingSaveTimer = void 0), this.Txm._remove(this._name, !1), this.Txm._remove(this._name, !0), !mm && this._ownsSplitStorage)
+           for (const xm of GY) eg._remove(this._groupEntryName(xm));
+         mm ? delete this._slotState[cv] : this._slotState = {}, this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0
```

#### 222. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5017-L5018` → after: `L4406-L4407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4406-L4407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4406-L4407) · [Before (L5017-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5017-L5018)

```diff
-       get isMulti() {
-         return this._isMulti
+       clear() {
+         this.remove(), this.props = {}
```

#### 223. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5020-L5021` → after: `L4409-L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4409-L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4409-L4417) · [Before (L5020-L5021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5020-L5021)

```diff
-       get is2DArray() {
-         return this.layers > 0
+       register_once(mm, xm, Qm) {
+         if (AQ(mm)) {
+           this.syncCookieProperties(), kQ(xm) && (xm = "None"), this._expire_days = kQ(Qm) ? this._default_expiry : Qm;
+           let am = !1;
+           if (pn(mm, ((mm, Qm) => {
+               this.props.hasOwnProperty(Qm) && this.props[Qm] !== xm || (this._setProp(Qm, mm), am = !0)
+             })), am) return this.save(), !0
+         }
+         return !1
```

#### 224. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5023-L5024` → after: `L4419-L4427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4419-L4427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4419-L4427) · [Before (L5023-L5024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5023-L5024)

```diff
-       get is3D() {
-         return this.depth > 0
+       register(mm, xm) {
+         if (AQ(mm)) {
+           this.syncCookieProperties(), this._expire_days = kQ(xm) ? this._default_expiry : xm;
+           let Qm = !1;
+           if (pn(mm, ((xm, am) => {
+               mm.hasOwnProperty(am) && (this.props[am] !== xm || AQ(xm) || tQ(xm)) && (this._setProp(am, xm), Qm = !0)
+             })), Qm) return this.save(), !0
+         }
+         return !1
```

#### 225. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5026-L5027` → after: `L4429-L4485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4429-L4485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4429-L4485) · [Before (L5026-L5027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5026-L5027)

```diff
-       get size() {
-         return this.width
+       unregister(mm) {
+         this.syncCookieProperties();
+         const xm = "string" == typeof mm ? [mm] : mm;
+         let Qm = !1;
+         for (const am of xm) am in this.props && (this._deleteProp(am), Qm = !0);
+         Qm && this.save()
+       }
+       update_campaign_params() {
+         const mm = null == mQ ? void 0 : mQ.URL;
+         if (mm === this._campaign_params_url) return;
+         const xm = LY(this._config.custom_campaign_params, this._config.mask_personal_data_properties, this._config.custom_personal_data_properties),
+           Qm = !ZQ(qn(xm));
+         return Qm && this.register(xm), this._campaign_params_url = mm, Qm ? xm : void 0
+       }
+       update_search_keyword() {
+         this.register(function() {
+ ... (41 more added lines; see GitHub link above)
```

#### 226. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5029-L5030` → after: `L4487-L4490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4487-L4490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4487-L4490) · [Before (L5029-L5030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5029-L5030)

```diff
-       get width() {
-         return this._size.width ?? this._size
+       safe_merge(mm) {
+         return pn(this.props, (function(xm, Qm) {
+           Qm in mm || (mm[Qm] = xm)
+         })), mm
```

#### 227. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5032-L5033` → after: `L4492-L4520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4492-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4492-L4520) · [Before (L5032-L5033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5032-L5033)

```diff
-       get height() {
-         return this._size.height ?? this._size
+       update_config(mm, xm, Qm) {
+         const am = mm.persistence !== xm.persistence,
+           Xm = !((mm, xm) => {
+             if (mm.length !== xm.length) return !1;
+             const Qm = [...mm].sort(),
+               am = [...xm].sort();
+             return Qm.every(((mm, xm) => mm === am[xm]))
+           })(mm.cookie_persisted_properties || [], xm.cookie_persisted_properties || []),
+           Om = am || Xm,
+           nm = mm.cookieWinsOnConflict !== xm.cookieWinsOnConflict,
+           gm = mm.disable_persistence || !!Qm,
+           Ym = !!this._disabled && !gm;
+         gm || this._syncCookieProperties(xm, Ym), this._config = mm, !gm && (am || Xm || nm) && (this._lastSeenCookiePropertiesFingerprint = void 0, this._lastSeenMainCookieValue = void 0, this._syncCookieProperties(PX(PX({}, mm), {}, {
+           cookie_persisted_properties: xm.cookie_persisted_properties
+         }), Ym));
+         const cm = Om || nm ? this._buildStorage(mm) : this.Txm;
+ ... (13 more added lines; see GitHub link above)
```

#### 228. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5035-L5036` → after: `L4522-L4530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4522-L4530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4522-L4530) · [Before (L5035-L5036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5035-L5036)

```diff
-       get layers() {
-         return this._size.layers || 0
+       _truncateExistingPersonInfoForCookie() {
+         const mm = this.props[kx];
+         if (!this._storesIdentityInCookie || !AQ(mm) || "string" != typeof mm.r) return;
+         const xm = vv(mm.r),
+           Qm = "string" == typeof mm.u ? vv(mm.u) : mm.u;
+         xm === mm.r && Qm === mm.u || this._setProp(kx, PX(PX({}, mm), {}, {
+           r: xm,
+           u: Qm
+         }))
```

#### 229. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5038-L5039` → after: `L4532-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4532-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4532-L4533) · [Before (L5038-L5039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5038-L5039)

```diff
-       get depth() {
-         return this._size.depth || 0
+       set_disabled(mm) {
+         this._disabled = mm, this._disabled ? this.remove() : this.save()
```

#### 230. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5041-L5042` → after: `L4535-L4538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4535-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4535-L4538) · [Before (L5041-L5042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5041-L5042)

```diff
-       get texture() {
-         return this._textures?.[0] ?? null
+       set_cross_subdomain(mm) {
+         mm !== this._cross_subdomain && (this._cross_subdomain = mm, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 231. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5044-L5045` → after: `L4540-L4543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4540-L4543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4540-L4543) · [Before (L5044-L5045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5044-L5045)

```diff
-       get textures() {
-         return this._textures
+       set_secure(mm) {
+         mm !== this._secure && (this._secure = mm, this.remove({
+           keepGroupEntries: !0
+         }), this.save())
```

#### 232. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5047-L5048` → after: `L4545-L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4545-L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4545-L4547) · [Before (L5047-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5047-L5048)

```diff
-       get faceIndices() {
-         return this._faceIndices
+       set_event_timer(mm, xm) {
+         const Qm = this.props.__timers || {};
+         Qm[mm] = xm, this._setProp(hm, Qm), this.save()
```

#### 233. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5050-L5051` → after: `L4549-L4552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4549-L4552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4549-L4552) · [Before (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5050-L5051)

```diff
-       get layerIndices() {
-         return this._layerIndices
+       remove_event_timer(mm) {
+         const xm = this.props.__timers || {},
+           Qm = xm[mm];
+         return kQ(Qm) || (delete xm[mm], this._setProp(hm, xm), this.save()), Qm
```

#### 234. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5053-L5058` → after: `L4554-L4555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4554-L4555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4554-L4555) · [Before (L5053-L5058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5053-L5058)

```diff
-       getBaseArrayLayer(mm) {
-         if (!this._textures) return -1;
-         const Hm = this._textures[mm],
-           Um = this._layerIndices?.[mm] ?? 0,
-           dm = this._faceIndices?.[mm] ?? 0;
-         return Hm.isCube ? 6 * Um + dm : Hm.is3D ? 0 : Um
+       get_property(mm) {
+         return this.props[mm]
```

#### 235. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5060-L5061` → after: `L4557-L4558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4557-L4558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4557-L4558) · [Before (L5060-L5061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5060-L5061)

```diff
-       get samples() {
-         return this._samples
+       set_property(mm, xm) {
+         this._setProp(mm, xm), this.save()
```

#### 236. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5063-L5068` → after: `L4560-L4564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4560-L4564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4560-L4564) · [Before (L5063-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5063-L5068)

```diff
-       setSamples(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.samples === mm && !Um) return mm;
-         const dm = this._isMulti ? this._engine.updateMultipleRenderTargetTextureSampleCount(this, mm, Hm) : this._engine.updateRenderTargetTextureSampleCount(this, mm);
-         return this._samples = mm, dm
+       _setProp(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var am;
+         const Xm = this.props[mm];
+         this.props[mm] = xm, Qm && ("distinct_id" !== mm && "$user_state" !== mm || Xm === xm || (this._localIdentityChangePending = !0), Fv(mm) && !bv(Xm, xm) && this._metaIdentifierChangePending.add(mm), this._markPendingCrossTabFeatureFlagChanges(mm, Xm, xm), (null === (am = U … [truncated]
```

#### 237. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5070-L5071` → after: `L4566-L4568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4566-L4568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4566-L4568) · [Before (L5070-L5071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5070-L5071)

```diff
-       resolveMSAATextures() {
-         this.isMulti ? this._engine.resolveMultiFramebuffer(this) : this._engine.resolveFramebuffer(this)
+       _deleteProp(mm) {
+         let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         delete this.props[mm], xm && (yv(mm) && this._setCrossTabFeatureFlagChangesPending(mm, !0), Fv(mm) && this._metaIdentifierChangePending.add(mm), this._markGroupDirty(mm))
```

#### 238. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5073-L5074` → after: `L4570-L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4570-L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4570-L4573) · [Before (L5073-L5074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5073-L5074)

```diff
-       generateMipMaps() {
-         this._engine._currentRenderTarget === this && (this.isMulti ? this._engine.unBindMultiColorAttachmentFramebuffer(this, !0) : this._engine.unBindFramebuffer(this, !0)), this.isMulti ? this._engine.generateMipMapsMultiFramebuffer(this) : this._engine.generateMipMapsFramebuf … [truncated]
+       _markGroupDirty(mm) {
+         var xm;
+         const Qm = null === (xm = UY(mm)) || void 0 === xm ? void 0 : xm.storageGroup;
+         Qm && (this._slotWriteState(Qm).iG = !0)
```

#### 239. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5076-L5077` → after: `L4575-L4576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4575-L4576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4575-L4576) · [Before (L5076-L5077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5076-L5077)

```diff
-       constructor(mm, Hm, Um, dm, xm) {
-         this._textures = null, this._faceIndices = null, this._layerIndices = null, this._samples = 1, this._attachments = null, this._generateStencilBuffer = !1, this._generateDepthBuffer = !1, this._depthStencilTextureWithStencil = !1, this.disableAutomaticMSAAResolve = !1, thi … [truncated]
+       _slotWriteState(mm) {
+         return this._slotState[mm] || (this._slotState[mm] = {})
```

#### 240. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5079-L5080` → after: `L4578-L4606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4578-L4606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4578-L4606) · [Before (L5079-L5080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5079-L5080)

```diff
-       setTextures(mm) {
-         Array.isArray(mm) ? this._textures = mm : this._textures = mm ? [mm] : null
+     };
+     const Pv = {
+         GZipJS: "gzip-js",
+         Base64: "base64"
+       },
+       tv = "events",
+       Jv = "cancelEvents",
+       Av = "popover",
+       Zv = "api",
+       kv = "widget",
+       ov = "survey shown",
+       Sv = "survey dismissed",
+       Tv = "survey sent",
+       rv = "$survey_id",
+       dv = "$survey_iteration",
+       sv = "$survey_last_seen_date",
+ ... (13 more added lines; see GitHub link above)
```

#### 241. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5082-L5085` → after: `L4608-L4626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4608-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4608-L4626) · [Before (L5082-L5085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5082-L5085)

```diff
-       setTexture(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this._textures || (this._textures = []), this._textures[Hm] !== mm && (this._textures[Hm] && Um && this._textures[Hm].dispose(), this._textures[Hm] = mm)
+     }
+     const Uv = "product tour shown",
+       Nv = "$product_tour_last_seen_date",
+       wv = "$product_tour_type",
+       Iv = En("[RateLimiter]");
+     var Ev = class {
+       constructor(mm) {
+         this.serverLimits = {}, this.lastEventRateLimited = !1, this.checkForLimiting = mm => {
+           const xm = mm.text;
+           if (xm && xm.length) try {
+             (JSON.parse(xm).quota_limited || []).forEach((mm => {
+               Iv.info(`${mm||"events"} is quota limited.`), this.serverLimits[mm] = (new Date).getTime() + 6e4
+             }))
+           } catch (mm) {
+             return void Iv.warn(`could not rate limit - continuing. Error: "${null==mm?void 0:mm.message}"`, {
+               text: xm
+ ... (3 more added lines; see GitHub link above)
```

#### 242. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5087-L5088` → after: `L4628-L4630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4628-L4630) · [Before (L5087-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5087-L5088)

```diff
-       setLayerAndFaceIndices(mm, Hm) {
-         this._layerIndices = mm, this._faceIndices = Hm
+       get captureEventsPerSecond() {
+         var mm;
+         return (null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_per_second) || 10
```

#### 243. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5090-L5191` → after: `L4632-L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4632-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4632-L4634) · [Before (L5090-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5090-L5191)

```diff
-       setLayerAndFaceIndex() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = arguments.length > 1 ? arguments[1] : void 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0;
-         this._layerIndices || (this._layerIndices = []), this._faceIndices || (this._faceIndices = []), void 0 !== Hm && Hm >= 0 && (this._layerIndices[mm] = Hm), void 0 !== Um && Um >= 0 && (this._faceIndices[mm] = Um)
-       }
-       createDepthStencilTexture() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Am = arguments.length > 5 ? arguments[5] : void 0;
-         return this._depthStencilTexture?.dispose(), this._depthStencilTextureWithStencil = Um, this._depthStencilTextureLabel = Am, this._depthStencilTexture = this._engine.createDepthStencilTexture(this._size, {
-           bilinearFiltering: Hm,
-           comparisonFunction: mm,
- ... (86 more removed lines; see GitHub link above)
+       get captureEventsBurstLimit() {
+         var mm;
+         return Math.max((null === (mm = this.instance.config.rate_limiting) || void 0 === mm ? void 0 : mm.events_burst_limit) || 10 * this.captureEventsPerSecond, this.captureEventsPerSecond)
```

#### 244. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5193-L5202` → after: `L4636-L4654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4636-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4636-L4654) · [Before (L5193-L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5193-L5202)

```diff
-       _rebuild() {
-         const mm = this._cloneRenderTargetWrapper();
-         if (mm) {
-           if (this._depthStencilTexture) {
-             const Hm = this._depthStencilTexture.samplingMode,
-               Um = this._depthStencilTexture.format,
-               dm = 2 === Hm || 3 === Hm || 11 === Hm;
-             mm.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, dm, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, Um, this._depthStencilTextureLabel)
-           }
-           this.samples > 1 && mm.setSamples(this.samples), mm._swapRenderTargetWrapper(this), mm.dispose()
+       clientRateLimitContext() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         var xm, Qm, am;
+         const {
+           captureEventsBurstLimit: Xm,
+           captureEventsPerSecond: Om
+         } = this, nm = (new Date).getTime(), gm = null !== (xm = null === (Qm = this.instance.persistence) || void 0 === Qm ? void 0 : Qm.get_property("$capture_rate_limit")) && void 0 !== xm ? xm : {
+           tokens: Xm,
+           last: nm
+         };
+         gm.tokens += (nm - gm.last) / 1e3 * Om, gm.last = nm, gm.tokens > Xm && (gm.tokens = Xm);
+         const Ym = 1 > gm.tokens;
+         if (Ym || mm || (gm.tokens = Math.max(0, gm.tokens - 1)), Ym && !mm) {
+           const mm = (dQ(gm.dropped) ? gm.dropped : 0) + 1;
+           gm.dropped = mm, !this.lastEventRateLimited && this._captureWarning(mm) && (gm.dropped = 0)
+         }
+ ... (3 more added lines; see GitHub link above)
```

#### 245. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5205-L5208` → after: `L4657-L4659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4657-L4659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4657-L4659) · [Before (L5205-L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5205-L5208)

```diff
-       releaseTextures() {
-         if (this._textures)
-           for (let mm = 0; mm < this._textures.length; ++mm) this._textures[mm].dispose();
-         this._textures = null
+       _isPropertyAllowed(mm) {
+         const xm = this.instance.config.property_denylist;
+         return !tQ(xm) || !xm.includes(mm)
```

#### 246. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5210-L5211` → after: `L4661-L4663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4661-L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4661-L4663) · [Before (L5210-L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5210-L5211)

```diff
-       dispose() {
-         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
+       _triggeringPage() {
+         var mm;
+         if (this._isPropertyAllowed("$current_url") && this._isPropertyAllowed("$pathname") && (null == xQ ? void 0 : xQ.pathname)) return `${null!==(mm=xQ.origin)&&void 0!==mm?mm:""}${xQ.pathname}`
```

#### 247. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5213-L5224` → after: `L4665-L4675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4665-L4675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4665-L4675) · [Before (L5213-L5224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5213-L5224)

```diff
-     }
-     class om extends nm {
-       setDepthStencilTexture(mm) {
-         let Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(mm, Hm), !mm) return;
-         const Um = this._engine,
-           dm = this._context,
-           xm = mm._hardwareTexture;
-         if (xm && mm._autoMSAAManagement && this._MSAAFramebuffer) {
-           const Hm = Um._currentFramebuffer;
-           Um._bindUnboundFramebuffer(this._MSAAFramebuffer), dm.framebufferRenderbuffer(dm.FRAMEBUFFER, (0, Cm.e)(mm.format) ? dm.DEPTH_STENCIL_ATTACHMENT : dm.DEPTH_ATTACHMENT, dm.RENDERBUFFER, xm.getMSAARenderBuffer()), Um._bindUnboundFramebuffer(Hm)
-         }
+       _captureWarning(mm) {
+         var xm, Qm;
+         const {
+           captureEventsBurstLimit: am,
+           captureEventsPerSecond: Xm
+         } = this, Om = this._triggeringPage(), nm = this._isPropertyAllowed("$session_id") ? null === (xm = (Qm = this.instance).get_session_id) || void 0 === xm ? void 0 : xm.call(Qm) : void 0, gm = [`${mm} event(s) dropped since the last warning`, Om ? `triggered on ${Om}` : vo … [truncated]
+         return !!this.instance.capture("$$client_ingestion_warning", {
+           $$client_ingestion_warning_message: `posthog-js client rate limited: ${gm}. Config is set to ${Xm} events per second and ${am} events burst limit.`
+         }, {
+           skip_client_rate_limiting: !0
+         })
```

#### 248. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5226-L5227` → after: `L4677-L4679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4677-L4679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4677-L4679) · [Before (L5226-L5227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5226-L5227)

```diff
-       constructor(mm, Hm, Um, dm, xm) {
-         super(mm, Hm, Um, dm), this._framebuffer = null, this._depthStencilBuffer = null, this._MSAAFramebuffer = null, this._colorTextureArray = null, this._depthStencilTextureArray = null, this._disposeOnlyFramebuffers = !1, this._currentLOD = 0, this._context = xm
+       isServerRateLimited(mm) {
+         const xm = this.serverLimits[mm || "events"] || !1;
+         return !1 !== xm && (new Date).getTime() < xm
```

#### 249. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5229-L5284` → after: `L4681-L4685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4681-L4685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4681-L4685) · [Before (L5229-L5284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5229-L5284)

```diff
-       _cloneRenderTargetWrapper() {
-         let mm;
-         return this._colorTextureArray && this._depthStencilTextureArray ? (mm = this._engine.createMultiviewRenderTargetTexture(this.width, this.height), mm.texture.isReady = !0) : mm = super._cloneRenderTargetWrapper(), mm
-       }
-       _swapRenderTargetWrapper(mm) {
-         super._swapRenderTargetWrapper(mm), mm._framebuffer = this._framebuffer, mm._depthStencilBuffer = this._depthStencilBuffer, mm._MSAAFramebuffer = this._MSAAFramebuffer, mm._colorTextureArray = this._colorTextureArray, mm._depthStencilTextureArray = this._depthStencilTextu … [truncated]
-       }
-       createDepthStencilTexture() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
-           Am = arguments.length > 5 ? arguments[5] : void 0;
-         if (this._depthStencilBuffer) {
-           const mm = this._engine,
- ... (40 more removed lines; see GitHub link above)
+     };
+     const Bv = En("[RemoteConfig]");
+     var pv = class {
+       constructor(mm) {
+         this._instance = mm
```

#### 250. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5286-L5289` → after: `L4687-L4689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4687-L4689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4687-L4689) · [Before (L5286-L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5286-L5289)

```diff
-       setTexture(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         super.setTexture(mm, Hm, Um), this._bindTextureRenderTarget(mm, Hm)
+       get remoteConfig() {
+         var mm;
+         return null === (mm = YQ._POSTHOG_REMOTE_CONFIG) || void 0 === mm || null === (mm = mm[this._instance.config.token]) || void 0 === mm ? void 0 : mm.config
```

#### 251. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5291-L5297` → after: `L4691-L4693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4691-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4691-L4693) · [Before (L5291-L5297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5291-L5297)

```diff
-       setLayerAndFaceIndices(mm, Hm) {
-         if (super.setLayerAndFaceIndices(mm, Hm), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const Um = this._attachments?.length ?? this.textures.length;
-         for (let dm = 0; dm < Um; dm++) {
-           const mm = this.textures[dm];
-           mm && (mm.is2DArray || mm.is3D ? this._bindTextureRenderTarget(mm, dm, this.layerIndices[dm]) : mm.isCube ? this._bindTextureRenderTarget(mm, dm, this.faceIndices[dm]) : this._bindTextureRenderTarget(mm, dm))
-         }
+       _loadRemoteConfigJs(mm) {
+         var xm, Qm, am;
+         (null === (xm = YQ.__PosthogExtensions__) || void 0 === xm ? void 0 : xm.loadExternalDependency) ? null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, "remote-config", (() = … [truncated]
```

#### 252. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5299-L5305` → after: `L4695-L4700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4695-L4700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4695-L4700) · [Before (L5299-L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5299-L5305)

```diff
-       setLayerAndFaceIndex() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           Hm = arguments.length > 1 ? arguments[1] : void 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0;
-         if (super.setLayerAndFaceIndex(mm, Hm, Um), !this.textures || !this.layerIndices || !this.faceIndices) return;
-         const dm = this.textures[mm];
-         dm.is2DArray || dm.is3D ? this._bindTextureRenderTarget(this.textures[mm], mm, this.layerIndices[mm]) : dm.isCube && this._bindTextureRenderTarget(this.textures[mm], mm, this.faceIndices[mm])
+       _loadRemoteConfigJSON(mm) {
+         this._instance._send_request({
+           method: "GET",
+           url: this._instance.requestRouter.endpointFor("assets", `/array/${this._instance.config.token}/config`),
+           callback: mm
+         })
```

#### 253. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5307-L5310` → after: `L4702-L4714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4702-L4714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4702-L4714) · [Before (L5307-L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5307-L5310)

```diff
-       resolveMSAATextures() {
-         const mm = this._engine,
-           Hm = mm._currentFramebuffer;
-         mm._bindUnboundFramebuffer(this._MSAAFramebuffer), super.resolveMSAATextures(), mm._bindUnboundFramebuffer(Hm)
+       load() {
+         try {
+           if (this.remoteConfig) return Bv.info("Using preloaded remote config", this.remoteConfig), void this._onRemoteConfig(this.remoteConfig);
+           if (this._instance._shouldDisableFlags()) return void Bv.warn("Remote config is disabled. Falling back to local config.");
+           this._loadRemoteConfigJs((mm => {
+             if (!mm) return Bv.info("No config found after loading remote JS config. Falling back to JSON."), void this._loadRemoteConfigJSON((mm => {
+               this._onRemoteConfig(mm.json, mm)
+             }));
+             this._onRemoteConfig(mm)
+           }))
+         } catch (am) {
+           Bv.error("Error loading remote config", am), this._onRemoteConfig()
+         }
```

#### 254. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5312-L5315` → after: `L4716-L4733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4716-L4733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4716-L4733) · [Before (L5312-L5315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5312-L5315)

```diff
-       dispose() {
-         let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._disposeOnlyFramebuffers;
-         const Hm = this._context;
-         mm || (this._colorTextureArray && (this._context.deleteTexture(this._colorTextureArray), this._colorTextureArray = null), this._depthStencilTextureArray && (this._context.deleteTexture(this._depthStencilTextureArray), this._depthStencilTextureArray = null)), this._framebu … [truncated]
+       _onRemoteConfig(mm, xm) {
+         !mm && xm && (0 === xm.statusCode ? xm.error || Bv.warn("Failed to fetch remote config from PostHog.") : Bv.error("Failed to fetch remote config from PostHog."));
+         try {
+           this._instance._onRemoteConfig(mm ? {
+             ok: !0,
+             config: mm
+           } : {
+             ok: !1
+           })
+         } catch (mm) {
+           Bv.error("Error applying remote config", mm)
+         }
+         if (!1 !== (null == mm ? void 0 : mm.hasFeatureFlags) && !this._instance.config.advanced_disable_feature_flags_on_first_load) try {
+           var Qm;
+           null === (Qm = this._instance.featureFlags) || void 0 === Qm || Qm.ensureFlagsLoaded()
+         } catch (mm) {
+ ... (2 more added lines; see GitHub link above)
```

#### 255. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5317-L5492` → after: `L4735-L4747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4735-L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4735-L4747) · [Before (L5317-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5317-L5492)

```diff
-     }
-     let zm = !1;
-     zm || (zm = !0, Am.ThinEngine.prototype._createHardwareRenderTargetWrapper = function(mm, Hm, Um) {
-       const dm = new om(mm, Hm, Um, this, this._gl);
-       return this._renderTargetWrapperCache.push(dm), dm
-     }, Am.ThinEngine.prototype.createRenderTargetTexture = function(mm, Hm) {
-       const Um = this._createHardwareRenderTargetWrapper(!1, !1, mm);
-       let dm, xm, Am = !0,
-         Dm = !1,
-         Bm = !1,
-         Pm = 1;
-       void 0 !== Hm && "object" === typeof Hm && (Am = Hm.generateDepthBuffer ?? !0, Dm = !!Hm.generateStencilBuffer, Bm = !!Hm.noColorAttachment, dm = Hm.colorAttachment, Pm = Hm.samples ?? 1, xm = Hm.label);
-       const Lm = dm || (Bm ? null : this._createInternalTexture(mm, Hm, !0, 5)),
-         Fm = mm.width || mm,
-         hm = mm.height || mm,
-         bm = this._currentFramebuffer,
- ... (160 more removed lines; see GitHub link above)
+     };
+     var lv = Uint8Array,
+       Mv = Uint16Array,
+       iv = Uint32Array,
+       Wv = new lv([0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5, 5, 5, 5, 0, 0, 0, 0]),
+       jv = new lv([0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10, 11, 11, 12, 12, 13, 13, 0, 0]),
+       qv = new lv([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]),
+       zv = function(mm, xm) {
+         for (var Qm = new Mv(31), am = 0; 31 > am; ++am) Qm[am] = xm += 1 << mm[am - 1];
+         var Xm = new iv(Qm[30]);
+         for (am = 1; 30 > am; ++am)
+           for (var Om = Qm[am]; Qm[am + 1] > Om; ++Om) Xm[Om] = Om - Qm[am] << 5 | am;
+         return [Qm, Xm]
```

#### 256. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5494-L5495` → after: `L4749-L4768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4749-L4768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4749-L4768) · [Before (L5494-L5495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5494-L5495)

```diff
-       set: function(mm) {
-         this._loadingScreen = mm
+       Lv = zv(Wv, 2),
+       Cv = Lv[1];
+     Lv[0][28] = 258, Cv[258] = 28;
+     for (var Rv = zv(jv, 0)[1], Hv = new Mv(32768), mc = 0; 32768 > mc; ++mc) {
+       var xc = (43690 & mc) >>> 1 | (21845 & mc) << 1;
+       Hv[mc] = ((65280 & (xc = (61680 & (xc = (52428 & xc) >>> 2 | (13107 & xc) << 2)) >>> 4 | (3855 & xc) << 4)) >>> 8 | (255 & xc) << 8) >>> 1
+     }
+     var Qc = function(mm, xm, Qm) {
+         for (var am = mm.length, Xm = 0, Om = new Mv(xm); am > Xm; ++Xm) ++Om[mm[Xm] - 1];
+         var nm, gm = new Mv(xm);
+         for (Xm = 0; xm > Xm; ++Xm) gm[Xm] = gm[Xm - 1] + Om[Xm - 1] << 1;
+         if (Qm) {
+           nm = new Mv(1 << xm);
+           var Ym = 15 - xm;
+           for (Xm = 0; am > Xm; ++Xm)
+             if (mm[Xm])
+ ... (4 more added lines; see GitHub link above)
```

#### 257. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5497-L5501` → after: `L4770-L4780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4770-L4780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4770-L4780) · [Before (L5497-L5501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5497-L5501)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(bm.e.prototype, "loadingUIText", {
-       set: function(mm) {
-         this.loadingScreen.loadingUIText = mm
+       ac = new lv(288);
+     for (mc = 0; 144 > mc; ++mc) ac[mc] = 8;
+     for (mc = 144; 256 > mc; ++mc) ac[mc] = 9;
+     for (mc = 256; 280 > mc; ++mc) ac[mc] = 7;
+     for (mc = 280; 288 > mc; ++mc) ac[mc] = 8;
+     var Xc = new lv(32);
+     for (mc = 0; 32 > mc; ++mc) Xc[mc] = 5;
+     var Oc = Qc(ac, 9, 0),
+       nc = Qc(Xc, 5, 0),
+       gc = function(mm) {
+         return (mm / 8 | 0) + (7 & mm && 1)
```

#### 258. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5503-L5507` → after: `L4782-L4785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4782-L4785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4782-L4785) · [Before (L5503-L5507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5503-L5507)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), Object.defineProperty(bm.e.prototype, "loadingUIBackgroundColor", {
-       set: function(mm) {
-         this.loadingScreen.loadingUIBackgroundColor = mm
+       Yc = function(mm, xm, Qm) {
+         (null == xm || 0 > xm) && (xm = 0), (null == Qm || Qm > mm.length) && (Qm = mm.length);
+         var am = new(mm instanceof Mv ? Mv : mm instanceof iv ? iv : lv)(Qm - xm);
+         return am.set(mm.subarray(xm, Qm)), am
```

#### 259. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5509-L5663` → after: `L4787-L4851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4787-L4851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4787-L4851) · [Before (L5509-L5663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5509-L5663)

```diff
-       enumerable: !0,
-       configurable: !0
-     })), pm();
-     let ym = !1;
-     ym || (ym = !0, bm.e.prototype.getInputElement = function() {
-       return this._renderingCanvas
-     }, bm.e.prototype.getDepthFunction = function() {
-       return this._depthCullingState.depthFunc
-     }, bm.e.prototype.setDepthFunction = function(mm) {
-       this._depthCullingState.depthFunc = mm
-     }, bm.e.prototype.setDepthFunctionToGreater = function() {
-       this.setDepthFunction(516)
-     }, bm.e.prototype.setDepthFunctionToGreaterOrEqual = function() {
-       this.setDepthFunction(518)
-     }, bm.e.prototype.setDepthFunctionToLess = function() {
-       this.setDepthFunction(513)
- ... (139 more removed lines; see GitHub link above)
+       vc = function(mm, xm, Qm) {
+         var am = xm / 8 | 0;
+         mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8
+       },
+       cc = function(mm, xm, Qm) {
+         var am = xm / 8 | 0;
+         mm[am] |= Qm <<= 7 & xm, mm[am + 1] |= Qm >>> 8, mm[am + 2] |= Qm >>> 16
+       },
+       Kc = function(mm, xm) {
+         for (var Qm = [], am = 0; mm.length > am; ++am) mm[am] && Qm.push({
+           s: am,
+           f: mm[am]
+         });
+         var Xm = Qm.length,
+           Om = Qm.slice();
+         if (!Xm) return [new lv(0), 0];
+ ... (49 more added lines; see GitHub link above)
```

#### 260. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5665-L5725` → after: `L4853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4853) · [Before (L5665-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5665-L5725)

```diff
-         dm.MatrixUse64Bits = mm, dm.MatrixCurrentType = dm.MatrixUse64Bits ? Array : Float32Array, dm.MatrixTrackedMatrices = null
-       }
-     }
-     dm.MatrixUse64Bits = !1, dm.MatrixTrackPrecisionChange = !0, dm.MatrixCurrentType = Float32Array, dm.MatrixTrackedMatrices = []
-   },
-   44116: (mm, Hm, Um) => {
-     Um.d(Hm, {
-       e: () => dm
-     });
-     class dm {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dm.ShadersRepository : dm.ShadersRepositoryWGSL
-       }
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? dm.ShadersStore : dm.ShadersStoreWGSL
-       }
- ... (45 more removed lines; see GitHub link above)
+           bm = xm
```

#### 261. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5727` → after: `L4855-L4920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4855-L4920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4855-L4920) · [Before (L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5727)

```diff
-         xm.forEach(((mm, Hm) => {
+         return [new lv(Fm), bm]
+       },
+       yc = function(mm, xm, Qm) {
+         return -1 == mm.s ? Math.max(yc(mm.l, xm, Qm + 1), yc(mm.r, xm, Qm + 1)) : xm[mm.s] = Qm
+       },
+       ec = function(mm) {
+         for (var xm = mm.length; xm && !mm[--xm];);
+         for (var Qm = new Mv(++xm), am = 0, Xm = mm[0], Om = 1, nm = function(mm) {
+             Qm[am++] = mm
+           }, gm = 1; xm >= gm; ++gm)
+           if (mm[gm] == Xm && gm != xm) ++Om;
+           else {
+             if (!Xm && Om > 2) {
+               for (; Om > 138; Om -= 138) nm(32754);
+               Om > 2 && (nm(Om > 10 ? Om - 11 << 5 | 28690 : Om - 3 << 5 | 12305), Om = 0)
+             } else if (Om > 3) {
+ ... (50 more added lines; see GitHub link above)
```

#### 262. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5749-L5888` → after: `L4923-L4926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4923-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4923-L4926) · [Before (L5749-L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5749-L5888)

```diff
-         return void 0 === Am && (Am = this._matrixValueCache[mm] = new Float32Array(16)), Am.set(xm), this._valueCache[mm] = dm, !0
-       }
-       _cacheFloat2(mm, Hm, Um) {
-         let dm = this._valueCache[mm];
-         if (!dm || 2 !== dm.length) return dm = [Hm, Um], this._valueCache[mm] = dm, !0;
-         let xm = !1;
-         return dm[0] !== Hm && (dm[0] = Hm, xm = !0), dm[1] !== Um && (dm[1] = Um, xm = !0), xm
-       }
-       _cacheFloat3(mm, Hm, Um, dm) {
-         let xm = this._valueCache[mm];
-         if (!xm || 3 !== xm.length) return xm = [Hm, Um, dm], this._valueCache[mm] = xm, !0;
-         let Am = !1;
-         return xm[0] !== Hm && (xm[0] = Hm, Am = !0), xm[1] !== Um && (xm[1] = Um, Am = !0), xm[2] !== dm && (xm[2] = dm, Am = !0), Am
-       }
-       _cacheFloat4(mm, Hm, Um, dm, xm) {
-         let Am = this._valueCache[mm];
- ... (124 more removed lines; see GitHub link above)
+         return mm
+       }()),
+       Pc = function(mm, xm, Qm) {
+         for (; Qm; ++xm) mm[xm] = Qm, Qm >>>= 8
```

#### 263. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5890-L5893` → after: `L4928-L4934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4928-L4934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4928-L4934) · [Before (L5890-L5893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5890-L5893)

```diff
- 
-     function Bm(mm) {
-       let Hm = Am.get(mm);
-       if (!Hm) {
+     const tc = !!aQ || !!QQ,
+       Jc = new WeakMap,
+       Ac = "text/plain";
+     let Zc = 0,
+       kc = !1;
+     const oc = (mm, xm) => {
+         const [Qm, am] = mm.split("#"), [Xm, Om] = Qm.split("?");
```

#### 264. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5895-L5965` → after: `L4936-L5062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R4936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L4936-L5062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L4936-L5062) · [Before (L5895-L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5895-L5965)

```diff
-         Hm = {
-           _webGLVersion: mm.TEXTURE_BINDING_3D ? 2 : 1,
-           _context: mm,
-           parallelShaderCompile: mm.getExtension("KHR_parallel_shader_compile") || void 0,
-           cachedPipelines: {}
-         }, Am.set(mm, Hm)
-       }
-       return Hm
-     }
- 
-     function Pm(mm) {
-       Am.delete(mm)
-     }
- 
-     function Lm(mm, Hm, Um, dm, xm, Am) {
-       const Dm = Bm(dm);
- ... (55 more removed lines; see GitHub link above)
+         const nm = Om.split("&").filter((mm => mm.split("=")[0] !== xm)).join("&");
+         return `${Xm}${nm?`?${nm}`:""}${am?`#${am}`:""}`
+       },
+       Sc = function(mm, xm) {
+         let Qm = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+         var am;
+         const [Xm, Om] = mm.split("?"), nm = PX({}, xm), gm = null !== (am = null == Om ? void 0 : Om.split("&").map((mm => {
+           var xm;
+           const [am, Xm] = mm.split("="), Om = Qm && null !== (xm = nm[am]) && void 0 !== xm ? xm : Xm;
+           return delete nm[am], `${am}=${Om}`
+         }))) && void 0 !== am ? am : [], Ym = function(mm) {
+           let xm, Qm, am = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "&";
+           const Xm = [];
+           return pn(mm, (function(mm, am) {
+             kQ(mm) || kQ(am) || "undefined" === am || (xm = encodeURIComponent((mm => mm instanceof File)(mm) ? mm.name : mm.toString()), Qm = encodeURIComponent(am), Xm[Xm.length] = Qm + "=" + xm)
+           })), Xm.join(am)
+ ... (111 more added lines; see GitHub link above)
```

#### 265. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L5967-L6026` → after: `L5064-L5073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5064-L5073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5064-L5073) · [Before (L5967-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L5967-L6026)

```diff
-       }
-       dm.deleteShader(xm), dm.deleteShader(Am), mm.vertexShader = void 0, mm.fragmentShader = void 0, mm.onCompiled && (mm.onCompiled(), mm.onCompiled = void 0)
-     }
- 
-     function Rm(mm, Hm, Um, dm, xm, Am, Dm, Pm, hm) {
-       let bm = arguments.length > 10 ? arguments[10] : void 0,
-         am = arguments.length > 11 ? arguments[11] : void 0,
-         km = arguments.length > 12 ? arguments[12] : void 0;
-       const Rm = Bm(mm.context);
-       am || (am = Rm.createRawShaderProgramInjection ?? Lm), km || (km = Rm.createShaderProgramInjection ?? Fm);
-       const lm = mm;
-       lm.program = dm ? am(lm, Hm, Um, lm.context, hm) : km(lm, Hm, Um, Pm, lm.context, hm), lm.program.__SPECTOR_rebuildProgram = Dm, bm()
-     }
- 
-     function lm(mm, Hm, Um, dm, Am, Dm) {
-       return Im((0, xm.d)(mm, Um, dm), Hm, Am, Dm)
- ... (44 more removed lines; see GitHub link above)
+         if (Qm === Pv.Base64) {
+           const mm = function(mm) {
+               return mm ? btoa(encodeURIComponent(mm).replace(/%([0-9A-F]{2})/g, ((mm, xm) => String.fromCharCode(parseInt(xm, 16))))) : mm
+             }(BY(xm)),
+             Qm = (mm => "data=" + encodeURIComponent("string" == typeof mm ? mm : BY(mm)))(mm);
+           return {
+             contentType: "application/x-www-form-urlencoded",
+             body: Qm,
+             estimatedSize: new Blob([Qm]).size
+           }
```

#### 266. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6028-L6029` → after: `L5075-L5396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5075-L5396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5075-L5396) · [Before (L6028-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6028-L6029)

```diff
-         return mm
-       }
+         const am = BY(xm);
+         return {
+           contentType: "application/json",
+           body: am,
+           estimatedSize: new Blob([am]).size
+         }
+       },
+       rc = mm => {
+         const xm = () => "sendBeacon" === mm.transport ? {
+           url: Sc(mm.url, {
+             compression: Pv.Base64
+           }),
+           encodedBody: Tc(PX(PX({}, mm), {}, {
+             compression: Pv.Base64,
+             _encodedBody: void 0
+           }))
+ ... (306 more added lines; see GitHub link above)
```

#### 267. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6031-L6034` → after: `L5398-L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5398-L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5398-L5413) · [Before (L6031-L6034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6031-L6034)

```diff
-     const Fm = /(flat\s)?\s*varying\s*.*/;
-     class hm {
-       constructor() {
-         this.shaderLanguage = 0
+     var lc = class {
+       constructor(mm, xm) {
+         this._isPaused = !0, this._queue = [], this._flushTimeoutMs = zQ((null == xm ? void 0 : xm.flush_interval_ms) || 3e3, 250, 5e3, In.createLogger("flush interval"), 3e3), this._sendRequest = mm
+       }
+       enqueue(mm) {
+         this._queue.push(mm), this._flushTimeout || this._setFlushTimeout()
+       }
+       unload() {
+         this._clearFlushTimeout();
+         const mm = this._queue.length > 0 ? this._formatQueue() : {},
+           xm = Object.values(mm);
+         [...xm.filter((mm => 0 === mm.url.indexOf("/e"))), ...xm.filter((mm => 0 !== mm.url.indexOf("/e")))].map((mm => {
+           this._sendRequestSafely(PX(PX({}, mm), {}, {
+             callback: void 0
+           }), "sendBeacon")
+         }))
```

#### 268. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6036-L6037` → after: `L5415-L5416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5415-L5416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5415-L5416) · [Before (L6036-L6037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6036-L6037)

```diff
-       attributeProcessor(mm) {
-         return mm.replace("attribute", "in")
+       enable() {
+         this._isPaused = !1, this._setFlushTimeout()
```

#### 269. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6039-L6040` → after: `L5418-L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5418-L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5418-L5421) · [Before (L6039-L6040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6039-L6040)

```diff
-       varyingCheck(mm, Hm) {
-         return Fm.test(mm)
+       _setFlushTimeout() {
+         this._isPaused || (this._flushTimeout = setTimeout((() => {
+           this._clearFlushTimeout(), this._flush()
+         }), this._flushTimeoutMs))
```

#### 270. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6042-L6043` → after: `L5423-L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5423-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5423-L5427) · [Before (L6042-L6043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6042-L6043)

```diff
-       varyingProcessor(mm, Hm) {
-         return mm.replace("varying", Hm ? "in" : "out")
+       _flush() {
+         if (this._queue.length > 0) {
+           const mm = this._formatQueue();
+           for (const xm in mm) this._sendRequestSafely(mm[xm])
+         }
```

#### 271. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6045-L6054` → after: `L5429-L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5429-L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5429-L5433) · [Before (L6045-L6054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6045-L6054)

```diff
-       postProcessor(mm, Hm, Um) {
-         const dm = -1 !== mm.search(/#extension.+GL_EXT_draw_buffers.+require/);
-         if (mm = (mm = mm.replace(/#extension.+(GL_OVR_multiview2|GL_OES_standard_derivatives|GL_EXT_shader_texture_lod|GL_EXT_frag_depth|GL_EXT_draw_buffers).+(enable|require)/g, "")).replace(/texture2D\s*\(/g, "texture("), Um) {
-           const Um = -1 !== mm.search(/layout *\(location *= *0\) *out/g),
-             xm = -1 !== Hm.indexOf("#define DUAL_SOURCE_BLENDING"),
-             Am = xm ? "layout(location = 0, index = 0) out vec4 glFragColor;\nlayout(location = 0, index = 1) out vec4 glFragColor2;\n" : "layout(location = 0) out vec4 glFragColor;\n";
-           xm && (mm = "#extension GL_EXT_blend_func_extended : require\n" + mm), mm = (mm = (mm = (mm = (mm = (mm = (mm = mm.replace(/texture2DLodEXT\s*\(/g, "textureLod(")).replace(/textureCubeLodEXT\s*\(/g, "textureLod(")).replace(/textureCube\s*\(/g, "texture(")).replace(/gl_F … [truncated]
-         } else {
-           Hm.indexOf("#define VERTEXOUTPUT_INVARIANT") >= 0 && (mm = "invariant gl_Position;\n" + mm);
-           if (-1 !== Hm.indexOf("#define MULTIVIEW")) return "#extension GL_OVR_multiview2 : require\nlayout (num_views = 2) in;\n" + mm
+       _sendRequestSafely(mm, xm) {
+         try {
+           this._sendRequest(mm, xm)
+         } catch (mm) {
+           In.error(mm)
```

#### 272. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6058-L6091` → after: `L5436-L5437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5436-L5437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5436-L5437) · [Before (L6058-L6091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6058-L6091)

```diff
-     }
-     var bm = Um(44182),
-       am = Um(44196),
-       km = Um(44204),
-       Rm = Um(44079),
-       lm = Um(44131),
-       Im = Um(44122),
-       Nm = Um(44206),
-       sm = Um(44168);
-     class pm {}
-     class Mm extends Am.e {
-       get name() {
-         return this._name
-       }
-       set name(mm) {
-         this._name = mm
- ... (18 more removed lines; see GitHub link above)
+       _clearFlushTimeout() {
+         clearTimeout(this._flushTimeout), this._flushTimeout = void 0
```

#### 273. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6093-L6094` → after: `L5439-L5458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5439-L5458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5439-L5458) · [Before (L6093-L6094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6093-L6094)

```diff
-       snapshotRenderingReset() {
-         this.snapshotRendering = !1
+       _formatQueue() {
+         const mm = {},
+           xm = {};
+         pn(this._queue, (Qm => {
+           var am;
+           const Xm = Qm,
+             Om = ((Xm ? Xm.batchKey : null) || Xm.url) + (Xm.batchGroup ? `:${Xm.batchGroup}` : "");
+           kQ(mm[Om]) && (mm[Om] = PX(PX({}, Xm), {}, {
+             data: [],
+             callback: void 0,
+             fireCallbackOnDrop: void 0
+           }), xm[Om] = []), null === (am = mm[Om].data) || void 0 === am || am.push(Xm.data), Xm.callback && xm[Om].push(Xm.callback)
+         }));
+         for (const Qm in xm) {
+           const am = xm[Qm];
+           am.length && (mm[Qm].callback = mm => {
+ ... (4 more added lines; see GitHub link above)
```

#### 274. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6096-L6128` → after: `L5460-L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5460-L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5460-L5493) · [Before (L6096-L6128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6096-L6128)

```diff
-       constructor(mm, Hm, Um, dm) {
-         if (Um = Um || {}, super(Hm ?? Um.antialias, Um, dm), this._name = "WebGL", this.forcePOTTextures = !1, this.validateShaderPrograms = !1, this.disableUniformBuffers = !1, this._webGLVersion = 1, this._integerMRTAttachmentsMask = 0, this._vertexAttribArraysEnabled = [], th … [truncated]
-         let Am;
-         if (mm.getContext) {
-           if (Am = mm, void 0 === Um.preserveDrawingBuffer && (Um.preserveDrawingBuffer = !1), void 0 === Um.xrCompatible && (Um.xrCompatible = !1), navigator && navigator.userAgent) {
-             this._setupMobileChecks();
-             const mm = navigator.userAgent;
-             for (const Hm of Mm.ExceptionList) {
-               const dm = Hm.key,
-                 xm = Hm.targets;
-               if (new RegExp(dm).test(mm)) {
-                 if (Hm.capture && Hm.captureConstraint) {
-                   const Um = Hm.capture,
-                     dm = Hm.captureConstraint,
-                     xm = new RegExp(Um).exec(mm);
-                   if (xm && xm.length > 0) {
- ... (17 more removed lines; see GitHub link above)
+     };
+     const Mc = ["retriesPerformedSoFar"];
+     var ic = class {
+         constructor(mm) {
+           this._instance = mm, this._isPolling = !1, this._pollIntervalMs = 3e3, this._queue = [], this._queue = [], this._areWeOnline = !0, this.resume()
+         }
+         resume() {
+           if (!kQ(Cx) && "onLine" in Cx.navigator) {
+             if (this._areWeOnline = Cx.navigator.onLine, this._onlineListener) return;
+             this._onlineListener = () => {
+               this._areWeOnline = !0, this._flush()
+             }, this._offlineListener = () => {
+               this._areWeOnline = !1
+             }, Rn(Cx, "online", this._onlineListener), Rn(Cx, "offline", this._offlineListener)
+           }
+         }
+ ... (18 more added lines; see GitHub link above)
```

#### 275. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6130-L6147` → after: `L5495-L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5495-L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5495-L5535) · [Before (L6130-L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6130-L6147)

```diff
-           }
-           if (this._doNotHandleContextLost ? this._onContextLost = () => {
-               (0, xm.C)(this._gl)
-             } : (this._onContextLost = mm => {
-               mm.preventDefault(), this._contextWasLost = !0, (0, xm.C)(this._gl), Bm.c.Warn("WebGL context lost."), this.onContextLostObservable.notifyObservers(this)
-             }, this._onContextRestored = () => {
-               this._restoreEngineAfterContextLost((() => this._initGLContext()))
-             }, Am.addEventListener("webglcontextrestored", this._onContextRestored, !1), Um.powerPreference = Um.powerPreference || "high-performance"), Am.addEventListener("webglcontextlost", this._onContextLost, !1), this._badDesktopOS && (Um.xrCompatible = !1), !Um.disableWebG … [truncated]
-             this._gl = Am.getContext("webgl2", Um) || Am.getContext("experimental-webgl2", Um), this._gl && (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2", this._gl.deleteQuery || (this._webGLVersion = 1, this._shaderPlatformName = "WEBGL1"))
-           } catch (Fm) {}
-           if (!this._gl) {
-             if (!Am) throw new Error("The provided canvas is null or undefined.");
-             try {
-               this._gl = Am.getContext("webgl", Um) || Am.getContext("experimental-webgl", Um)
-             } catch (Fm) {
-               throw new Error("WebGL not supported", {
- ... (2 more removed lines; see GitHub link above)
+             null === (Xm = am.callback) || void 0 === Xm || Xm.call(am, mm)
+           }))
+         }
+         _enqueue(mm, xm) {
+           const Qm = mm.retriesPerformedSoFar || 0;
+           mm.retriesPerformedSoFar = Qm + 1;
+           const am = Math.max(function(mm) {
+               const xm = 3e3 * Math.pow(2, mm),
+                 Qm = xm / 2,
+                 am = Math.min(18e5, xm),
+                 Xm = (Math.random() - .5) * (am - Qm);
+               return Math.ceil(am + Xm)
+             }(Qm), null != xm ? xm : 0),
+             Xm = Date.now() + am;
+           this._queue.push({
+             retryAt: Xm,
+ ... (25 more added lines; see GitHub link above)
```

#### 276. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6150-L6172` → after: `L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5545) · [Before (L6150-L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6150-L6172)

```diff
-           if (!this._gl) throw new Error("WebGL not supported")
-         } else {
-           this._gl = mm, Am = this._gl.canvas, this._gl.renderbufferStorageMultisample ? (this._webGLVersion = 2, this._shaderPlatformName = "WEBGL2") : this._shaderPlatformName = "WEBGL1";
-           const Hm = this._gl.getContextAttributes();
-           Hm && (Um.stencil = Hm.stencil)
-         }
-         this._sharedInit(Am), this._gl.pixelStorei(this._gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, this._gl.NONE), void 0 !== Um.useHighPrecisionFloats && (this._highPrecisionShadersAllowed = Um.useHighPrecisionFloats), this.resize(), this._initGLContext(), this._initFeatures();
-         for (let xm = 0; xm < this._caps.maxVertexAttribs; xm++) this._currentBufferPointers[xm] = new pm;
-         this._shaderProcessor = this.webGLVersion > 1 ? new hm : new Lm;
-         const Dm = `Babylon.js v${Mm.Version}`;
-         Bm.c.Log(Dm + ` - ${this.description}`), this._renderingCanvas && this._renderingCanvas.setAttribute && this._renderingCanvas.setAttribute("data-engine", Dm);
-         const Pm = (0, xm.E)(this._gl);
-         Pm.validateShaderPrograms = this.validateShaderPrograms, Pm.parallelShaderCompile = this._caps.parallelShaderCompile
-       }
-       _clearEmptyResources() {
-         this._dummyFramebuffer = null, super._clearEmptyResources()
- ... (7 more removed lines; see GitHub link above)
+           this._queue = []
```

#### 277. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6174-L6249` → after: `L5547-L5558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5547-L5558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5547-L5558) · [Before (L6174-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6174-L6249)

```diff
-         return !0
-       }
-       _initGLContext() {
-         this._caps = {
-           maxTexturesImageUnits: this._gl.getParameter(this._gl.MAX_TEXTURE_IMAGE_UNITS),
-           maxCombinedTexturesImageUnits: this._gl.getParameter(this._gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS),
-           maxVertexTextureImageUnits: this._gl.getParameter(this._gl.MAX_VERTEX_TEXTURE_IMAGE_UNITS),
-           maxTextureSize: this._gl.getParameter(this._gl.MAX_TEXTURE_SIZE),
-           maxSamples: this._webGLVersion > 1 ? this._gl.getParameter(this._gl.MAX_SAMPLES) : 1,
-           maxCubemapTextureSize: this._gl.getParameter(this._gl.MAX_CUBE_MAP_TEXTURE_SIZE),
-           maxRenderTextureSize: this._gl.getParameter(this._gl.MAX_RENDERBUFFER_SIZE),
-           maxVertexAttribs: this._gl.getParameter(this._gl.MAX_VERTEX_ATTRIBS),
-           maxVaryingVectors: this._gl.getParameter(this._gl.MAX_VARYING_VECTORS),
-           maxFragmentUniformVectors: this._gl.getParameter(this._gl.MAX_FRAGMENT_UNIFORM_VECTORS),
-           maxVertexUniformVectors: this._gl.getParameter(this._gl.MAX_VERTEX_UNIFORM_VECTORS),
-           shaderFloatPrecision: 0,
- ... (60 more removed lines; see GitHub link above)
+       },
+       Wc = class {
+         constructor(mm) {
+           this._instance = mm, this._updateScrollData = () => {
+             var mm, xm, Qm, am;
+             this._context || (this._context = {});
+             const Xm = this.scrollElement(),
+               Om = this.scrollY(),
+               nm = Xm ? Math.max(0, Xm.scrollHeight - Xm.clientHeight) : 0,
+               gm = Om + ((null == Xm ? void 0 : Xm.clientHeight) || 0),
+               Ym = (null == Xm ? void 0 : Xm.scrollHeight) || 0;
+             this._context.lastScrollY = Math.ceil(Om), this._context.maxScrollY = Math.max(Om, null !== (mm = this._context.maxScrollY) && void 0 !== mm ? mm : 0), this._context.maxScrollHeight = Math.max(nm, null !== (xm = this._context.maxScrollHeight) && void 0 !== xm ? xm : 0 … [truncated]
```

#### 278. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6252-L6255` → after: `L5561-L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5561-L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5561-L5562) · [Before (L6252-L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6252-L6255)

```diff
-         if (this._webGLVersion > 1) this._caps.depthTextureExtension = !0;
-         else {
-           const mm = this._gl.getExtension("WEBGL_depth_texture");
-           null != mm && (this._caps.depthTextureExtension = !0, this._gl.UNSIGNED_INT_24_8 = mm.UNSIGNED_INT_24_8_WEBGL)
+         get _scrollRoot() {
+           return this._instance.config.scroll_root_selector
```

#### 279. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6257-L6261` → after: `L5564-L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5564-L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5564-L5565) · [Before (L6257-L6261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6257-L6261)

```diff
-         if (this.disableVertexArrayObjects) this._caps.vertexArrayObject = !1;
-         else if (this._webGLVersion > 1) this._caps.vertexArrayObject = !0;
-         else {
-           const mm = this._gl.getExtension("OES_vertex_array_object");
-           null != mm && (this._caps.vertexArrayObject = !0, this._gl.createVertexArray = mm.createVertexArrayOES.bind(mm), this._gl.bindVertexArray = mm.bindVertexArrayOES.bind(mm), this._gl.deleteVertexArray = mm.deleteVertexArrayOES.bind(mm))
+         getContext() {
+           return this._context
```

#### 280. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6263-L6266` → after: `L5567-L5588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5567-L5588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5567-L5588) · [Before (L6263-L6266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6263-L6266)

```diff
-         if (this._webGLVersion > 1) this._caps.instancedArrays = !0;
-         else {
-           const mm = this._gl.getExtension("ANGLE_instanced_arrays");
-           null != mm ? (this._caps.instancedArrays = !0, this._gl.drawArraysInstanced = mm.drawArraysInstancedANGLE.bind(mm), this._gl.drawElementsInstanced = mm.drawElementsInstancedANGLE.bind(mm), this._gl.vertexAttribDivisor = mm.vertexAttribDivisorANGLE.bind(mm)) : this._caps … [truncated]
+         resetContext() {
+           const mm = this._context;
+           return this._context = void 0, setTimeout(this._updateScrollData, 0), mm
+         }
+         startMeasuringScrollPosition() {
+           Rn(Cx, "scroll", this._updateScrollData, {
+             capture: !0
+           }), Rn(Cx, "scrollend", this._updateScrollData, {
+             capture: !0
+           }), Rn(Cx, "resize", this._updateScrollData)
+         }
+         scrollElement() {
+           var mm;
+           if (!this._scrollRoot) return null == Cx || null === (mm = Cx.document) || void 0 === mm ? void 0 : mm.documentElement;
+           {
+             const mm = tQ(this._scrollRoot) ? this._scrollRoot : [this._scrollRoot];
+ ... (6 more added lines; see GitHub link above)
```

#### 281. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6268-L6274` → after: `L5590-L5595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5590-L5595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5590-L5595) · [Before (L6268-L6274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6268-L6274)

```diff
-         if (this._gl.getShaderPrecisionFormat) {
-           const mm = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.HIGH_FLOAT),
-             Hm = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.HIGH_FLOAT);
-           if (mm && Hm && (this._caps.highPrecisionShaderSupported = 0 !== mm.precision && 0 !== Hm.precision, this._caps.shaderFloatPrecision = Math.min(mm.precision, Hm.precision)), !this._shouldUseHighPrecisionShader) {
-             const mm = this._gl.getShaderPrecisionFormat(this._gl.VERTEX_SHADER, this._gl.MEDIUM_FLOAT),
-               Hm = this._gl.getShaderPrecisionFormat(this._gl.FRAGMENT_SHADER, this._gl.MEDIUM_FLOAT);
-             mm && Hm && (this._caps.shaderFloatPrecision = Math.min(mm.precision, Hm.precision))
+         _scrollPosition(mm) {
+           var xm, Qm;
+           const am = "y" === mm ? "scrollTop" : "scrollLeft";
+           if (this._scrollRoot) {
+             const mm = this.scrollElement();
+             return mm && mm[am] || 0
```

#### 282. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6276` → after: `L5597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5597) · [Before (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6276)

```diff
-           this._caps.shaderFloatPrecision < 10 && (this._caps.shaderFloatPrecision = 10)
+           return Cx ? "y" === mm ? Cx.scrollY || Cx.pageYOffset || (null === (xm = Cx.document) || void 0 === xm || null === (xm = xm.documentElement) || void 0 === xm ? void 0 : xm.scrollTop) || 0 : Cx.scrollX || Cx.pageXOffset || (null === (Qm = Cx.document) || void 0 === Qm || … [truncated]
```

#### 283. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6278-L6294` → after: `L5599-L5617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5599-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5599-L5617) · [Before (L6278-L6294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6278-L6294)

```diff
-         if (this._webGLVersion > 1) this._caps.blendMinMax = !0;
-         else {
-           const mm = this._gl.getExtension("EXT_blend_minmax");
-           null != mm && (this._caps.blendMinMax = !0, this._gl.MAX = mm.MAX_EXT, this._gl.MIN = mm.MIN_EXT)
-         }
-         if (!this._caps.supportSRGBBuffers) {
-           if (this._webGLVersion > 1) this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-             SRGB: WebGL2RenderingContext.SRGB,
-             SRGB8: WebGL2RenderingContext.SRGB8,
-             SRGB8_ALPHA8: WebGL2RenderingContext.SRGB8_ALPHA8
-           };
-           else {
-             const mm = this._gl.getExtension("EXT_sRGB");
-             null != mm && (this._caps.supportSRGBBuffers = !0, this._glSRGBExtensionValues = {
-               SRGB: mm.SRGB_EXT,
-               SRGB8: mm.SRGB_ALPHA_EXT,
- ... (1 more removed lines; see GitHub link above)
+         scrollY() {
+           return this._scrollPosition("y")
+         }
+         scrollX() {
+           return this._scrollPosition("x")
+         }
+       };
+     const jc = mm => av(null == mm ? void 0 : mm.config.mask_personal_data_properties, null == mm ? void 0 : mm.config.custom_personal_data_properties, null == mm ? void 0 : mm.config.disable_capture_url_hashes);
+     var qc = class {
+         constructor(mm, xm, Qm, am) {
+           this._onSessionIdCallback = mm => {
+             const xm = this._getStored();
+             if (xm && xm.sessionId === mm) return;
+             const Qm = {
+               sessionId: mm,
+               props: this._sessionSourceParamGenerator(this._instance)
+ ... (3 more added lines; see GitHub link above)
```

#### 284. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6296-L6355` → after: `L5619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5619) · [Before (L6296-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6296-L6355)

```diff
-           }
-           if (this._creationOptions) {
-             const mm = this._creationOptions.forceSRGBBufferSupportState;
-             void 0 !== mm && (this._caps.supportSRGBBuffers = this._caps.supportSRGBBuffers && mm)
-           }
-         }
-         this._depthCullingState.depthTest = !0, this._depthCullingState.depthFunc = this._gl.LEQUAL, this._depthCullingState.depthMask = !0, this._maxSimultaneousTextures = this._caps.maxCombinedTexturesImageUnits;
-         for (let Um = 0; Um < this._maxSimultaneousTextures; Um++) this._nextFreeTextureSlots.push(Um);
-         "Mali-G72" === this._glRenderer && (this._caps.disableMorphTargetTexture = !0)
-       }
-       _initFeatures() {
-         this._features = {
-           forceBitmapOverHTMLImageElement: "undefined" === typeof HTMLImageElement,
-           supportRenderAndCopyToLodForFloatTextures: 1 !== this._webGLVersion,
-           supportDepthStencilTexture: 1 !== this._webGLVersion,
-           supportShadowSamplers: 1 !== this._webGLVersion,
- ... (44 more removed lines; see GitHub link above)
+           }, this._instance = mm, this._sessionIdManager = xm, this._persistence = Qm, this._sessionSourceParamGenerator = am || jc, this._sessionIdManager.onSessionId(this._onSessionIdCallback)
```

#### 285. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6357-L6381` → after: `L5621-L5647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5621-L5647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5621-L5647) · [Before (L6357-L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6357-L6381)

```diff
-       }
-       extractDriverInfo() {
-         const mm = this.getGlInfo();
-         return mm && mm.renderer ? mm.renderer : ""
-       }
-       getRenderWidth() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.width : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferWidth : this._gl.drawingBufferWidth
-       }
-       getRenderHeight() {
-         return !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this._currentRenderTarget ? this._currentRenderTarget.height : this._framebufferDimensionsObject ? this._framebufferDimensionsObject.framebufferHeight : this._gl.drawingBufferHeight
-       }
-       clear(mm, Hm, Um) {
-         let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-           xm = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
-         const Am = this.stencilStateComposer.useStencilGlobalOnly;
-         this.stencilStateComposer.useStencilGlobalOnly = !0, this.applyStates(), this.stencilStateComposer.useStencilGlobalOnly = Am;
- ... (9 more removed lines; see GitHub link above)
+         _getStored() {
+           return this._persistence.props[tx]
+         }
+         getSetOnceProps() {
+           var mm;
+           const xm = null === (mm = this._getStored()) || void 0 === mm ? void 0 : mm.props;
+           return xm ? "r" in xm ? Xv(xm, this._instance.config.disable_capture_url_hashes) : {
+             $referring_domain: xm.referringDomain,
+             $pathname: xm.initialPathName,
+             utm_source: xm.utm_source,
+             utm_campaign: xm.utm_campaign,
+             utm_medium: xm.utm_medium,
+             utm_content: xm.utm_content,
+             utm_term: xm.utm_term
+           } : {}
+         }
+ ... (11 more added lines; see GitHub link above)
```

#### 286. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6385-L6391` → after: `L5650-L5652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5650-L5652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5650-L5652) · [Before (L6385-L6391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6385-L6391)

```diff
-         Um && (this.useReverseDepthBuffer ? (this._depthCullingState.depthFunc = this._gl.GEQUAL, this._gl.clearDepth(0)) : this._gl.clearDepth(1), Dm |= this._gl.DEPTH_BUFFER_BIT), dm && (this._gl.clearStencil(xm), Dm |= this._gl.STENCIL_BUFFER_BIT), this._gl.clear(Dm)
-       }
-       _clearColorAttachment(mm, Hm, Um, dm) {
-         if ((0, Nm.k)(Um)) {
-           const Um = (0, Nm.o)(dm),
-             xm = Um ? Mm._TempClearColorUint32 : Mm._TempClearColorInt32;
-           return xm[0] = Hm.r, xm[1] = Hm.g, xm[2] = Hm.b, xm[3] = Hm.a, void(Um ? this._gl.clearBufferuiv(this._gl.COLOR, mm, xm) : this._gl.clearBufferiv(this._gl.COLOR, mm, xm))
+         emit(mm, xm) {
+           for (const Qm of this._events[mm] || []) Qm(xm);
+           for (const Qm of this._events["*"] || []) Qm(mm, xm)
```

#### 287. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6393-L6446` → after: `L5654-L5662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5654-L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5654-L5662) · [Before (L6393-L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6393-L6446)

```diff
-         Mm._TempClearColorFloat32[0] = Hm.r, Mm._TempClearColorFloat32[1] = Hm.g, Mm._TempClearColorFloat32[2] = Hm.b, Mm._TempClearColorFloat32[3] = Hm.a, this._gl.clearBufferfv(this._gl.COLOR, mm, Mm._TempClearColorFloat32)
-       }
-       _viewport(mm, Hm, Um, dm) {
-         mm === this._viewportCached.x && Hm === this._viewportCached.y && Um === this._viewportCached.z && dm === this._viewportCached.w || (this._viewportCached.x = mm, this._viewportCached.y = Hm, this._viewportCached.z = Um, this._viewportCached.w = dm, this._gl.viewport(mm, H … [truncated]
-       }
-       endFrame() {
-         super.endFrame(), this._badOS && this.flushFramebuffer()
-       }
-       get performanceMonitor() {
-         throw new Error("Not Supported by ThinEngine")
-       }
-       bindFramebuffer(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           Um = arguments.length > 2 ? arguments[2] : void 0,
-           dm = arguments.length > 3 ? arguments[3] : void 0,
-           xm = arguments.length > 4 ? arguments[4] : void 0,
- ... (38 more removed lines; see GitHub link above)
+         constructor() {
+           this._events = {}
+         }
+       };
+     const Lc = En("[SessionId]"),
+       Cc = 864e5;
+     var Rc = class {
+       on(mm, xm) {
+         return this._eventEmitter.on(mm, xm)
```

#### 288. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6448-L6450` → after: `L5664-L5704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5664-L5704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5664-L5704) · [Before (L6448-L6450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6448-L6450)

```diff
-       generateMipmaps(mm) {
-         const Hm = this._getTextureTarget(mm);
-         this._bindTextureDirectly(Hm, mm, !0), this._gl.generateMipmap(Hm), this._bindTextureDirectly(Hm, null)
+       constructor(mm, xm, Qm) {
+         var am;
+         if (this._lastPersistedActivityTimestamp = null, this._lastCookieSyncTimestamp = null, this._sessionIdChangedHandlers = [], this._beforeUnloadListener = void 0, this._destroyed = !1, this._eventEmitter = new zc, this._sessionHasBeenIdleTooLong = (mm, xm) => !(!sQ(mm) || ! … [truncated]
+         if ("always" === mm.config.cookieless_mode) throw new Error('SessionIdManager cannot be used with cookieless_mode="always"');
+         this._config = mm.config, this._persistence = mm.persistence, this._windowId = void 0, this._sessionId = void 0, this._sessionStartTimestamp = null, this._pendingBootstrapSession = void 0, this._sessionActivityTimestamp = null, this._sessionIdGenerator = xm || ng, this._w … [truncated]
+         const Xm = this._config.persistence_name || this._config.token;
+         if (this._sessionTimeoutMs = 1e3 * zQ(this._config.session_idle_timeout_seconds || 1800, 60, 36e3, Lc.createLogger("session_idle_timeout_seconds"), 1800), mm.register({
+             $configured_session_timeout_ms: this._sessionTimeoutMs
+           }), this._resetIdleTimer(), this._window_id_storage_key = "ph_" + Xm + "_window_id", this._primary_window_exists_storage_key = "ph_" + Xm + "_primary_window_exists", this._canUseSessionStorage()) {
+           const mm = Tg._parse(this._window_id_storage_key),
+             xm = Tg._parse(this._primary_window_exists_storage_key);
+           mm && !xm ? this._windowId = mm : Tg._remove(this._window_id_storage_key), Tg._set(this._primary_window_exists_storage_key, !0)
+         }(null === (am = this._config.bootstrap) || void 0 === am ? void 0 : am.sessionID) && this.setBootstrapSessionId(this._config.bootstrap.sessionID), this._listenToReloadWindow()
+       }
+       get sessionTimeoutMs() {
+         return this._sessionTimeoutMs
+ ... (25 more added lines; see GitHub link above)
```

#### 289. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6452-L6454` → after: `L5706-L5709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5706-L5709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5706-L5709) · [Before (L6452-L6454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6452-L6454)

```diff
-       unBindFramebuffer(mm, Hm, Um) {
-         const dm = mm;
-         this._currentRenderTarget = null, this._integerMRTAttachmentsMask = 0, this._resolveAndGenerateMipMapsFramebuffer(mm, Hm), Um && (dm._MSAAFramebuffer && this._bindUnboundFramebuffer(dm._framebuffer), Um()), this._bindUnboundFramebuffer(null)
+       _useCrossTabRefreshHardening() {
+         var mm;
+         const xm = null === (mm = this._config) || void 0 === mm ? void 0 : mm.persistence_save_debounce_ms;
+         return sQ(xm) && xm > 0
```

#### 290. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6456-L6457` → after: `L5711-L5712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5711-L5712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5711-L5712) · [Before (L6456-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6456-L6457)

```diff
-       generateMipMapsFramebuffer(mm) {
-         mm.isMulti || !mm.texture?.generateMipMaps || mm.isCube || this.generateMipmaps(mm.texture)
+       _refreshSessionIdFromStorage() {
+         this._useCrossTabRefreshHardening() ? this._persistence.refreshKey(Hm) : (this._persistence.flush(), this._persistence.load())
```

#### 291. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6459-L6464` → after: `L5714-L5721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5714-L5721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5714-L5721) · [Before (L6459-L6464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6459-L6464)

```diff
-       resolveFramebuffer(mm) {
-         const Hm = mm,
-           Um = this._gl;
-         if (!Hm._MSAAFramebuffer || Hm.isMulti) return;
-         let dm = Hm.resolveMSAAColors ? Um.COLOR_BUFFER_BIT : 0;
-         dm |= Hm._generateDepthBuffer && Hm.resolveMSAADepth ? Um.DEPTH_BUFFER_BIT : 0, dm |= Hm._generateStencilBuffer && Hm.resolveMSAAStencil ? Um.STENCIL_BUFFER_BIT : 0, Um.bindFramebuffer(Um.READ_FRAMEBUFFER, Hm._MSAAFramebuffer), Um.bindFramebuffer(Um.DRAW_FRAMEBUFFER, Hm._ … [truncated]
+       _flushPendingActivityTimestamp() {
+         var mm;
+         if (TQ(this._sessionActivityTimestamp) || this._sessionActivityTimestamp === this._lastPersistedActivityTimestamp) return;
+         this._refreshSessionIdFromStorage();
+         const [, xm, Qm] = this._getSessionId();
+         xm === this._sessionId && Qm === this._sessionStartTimestamp && (this._lastPersistedActivityTimestamp = this._sessionActivityTimestamp, this._persistence.register({
+           [Hm]: [this._sessionActivityTimestamp, null !== (mm = this._sessionId) && void 0 !== mm ? mm : null, this._sessionStartTimestamp]
+         }), this._persistence.flush())
```

#### 292. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6466-L6467` → after: `L5723-L5725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5723-L5725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5723-L5725) · [Before (L6466-L6467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6466-L6467)

```diff
-       flushFramebuffer() {
-         this._gl.flush()
+       _freshestActivityTimestamp() {
+         const [mm] = this._getSessionId(), xm = sQ(mm) ? mm : 0, Qm = sQ(this._sessionActivityTimestamp) ? this._sessionActivityTimestamp : 0;
+         return Math.max(xm, Qm)
```

#### 293. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6469-L6470` → after: `L5727-L5728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5727-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5727-L5728) · [Before (L6469-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6469-L6470)

```diff
-       restoreDefaultFramebuffer() {
-         this._currentRenderTarget ? this.unBindFramebuffer(this._currentRenderTarget) : this._bindUnboundFramebuffer(null), this._cachedViewport && this.setViewport(this._cachedViewport), this.wipeCaches()
+       _isSessionIdleAfterCrossTabRefresh(mm) {
+         return this._refreshSessionIdFromStorage(), this._sessionHasBeenIdleTooLong(mm, this._freshestActivityTimestamp())
```

#### 294. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6472-L6473` → after: `L5730-L5732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5730-L5732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5730-L5732) · [Before (L6472-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6472-L6473)

```diff
-       _resetVertexBufferBinding() {
-         this.bindArrayBuffer(null), this._cachedVertexBuffers = null
+       _getSessionId() {
+         const mm = this._persistence.props[Hm];
+         return tQ(mm) && 2 === mm.length && mm.push(mm[0]), mm || [0, null, 0]
```

#### 295. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6475-L6476` → after: `L5734-L5735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5734-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5734-L5735) · [Before (L6475-L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6475-L6476)

```diff
-       createVertexBuffer(mm, Hm, Um) {
-         return this._createVertexBuffer(mm, this._gl.STATIC_DRAW)
+       resetSessionId() {
+         this._lastPersistedActivityTimestamp = null, this._pendingBootstrapSession = void 0, clearTimeout(this._enforceIdleTimeout), this._enforceIdleTimeout = void 0, this._setSessionId(null, null, null)
```

#### 296. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6478-L6482` → after: `L5737-L5768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5737-L5768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5737-L5768) · [Before (L6478-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6478-L6482)

```diff
-       _createVertexBuffer(mm, Hm) {
-         const Um = this._gl.createBuffer();
-         if (!Um) throw new Error("Unable to create vertex buffer");
-         const dm = new bm.b(Um);
-         return this.bindArrayBuffer(dm), "number" !== typeof mm ? mm instanceof Array ? (this._gl.bufferData(this._gl.ARRAY_BUFFER, new Float32Array(mm), Hm), dm.capacity = 4 * mm.length) : (this._gl.bufferData(this._gl.ARRAY_BUFFER, mm, Hm), dm.capacity = mm.byteLength) : (this. … [truncated]
+       setBootstrapSessionId(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qm = function(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (new Date).getTime();
+           try {
+             const Qm = (mm => {
+               const xm = mm.replace(/-/g, "");
+               if (32 !== xm.length) throw new Error("Not a valid UUID");
+               if ("7" !== xm[12]) throw new Error("Not a UUIDv7");
+               return parseInt(xm.substring(0, 12), 16)
+             })(mm);
+             return Qm > xm + 6e4 ? void Lc.error("Bootstrap sessionID cannot be in the future") : Qm
+           } catch (mm) {
+             return void Lc.error("Invalid sessionID in bootstrap", mm)
+           }
+         }(mm);
+ ... (16 more added lines; see GitHub link above)
```

#### 297. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6484-L6485` → after: `L5770-L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5770-L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5770-L5839) · [Before (L6484-L6485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6484-L6485)

```diff
-       createDynamicVertexBuffer(mm, Hm) {
-         return this._createVertexBuffer(mm, this._gl.DYNAMIC_DRAW)
+       checkAndGetSessionAndWindowId() {
+         let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         if ("always" === this._config.cookieless_mode) throw new Error('checkAndGetSessionAndWindowId should not be called with cookieless_mode="always"');
+         const am = xm || (new Date).getTime(),
+           Xm = this._sessionId;
+         if (Qm) this._lastCookieSyncTimestamp = am;
+         else if (TQ(this._lastCookieSyncTimestamp) || this._lastCookieSyncTimestamp > am || am - this._lastCookieSyncTimestamp >= 1e3) {
+           var Om, nm;
+           null === (Om = (nm = this._persistence).syncCookieProperties) || void 0 === Om || Om.call(nm), this._lastCookieSyncTimestamp = am
+         }
+         let [, gm, Ym] = this._getSessionId();
+         const cm = !kQ(Xm) && gm !== Xm,
+           Km = this._freshestActivityTimestamp();
+         let ym = this._getWindowId();
+ ... (54 more added lines; see GitHub link above)
```

#### 298. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6487-L6546` → after: `L5841-L5860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5841-L5860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5841-L5860) · [Before (L6487-L6546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6487-L6546)

```diff
-       _resetIndexBufferBinding() {
-         this.bindIndexBuffer(null), this._cachedIndexBuffer = null
-       }
-       createIndexBuffer(mm, Hm, Um) {
-         const dm = this._gl.createBuffer(),
-           xm = new bm.b(dm);
-         if (!dm) throw new Error("Unable to create index buffer");
-         this.bindIndexBuffer(xm);
-         const Am = this._normalizeIndexData(mm);
-         return this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, Am, Hm ? this._gl.DYNAMIC_DRAW : this._gl.STATIC_DRAW), this._resetIndexBufferBinding(), xm.references = 1, xm.is32Bits = 4 === Am.BYTES_PER_ELEMENT, xm
-       }
-       _normalizeIndexData(mm) {
-         if (2 === mm.BYTES_PER_ELEMENT) return mm;
-         if (this._caps.uintIndices) {
-           if (mm instanceof Uint32Array) return mm;
-           for (let Hm = 0; Hm < mm.length; Hm++)
- ... (44 more removed lines; see GitHub link above)
+     };
+     const Hc = function(mm, xm) {
+       if (!mm) return !1;
+       const Qm = mm.userAgent;
+       if (Qm && qQ(Qm, xm)) return !0;
+       try {
+         const Qm = null == mm ? void 0 : mm.userAgentData;
+         if ((null == Qm ? void 0 : Qm.brands) && Qm.brands.some((mm => qQ(null == mm ? void 0 : mm.brand, xm)))) return !0
+       } catch (mm) {}
+       return !!mm.webdriver
+     };
+ 
+     function mK() {
+       return (mK = iQ((function*() {
+         const mm = null == Hx ? void 0 : Hx.userAgentData;
+         if (null == mm ? void 0 : mm.getHighEntropyValues) try {
+ ... (4 more added lines; see GitHub link above)
```

#### 299. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6548-L6566` → after: `L5862-L5879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5862-L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5862-L5879) · [Before (L6548-L6566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6548-L6566)

```diff
-       }
-       recordVertexArrayObject(mm, Hm, Um, dm) {
-         const xm = this._gl.createVertexArray();
-         if (!xm) throw new Error("Unable to create VAO");
-         return this._vaoRecordInProgress = !0, this._gl.bindVertexArray(xm), this._mustWipeVertexAttributes = !0, this._bindVertexBuffersAttributes(mm, Um, dm), this.bindIndexBuffer(Hm), this._vaoRecordInProgress = !1, this._gl.bindVertexArray(null), xm
-       }
-       bindVertexArrayObject(mm, Hm) {
-         this._cachedVertexArrayObject !== mm && (this._cachedVertexArrayObject = mm, this._gl.bindVertexArray(mm), this._cachedVertexBuffers = null, this._cachedIndexBuffer = null, this._uintIndicesCurrentlySet = null != Hm && Hm.is32Bits, this._mustWipeVertexAttributes = !0)
-       }
-       bindBuffersDirectly(mm, Hm, Um, dm, xm) {
-         if (this._cachedVertexBuffers !== mm || this._cachedEffectForVertexBuffers !== xm) {
-           this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = xm;
-           const Hm = xm.getAttributesCount();
-           this._unbindVertexArrayObject(), this.unbindAllAttributes();
-           let Am = 0;
-           for (let Dm = 0; Dm < Hm; Dm++)
- ... (3 more removed lines; see GitHub link above)
+       }))).apply(this, arguments)
+     }
+ 
+     function xK(mm, xm) {
+       let Qm = `$survey_${xm}/${mm.id}`;
+       return mm.current_iteration && mm.current_iteration > 0 && (Qm = `$survey_${xm}/${mm.id}/${mm.current_iteration}`), Qm
+     }
+ 
+     function QK(mm) {
+       var xm;
+       return !!(null === (xm = mm.conditions) || void 0 === xm || null === (xm = xm.events) || void 0 === xm || null === (xm = xm.values) || void 0 === xm ? void 0 : xm.length)
+     }
+     const aK = (mm, xm) => {
+         if (!(mm => {
+             try {
+               new RegExp(mm)
+ ... (2 more added lines; see GitHub link above)
```

#### 300. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6569-L6572` → after: `L5888-L5930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5888-L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5888-L5930) · [Before (L6569-L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6569-L6572)

```diff
-         this._bindIndexBufferWithCache(Hm)
-       }
-       _unbindVertexArrayObject() {
-         this._cachedVertexArrayObject && (this._cachedVertexArrayObject = null, this._gl.bindVertexArray(null))
+       },
+       XK = mm => mm.toLowerCase(),
+       OK = {
+         exact: (mm, xm) => xm.some((xm => mm.some((mm => xm === mm)))),
+         is_not: (mm, xm) => xm.every((xm => mm.every((mm => xm !== mm)))),
+         regex: (mm, xm) => xm.some((xm => mm.some((mm => aK(xm, mm))))),
+         not_regex: (mm, xm) => xm.every((xm => mm.every((mm => !aK(xm, mm))))),
+         icontains: (mm, xm) => xm.map(XK).some((xm => mm.map(XK).some((mm => xm.includes(mm))))),
+         not_icontains: (mm, xm) => xm.map(XK).every((xm => mm.map(XK).every((mm => !xm.includes(mm))))),
+         gt: (mm, xm) => xm.some((xm => {
+           const Qm = parseFloat(xm);
+           return !isNaN(Qm) && mm.some((mm => Qm > parseFloat(mm)))
+         })),
+         lt: (mm, xm) => xm.some((xm => {
+           const Qm = parseFloat(xm);
+           return !isNaN(Qm) && mm.some((mm => Qm < parseFloat(mm)))
+ ... (27 more added lines; see GitHub link above)
```

#### 301. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6574-L6575` → after: `L5932-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5932-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5932-L5934) · [Before (L6574-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6574-L6575)

```diff
-       bindBuffers(mm, Hm, Um, dm) {
-         this._cachedVertexBuffers === mm && this._cachedEffectForVertexBuffers === Um || (this._cachedVertexBuffers = mm, this._cachedEffectForVertexBuffers = Um, this._bindVertexBuffersAttributes(mm, Um, dm)), this._bindIndexBufferWithCache(Hm)
+       get apiHost() {
+         const mm = this.instance.config.api_host.trim().replace(/\/$/, "");
+         return "https://app.posthog.com" === mm ? "https://us.i.posthog.com" : mm
```

#### 302. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6577-L6585` → after: `L5936-L5938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5936-L5938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5936-L5938) · [Before (L6577-L6585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6577-L6585)

```diff
-       unbindInstanceAttributes() {
-         let mm;
-         for (let Hm = 0, Um = this._currentInstanceLocations.length; Hm < Um; Hm++) {
-           const Um = this._currentInstanceBuffers[Hm];
-           mm != Um && Um.references && (mm = Um, this.bindArrayBuffer(Um));
-           const dm = this._currentInstanceLocations[Hm];
-           this._gl.vertexAttribDivisor(dm, 0)
-         }
-         this._currentInstanceBuffers.length = 0, this._currentInstanceLocations.length = 0
+       get flagsApiHost() {
+         const mm = this.instance.config.flags_api_host;
+         return mm ? mm.trim().replace(/\/$/, "") : this.apiHost
```

#### 303. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6587-L6588` → after: `L5940-L5943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5940-L5943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5940-L5943) · [Before (L6587-L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6587-L6588)

```diff
-       releaseVertexArrayObject(mm) {
-         this._gl.deleteVertexArray(mm)
+       get uiHost() {
+         var mm;
+         let xm = null === (mm = this.instance.config.ui_host) || void 0 === mm ? void 0 : mm.replace(/\/$/, "");
+         return xm || (xm = this.apiHost.replace(`.${vK}`, ".posthog.com")), "https://app.posthog.com" === xm ? "https://us.posthog.com" : xm
```

#### 304. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6590-L6591` → after: `L5945-L5946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5945-L5946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5945-L5946) · [Before (L6590-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6590-L6591)

```diff
-       _releaseBuffer(mm) {
-         return mm.references--, 0 === mm.references && (this._deleteBuffer(mm), !0)
+       get region() {
+         return this._regionCache[this.apiHost] || (this._regionCache[this.apiHost] = /https:\/\/(app|us|us-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "us" : /https:\/\/(eu|eu-assets)(\.i)?\.posthog\.com/i.test(this.apiHost) ? "eu" : YK), this._regionCache[this.apiHost]
```

#### 305. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6593-L6594` → after: `L5948-L5951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5948-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5948-L5951) · [Before (L6593-L6594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6593-L6594)

```diff
-       _deleteBuffer(mm) {
-         this._gl.deleteBuffer(mm.underlyingResource)
+       _staticAssetHostOverride(mm) {
+         if (!cK.test(mm)) return;
+         const xm = this.instance.config.asset_host;
+         return "string" == typeof xm && xm.trim().replace(/\/$/, "") || void 0
```

#### 306. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6596-L6602` → after: `L5953-L5955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5953-L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5953-L5955) · [Before (L6596-L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6596-L6602)

```diff
-       updateAndBindInstancesBuffer(mm, Hm, Um) {
-         if (this.bindArrayBuffer(mm), Hm && this._gl.bufferSubData(this._gl.ARRAY_BUFFER, 0, Hm), void 0 !== Um[0].index) this.bindInstancesBuffer(mm, Um, !0);
-         else
-           for (let dm = 0; dm < 4; dm++) {
-             const Hm = Um[dm];
-             this._vertexAttribArraysEnabled[Hm] || (this._gl.enableVertexAttribArray(Hm), this._vertexAttribArraysEnabled[Hm] = !0), this._vertexAttribPointer(mm, Hm, 4, this._gl.FLOAT, !1, 64, 16 * dm), this._gl.vertexAttribDivisor(Hm, 1), this._currentInstanceLocations.push(Hm) … [truncated]
-           }
+       _urlKey(mm) {
+         const xm = pY(mm);
+         return xm ? xm.protocol + "//" + xm.host + xm.pathname : void 0
```

#### 307. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6604-L6610` → after: `L5957-L5975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5957-L5975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5957-L5975) · [Before (L6604-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6604-L6610)

```diff
-       bindInstancesBuffer(mm, Hm) {
-         let Um = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-         this.bindArrayBuffer(mm);
-         let dm = 0;
-         if (Um)
-           for (let xm = 0; xm < Hm.length; xm++) {
-             dm += 4 * Hm[xm].attributeSize
+       _prepareEndpoint(mm, xm, Qm) {
+         if ("ui" === mm) return Qm;
+         let am = Qm;
+         const Xm = this.instance.config.rewriteRequestPath;
+         if (Xm) {
+           var Om;
+           const mm = (null === (Om = pY(Qm)) || void 0 === Om ? void 0 : Om.href) || Qm;
+           am = Xm(new URL(mm)).toString()
+         }
+         if (Xm && "api" === mm && KK.some((mm => 0 === xm.indexOf(mm)))) {
+           const mm = this._urlKey(am);
+           if (mm) {
+             const xm = this.apiHost;
+             let Qm = this._ingestionEndpoints;
+             (null == Qm ? void 0 : Qm.apiHost) === xm && Qm.rewriteRequestPath === Xm || (Qm = {
+               apiHost: xm,
+ ... (3 more added lines; see GitHub link above)
```

#### 308. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6718-L6720` → after: `L5980-L5999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R5980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L5980-L5999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L5980-L5999) · [Before (L6718-L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6718-L6720)

```diff
-       createPipelineContext(mm) {
-         if (this._gl) {
-           (0, xm.E)(this._gl).parallelShaderCompile = this._caps.parallelShaderCompile
+       isIngestionEndpoint(mm) {
+         const xm = this._ingestionEndpoints,
+           Qm = this._urlKey(mm);
+         return (null == xm ? void 0 : xm.apiHost) === this.apiHost && xm.rewriteRequestPath === this.instance.config.rewriteRequestPath && !!Qm && xm.urls.has(Qm)
+       }
+       endpointFor(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+         if (xm && (xm = "/" === xm[0] ? xm : `/${xm}`), "ui" === mm) return this._prepareEndpoint(mm, xm, this.uiHost + xm);
+         if ("flags" === mm) return this._prepareEndpoint(mm, xm, this.flagsApiHost + xm);
+         if ("assets" === mm) {
+           const Qm = this._staticAssetHostOverride(xm);
+           if (Qm) return this._prepareEndpoint(mm, xm, `${Qm}${xm}`)
+         }
+         if (this.region === YK) return this._prepareEndpoint(mm, xm, this.apiHost + xm);
+         const Qm = vK + xm;
+         switch (mm) {
+ ... (4 more added lines; see GitHub link above)
```

#### 309. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6730-L6754` → after: `L6002-L6008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6002-L6008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6002-L6008) · [Before (L6730-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6730-L6754)

```diff
-       _preparePipelineContextAsync(mm, Hm, Um, dm, Am, Dm, Bm, Pm, Lm, Fm, hm) {
-         const bm = (0, xm.E)(this._gl);
-         return bm._contextWasLost = this._contextWasLost, bm.validateShaderPrograms = this.validateShaderPrograms, bm._createShaderProgramInjection = this._createShaderProgram.bind(this), bm.createRawShaderProgramInjection = this.createRawShaderProgram.bind(this), bm.createShader … [truncated]
-       }
-       _createShaderProgram(mm, Hm, Um, dm) {
-         let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-         return (0, xm.e)(mm, Hm, Um, dm, Am)
-       }
-       _isRenderingStateCompiled(mm) {
-         return !this._isDisposed && (0, xm.m)(mm, this._gl, this.validateShaderPrograms)
-       }
-       _executeWhenRenderingStateIsCompiled(mm, Hm) {
-         (0, xm.h)(mm, Hm)
-       }
-       getUniforms(mm, Hm) {
-         const Um = new Array,
- ... (9 more removed lines; see GitHub link above)
+     };
+     const eK = En("[Surveys]"),
+       FK = mm => {
+         try {
+           const xm = (mm => ((mm, xm) => `seenSurvey_${function(mm){return mm.current_iteration&&mm.current_iteration>0?`${mm.id}_${mm.current_iteration}`:mm.id}(xm)}`)(0, mm))(mm);
+           if (localStorage.getItem(xm)) return;
+           localStorage.setItem(xm, "true")
```

#### 310. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6756` → after: `L6010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6010) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6756)

```diff
-           Um.push(-1)
+           eK.error("Failed to persist survey seen state", mm)
```

#### 311. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6758-L6839` → after: `L6012-L6026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6012-L6026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6012-L6026) · [Before (L6758-L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6758-L6839)

```diff
-         return Um
-       }
-       enableEffect(mm) {
-         (mm = null !== mm && (0, Dm.c)(mm) ? mm.effect : mm) && mm !== this._currentEffect && (this._stencilStateComposer.stencilMaterial = void 0, this.bindSamplers(mm), this._currentEffect = mm, mm.onBind && mm.onBind(mm), mm._onBindObservable && mm._onBindObservable.notifyObse … [truncated]
-       }
-       setInt(mm, Hm) {
-         return !!mm && (this._gl.uniform1i(mm, Hm), !0)
-       }
-       setInt2(mm, Hm, Um) {
-         return !!mm && (this._gl.uniform2i(mm, Hm, Um), !0)
-       }
-       setInt3(mm, Hm, Um, dm) {
-         return !!mm && (this._gl.uniform3i(mm, Hm, Um, dm), !0)
-       }
-       setInt4(mm, Hm, Um, dm, xm) {
-         return !!mm && (this._gl.uniform4i(mm, Hm, Um, dm, xm), !0)
- ... (66 more removed lines; see GitHub link above)
+       },
+       bK = [Av, kv, Zv],
+       VK = {
+         ignoreConditions: !1,
+         ignoreDelay: !1,
+         displayType: Gv
+       },
+       DK = En("[PostHog ExternalIntegrations]"),
+       uK = {
+         intercom: "intercom-integration",
+         crispChat: "crisp-chat-integration"
+       };
+     var PK = class {
+       constructor(mm) {
+         this._instance = mm
```

#### 312. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6841-L6842` → after: `L6028-L6033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6028-L6033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6028-L6033) · [Before (L6841-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6841-L6842)

```diff
-       setFloat4(mm, Hm, Um, dm, xm) {
-         return !!mm && (this._gl.uniform4f(mm, Hm, Um, dm, xm), !0)
+       _loadScript(mm, xm) {
+         var Qm, am;
+         null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (am = Qm.loadExternalDependency) || void 0 === am || am.call(Qm, this._instance, mm, (mm => {
+           if (mm) return DK.error("failed to load script", mm);
+           xm()
+         }))
```

#### 313. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6844-L6848` → after: `L6035-L6042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6035-L6042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6035-L6042) · [Before (L6844-L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6844-L6848)

```diff
-       _applyColorWriteState() {
-         if (this._colorWriteChanged) {
-           this._colorWriteChanged = !1;
-           const mm = this._colorWrite;
-           this._gl.colorMask(mm, mm, mm, mm)
+       startIfEnabledOrStop() {
+         var mm;
+         for (const [Xm, Om] of Object.entries(null !== (mm = this._instance.config.integrations) && void 0 !== mm ? mm : {})) {
+           var xm, Qm, am;
+           Om && !(null === (xm = YQ.__PosthogExtensions__) || void 0 === xm || null === (xm = xm.integrations) || void 0 === xm ? void 0 : xm[Xm]) && this._loadScript(uK[Xm], (() => {
+             var mm;
+             null === (mm = YQ.__PosthogExtensions__) || void 0 === mm || null === (mm = mm.integrations) || void 0 === mm || null === (mm = mm[Xm]) || void 0 === mm || mm.start(this._instance)
+           })), !Om && (null === (Qm = YQ.__PosthogExtensions__) || void 0 === Qm || null === (Qm = Qm.integrations) || void 0 === Qm ? void 0 : Qm[Xm]) && (null === (am = YQ.__PosthogExtensions__) || void 0 === am || null === (am = am.integrations) || void 0 === am || null === (a … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6851-L6897` → after: `L6045-L6052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6045-L6052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6045-L6052) · [Before (L6851-L6897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6851-L6897)

```diff
-       applyStates() {
-         this._depthCullingState.apply(this._gl), this._stencilStateComposer.apply(this._gl), this._alphaState.apply(this._gl, this._currentRenderTarget && this._currentRenderTarget.textures ? this._currentRenderTarget.textures.length : 1, this._integerMRTAttachmentsMask), this._a … [truncated]
-       }
-       wipeCaches(mm) {
-         this.preventCacheWipeBetweenFrames && !mm || (this._currentEffect = null, this._viewportCached.x = 0, this._viewportCached.y = 0, this._viewportCached.z = 0, this._viewportCached.w = 0, this._unbindVertexArrayObject(), mm && (this._currentProgram = null, this.resetTexture … [truncated]
-       }
-       _getSamplingParameters(mm, Hm) {
-         const Um = this._gl;
-         let dm = Um.NEAREST,
-           xm = Um.NEAREST,
-           Am = !1;
-         switch (mm) {
-           case 11:
-             dm = Um.LINEAR, xm = Hm ? Um.LINEAR_MIPMAP_NEAREST : Um.LINEAR;
-             break;
-           case 3:
- ... (31 more removed lines; see GitHub link above)
+     };
+     const tK = "autocapture",
+       JK = "featureFlags",
+       AK = "logs",
+       ZK = "surveys";
+     var kK = class {
+         constructor(mm) {
+           this._instance = mm
```

#### 315. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6899-L6902` → after: `L6054-L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6054-L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6054-L6063) · [Before (L6899-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6899-L6902)

```diff
-         return {
-           min: xm,
-           mag: dm,
-           hasMipMaps: Am
+         initialize() {}
+         get(mm) {
+           const xm = this._instance.persistence;
+           if ("string" == typeof mm) return null == xm ? void 0 : xm.get_property(mm);
+           const Qm = {};
+           for (const am of mm) {
+             const mm = null == xm ? void 0 : xm.get_property(am);
+             kQ(mm) || (Qm[am] = mm)
+           }
+           return Qm
```

#### 316. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6904-L6949` → after: `L6065-L6069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6065-L6069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6065-L6069) · [Before (L6904-L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6904-L6949)

```diff
-       }
-       _createTexture() {
-         const mm = this._gl.createTexture();
-         if (!mm) throw new Error("Unable to create texture");
-         return mm
-       }
-       _createHardwareTexture() {
-         return new km.e(this._createTexture(), this._gl)
-       }
-       _createInternalTexture(mm, Hm) {
-         let Um, dm, xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           Am = !1,
-           Dm = 0,
-           Pm = 3,
-           Lm = 5,
-           Fm = !1,
- ... (30 more removed lines; see GitHub link above)
+         set(mm, xm) {
+           var Qm;
+           null === (Qm = this._instance.persistence) || void 0 === Qm || Qm.register("string" == typeof mm ? {
+             [mm]: xm
+           } : mm)
```

#### 317. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L6951-L6984` → after: `L6071-L6096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6071-L6096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6071-L6096) · [Before (L6951-L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L6951-L6984)

```diff
-         return pm
-       }
-       _getUseSRGBBuffer(mm, Hm) {
-         return mm && this._caps.supportSRGBBuffers && (this.webGLVersion > 1 || Hm)
-       }
-       createTexture(mm, Hm, Um, dm) {
-         var xm = this;
-         let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3,
-           Dm = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-           Bm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null,
-           Pm = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
-           Lm = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
-           Fm = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
-           hm = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : null,
-           bm = arguments.length > 11 ? arguments[11] : void 0,
-           am = arguments.length > 12 ? arguments[12] : void 0,
- ... (18 more removed lines; see GitHub link above)
+         remove(mm) {
+           var xm;
+           null === (xm = this._instance.persistence) || void 0 === xm || xm.unregister(mm)
+         }
+       },
+       oK = class {
+         constructor(mm) {
+           this.instance = mm, this._logger = In, this.kv = new kK(mm), this.onEvent = mm => hv(this.instance._addCaptureHook(((xm, Qm) => {
+             if (Qm) try {
+               mm({
+                 event: xm,
+                 properties: Qm.properties
+               })
+             } catch (mm) {
+               this._logger.error("Browser extension event listener failed", mm)
+             }
+ ... (10 more added lines; see GitHub link above)
```

#### 318. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7090-L7256` → after: `L6099-L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6099-L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6099-L6116) · [Before (L7090-L7256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7090-L7256)

```diff
-         if (mm.generateMipMaps) {
-           const Am = mm._hardwareTexture;
-           Am.memoryAllocated || (Bm.texStorage2D(mm.isCube ? Bm.TEXTURE_CUBE_MAP : Bm.TEXTURE_2D, Math.floor(Math.log2(Math.max(Um, dm))) + 1, Hm, mm.width, mm.height), Am.memoryAllocated = !0), this._gl.compressedTexSubImage2D(Pm, Dm, 0, 0, Um, dm, Hm, xm)
-         } else this._gl.compressedTexImage2D(Pm, Dm, Hm, Um, dm, 0, xm)
-       }
-       _uploadDataToTextureDirectly(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           xm = arguments.length > 4 ? arguments[4] : void 0,
-           Am = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         const Dm = this._gl,
-           Bm = this._getWebGLTextureType(mm.type),
-           Pm = this._getInternalFormat(mm.format),
-           Lm = void 0 === xm ? this._getRGBABufferInternalSizedFormat(mm.type, mm.format, mm._useSRGBBuffer) : this._getInternalFormat(xm, mm._useSRGBBuffer);
-         this._unpackFlipY(mm.invertY);
-         let Fm = Dm.TEXTURE_2D;
- ... (151 more removed lines; see GitHub link above)
+         get logger() {
+           return this._logger
+         }
+         get distinctId() {
+           return this.instance.get_distinct_id()
+         }
+         get anonymousId() {
+           var mm;
+           return null !== (mm = this.instance.get_property("$device_id")) && void 0 !== mm ? mm : this.distinctId
+         }
+         get deviceId() {
+           const mm = this.instance.get_property(om);
+           return "string" == typeof mm ? mm : void 0
+         }
+         get library() {
+           return {
+ ... (2 more added lines; see GitHub link above)
```

#### 319. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7260-L7267` → after: `L6119-L6142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6119-L6142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6119-L6142) · [Before (L7260-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7260-L7267)

```diff
-         return !0
-       }
-       setTextureArray(mm, Hm, Um, dm) {
-         if (void 0 !== mm && Hm) {
-           this._textureUnits && this._textureUnits.length === Um.length || (this._textureUnits = new Int32Array(Um.length));
-           for (let Hm = 0; Hm < Um.length; Hm++) {
-             const dm = Um[Hm].getInternalTexture();
-             dm ? (this._textureUnits[Hm] = mm + Hm, dm._associatedChannel = mm + Hm) : this._textureUnits[Hm] = -1
+         get initialPersonProperties() {
+           var mm, xm;
+           return null !== (mm = null === (xm = this.instance.persistence) || void 0 === xm ? void 0 : xm.get_initial_props()) && void 0 !== mm ? mm : {}
+         }
+         get groups() {
+           return this.instance.getGroups()
+         }
+         get session() {
+           try {
+             var mm, xm, Qm, am, Xm;
+             const Om = null === (mm = this.instance.sessionManager) || void 0 === mm ? void 0 : mm.checkAndGetSessionAndWindowId(!0);
+             return {
+               sessionId: null !== (xm = null == Om ? void 0 : Om.sessionId) && void 0 !== xm ? xm : "",
+               windowId: null !== (Qm = null == Om ? void 0 : Om.windowId) && void 0 !== Qm ? Qm : "",
+               sessionStartTimestamp: null !== (am = null == Om ? void 0 : Om.sessionStartTimestamp) && void 0 !== am ? am : 0,
+               lastActivityTimestamp: null !== (Xm = null == Om ? void 0 : Om.lastActivityTimestamp) && void 0 !== Xm ? Xm : 0
+ ... (8 more added lines; see GitHub link above)
```

#### 320. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7272-L7331` → after: `L6145-L6155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6145-L6155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6145-L6155) · [Before (L7272-L7331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7272-L7331)

```diff
-       }
-       _setAnisotropicLevel(mm, Hm, Um) {
-         const dm = this._caps.textureAnisotropicFilterExtension;
-         11 !== Hm.samplingMode && 3 !== Hm.samplingMode && 2 !== Hm.samplingMode && (Um = 1), dm && Hm._cachedAnisotropicFilteringLevel !== Um && (this._setTextureParameterFloat(mm, dm.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(Um, this._caps.maxAnisotropy), Hm), Hm._cachedAnisotropicF … [truncated]
-       }
-       _setTextureParameterFloat(mm, Hm, Um, dm) {
-         this._bindTextureDirectly(mm, dm, !0, !0), this._gl.texParameterf(mm, Hm, Um)
-       }
-       _setTextureParameterInteger(mm, Hm, Um, dm) {
-         dm && this._bindTextureDirectly(mm, dm, !0, !0), this._gl.texParameteri(mm, Hm, Um)
-       }
-       unbindAllAttributes() {
-         if (this._mustWipeVertexAttributes) {
-           this._mustWipeVertexAttributes = !1;
-           for (let mm = 0; mm < this._caps.maxVertexAttribs; mm++) this.disableAttributeByIndex(mm)
-         } else
- ... (44 more removed lines; see GitHub link above)
+         get isOptedOut() {
+           return this.instance.has_opted_out_capturing()
+         }
+         get canCapture() {
+           return JQ(this.instance.is_capturing) ? this.instance.is_capturing() : !this.isOptedOut
+         }
+         get projectToken() {
+           return this.instance.config.token
+         }
+         getExtension(mm) {
+           let xm;
```

#### 321. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7333-L7346` → after: `L6157-L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6157-L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6157-L6170) · [Before (L7333-L7346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7333-L7346)

```diff
-             case 1:
-               return this._gl.FLOAT;
-             case 2:
-               return this._gl.HALF_FLOAT_OES;
-             case 0:
-               return this._gl.UNSIGNED_BYTE;
-             case 8:
-               return this._gl.UNSIGNED_SHORT_4_4_4_4;
-             case 9:
-               return this._gl.UNSIGNED_SHORT_5_5_5_1;
-             case 10:
-               return this._gl.UNSIGNED_SHORT_5_6_5
-           }
-           return this._gl.UNSIGNED_BYTE
+             case JK:
+             case "featureFlagsCommon":
+               xm = this.instance.featureFlags;
+               break;
+             case AK:
+               xm = this.instance.logs;
+               break;
+             case ZK:
+               xm = this.instance.surveys;
+               break;
+             case tK:
+               xm = this.instance.autocapture
+           }
+           return xm
```

#### 322. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7348-L7428` → after: `L6172-L6208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6172-L6208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6172-L6208) · [Before (L7348-L7428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7348-L7428)

```diff
-         switch (mm) {
-           case 3:
-             return this._gl.BYTE;
-           case 0:
-             return this._gl.UNSIGNED_BYTE;
-           case 4:
-             return this._gl.SHORT;
-           case 5:
-             return this._gl.UNSIGNED_SHORT;
-           case 6:
-             return this._gl.INT;
-           case 7:
-             return this._gl.UNSIGNED_INT;
-           case 1:
-             return this._gl.FLOAT;
-           case 2:
- ... (65 more removed lines; see GitHub link above)
+         capture(mm, xm, Qm) {
+           Qm ? this.instance.capture(mm, xm, {
+             timestamp: Qm.timestamp,
+             uuid: Qm.uuid,
+             $set: Qm.set,
+             $set_once: Qm.setOnce
+           }) : this.instance.capture(mm, xm)
+         }
+         registerDynamicEventProperties(mm) {
+           return hv(this.instance._registerExtensionEventProperties(mm))
+         }
+         sendRequest(mm) {
+           var xm = this;
+           return iQ((function*(mm) {
+             let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             var am;
+ ... (21 more added lines; see GitHub link above)
```

#### 323. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7430-L7445` → after: `L6210-L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6210-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6210-L6355) · [Before (L7430-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7430-L7445)

```diff
-         return Um
-       }
-       _getRGBABufferInternalSizedFormat(mm, Hm) {
-         let Um = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (1 === this._webGLVersion) {
-           if (void 0 !== Hm) switch (Hm) {
-             case 0:
-               return this._gl.ALPHA;
-             case 1:
-               return this._gl.LUMINANCE;
-             case 2:
-               return this._gl.LUMINANCE_ALPHA;
-             case 4:
-               return Um ? this._glSRGBExtensionValues.SRGB : this._gl.RGB
-           }
-           return this._gl.RGBA
+       };
+     const SK = {};
+     let TK = 0;
+     const rK = () => {},
+       dK = 'Consent opt in/out is not valid with cookieless_mode="always" and will be ignored',
+       sK = "Surveys module not available",
+       GK = "sanitize_properties is deprecated. Use before_send instead",
+       fK = "Invalid value for property_denylist config: ",
+       hK = ["$recording_status", "$sdk_debug_recording_script_not_loaded", "$sdk_debug_replay_url_trigger_status", "$sdk_debug_replay_event_trigger_status", "$sdk_debug_replay_linked_flag_trigger_status", "$sdk_debug_replay_rrweb_error", "$sdk_debug_replay_internal_buffer_length" … [truncated]
+       UK = ["$feature_flag_called", "$$heatmap", "$snapshot"],
+       NK = mm => "$" === mm.charAt(0) && !eQ(UK, mm),
+       wK = /^[A-Za-z0-9_-]{1,400}$/,
+       IK = /^fb\.[0-9]+\.[0-9]+\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)?$/,
+       EK = /^fb\.[0-9]+\.[0-9]+\.[0-9]+$/,
+       BK = ["token", "distinct_id", Tx],
+       pK = "posthog",
+ ... (130 more added lines; see GitHub link above)
```

#### 324. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7447-L7593` → after: `L6357-L6358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6357-L6358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6357-L6358) · [Before (L7447-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7447-L7593)

```diff
-         switch (mm) {
-           case 3:
-             switch (Hm) {
-               case 6:
-                 return this._gl.R8_SNORM;
-               case 7:
-                 return this._gl.RG8_SNORM;
-               case 4:
-                 return this._gl.RGB8_SNORM;
-               case 8:
-                 return this._gl.R8I;
-               case 9:
-                 return this._gl.RG8I;
-               case 10:
-                 return this._gl.RGB8I;
-               case 11:
- ... (131 more removed lines; see GitHub link above)
+         get _forceAllowLocalhost() {
+           return this.__forceAllowLocalhost
```

#### 325. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7595-L7622` → after: `L6360-L6361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6360-L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6360-L6361) · [Before (L7595-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7595-L7622)

```diff
-         return Um ? this._glSRGBExtensionValues.SRGB8_ALPHA8 : this._gl.RGBA8
-       }
-       readPixels(mm, Hm, Um, dm) {
-         let xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
-           Am = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Dm = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null;
-         const Pm = xm ? 4 : 3,
-           Lm = xm ? this._gl.RGBA : this._gl.RGB,
-           Fm = Um * dm * Pm;
-         if (Dm) {
-           if (Dm.length < Fm) return Bm.c.Error(`Data buffer is too small to store the read pixels (${Dm.length} should be more than ${Fm})`), Promise.resolve(Dm)
-         } else Dm = new Uint8Array(Fm);
-         return Am && this.flushFramebuffer(), this._gl.readPixels(mm, Hm, Um, dm, Lm, this._gl.UNSIGNED_BYTE, Dm), Promise.resolve(Dm)
-       }
-       static get IsSupportedAsync() {
-         return Promise.resolve(this.isSupported())
- ... (12 more removed lines; see GitHub link above)
+         set _forceAllowLocalhost(mm) {
+           In.error("WebPerformanceObserver is deprecated and has no impact on network capture. Use `_forceAllowLocalhostNetworkCapture` on `posthog.sessionRecording`"), this.__forceAllowLocalhost = mm
```

#### 326. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7624-L7636` → after: `L6363-L6367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6363-L6367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6363-L6367) · [Before (L7624-L7636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7624-L7636)

```diff
-         return this._IsSupported
-       }
-       static get HasMajorPerformanceCaveat() {
-         if (null === this._HasMajorPerformanceCaveat) try {
-           const mm = Am.e._CreateCanvas(1, 1),
-             Hm = mm.getContext("webgl", {
-               failIfMajorPerformanceCaveat: !0
-             }) || mm.getContext("experimental-webgl", {
-               failIfMajorPerformanceCaveat: !0
-             });
-           this._HasMajorPerformanceCaveat = !Hm
-         } catch (mm) {
-           this._HasMajorPerformanceCaveat = !1
+       },
+       qK = class mm {
+         _removeExtension(mm) {
+           if (!mm) return;
+           const xm = this._extensions.indexOf(mm); - 1 !== xm && this._extensions.splice(xm, 1)
```

#### 327. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7638-L7879` → after: `L6369-L6440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6369-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6369-L6440) · [Before (L7638-L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7638-L7879)

```diff
-         return this._HasMajorPerformanceCaveat
-       }
-     }
-     Mm._TempClearColorUint32 = new Uint32Array(4), Mm._TempClearColorInt32 = new Int32Array(4), Mm._TempClearColorFloat32 = new Float32Array(4), Mm.ExceptionList = [{
-       key: "Chrome/63.0",
-       capture: "63\\.0\\.3239\\.(\\d+)",
-       captureConstraint: 108,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/58",
-       capture: null,
-       captureConstraint: null,
-       targets: ["uniformBuffer"]
-     }, {
-       key: "Firefox/59",
-       capture: null,
- ... (226 more removed lines; see GitHub link above)
+         _replaceExtension(mm, xm) {
+           var Qm;
+           return this._removeExtension(mm), this._extensions.push(xm), null === (Qm = xm.initialize) || void 0 === Qm || Qm.call(xm), xm
+         }
+         _inCookielessMode() {
+           return "always" === this.config.cookieless_mode || "on_reject" === this.config.cookieless_mode && this.consent.isRejected()
+         }
+         _warnIfVolatileIdentityWithoutStableId() {
+           if (this._hasWarnedAboutVolatileIdentity) return;
+           if (this.config.reuseAnonymousId) return;
+           if (this.config.segment) return;
+           if (this._inCookielessMode()) return;
+           const mm = "memory" === this.config.persistence || "sessionStorage" === this.config.persistence;
+           if (!mm && !this.config.disable_persistence) return;
+           if (this._hasStableInitialDistinctId) return;
+           let xm, Qm, am;
+ ... (56 more added lines; see GitHub link above)
```

#### 328. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7881-L7892` → after: `L6442-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6442-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6442-L6503) · [Before (L7881-L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7881-L7892)

```diff
-           _bindLight(mm, Hm, Um, dm) {
-             let xm = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-             const Am = mm.toString();
-             let Bm = !1;
-             if (this._uniformBuffer.bindToEffect(Um, "Light" + Am), this._renderId !== Hm.getRenderId() || this._lastUseSpecular !== dm || !this._uniformBuffer.useUbo) {
-               this._renderId = Hm.getRenderId(), this._lastUseSpecular = dm;
-               const mm = this.getScaledIntensity();
-               this.transferToEffect(Um, Am), this.diffuse.scaleToRef(mm, Dm.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Dm.h.Color3[0], this.range, Am), dm && (this.specular.scaleToRef(mm, Dm.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Dm. … [truncated]
-             }
-             if (this.transferTexturesToEffect(Um, Am), Hm.shadowsEnabled && this.shadowEnabled && xm) {
-               const mm = this.getShadowGenerator(Hm.activeCamera) ?? this.getShadowGenerator();
-               mm && (mm.bindShadowLight(Am, Um), Bm = !0)
+           return this._init(xm, Qm, am)
+         }
+         _init(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am, Xm, nm;
+           const gm = oQ(mm) ? mm.trim() : "";
+           if (!gm) return In.critical("PostHog was initialized without a token. This likely indicates a misconfiguration. Please check the first argument passed to posthog.init()"), this;
+           var Ym;
+           if (this.__loaded) return gm !== (null === (Ym = this.config) || void 0 === Ym ? void 0 : Ym.token) ? console.warn("[PostHog.js]", `You have already initialized PostHog with a different project token! Re-initializing is a no-op, so events will keep going to the project  … [truncated]
+           this.__loaded = !0, this.config = MK(xm.defaults), xm.debug = this._checkLocalStorageForDebug(xm.debug), this._originalUserConfig = xm, this._triggered_notifs = [], xm.person_profiles ? this._initialPersonProfilesConfig = xm.person_profiles : xm.process_person && (this. … [truncated]
+           const cm = MK(xm.defaults),
+             Km = WK(xm),
+             ym = Mn({}, cm, Km, {
+               name: Qm,
+               token: gm
+ ... (46 more added lines; see GitHub link above)
```

#### 329. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7908-L7929` → after: `L6506-L6545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6506-L6545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6506-L6545) · [Before (L7908-L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7908-L7929)

```diff
-           Mq(mm) {
-             super.Mq(mm), this._resyncMeshes()
-           }
-           getShadowGenerator() {
-             let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-             return null === this._shadowGenerators ? null : this._shadowGenerators.get(mm) ?? null
-           }
-           getShadowGenerators() {
-             return this._shadowGenerators
-           }
-           getAbsolutePosition() {
-             return Am.m.Zero()
-           }
-           canAffectMesh(mm) {
-             return !mm || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(mm)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(mm)) && ((0 === this.includeOnlyWithLayerMask … [truncated]
-           }
- ... (6 more removed lines; see GitHub link above)
+           if (Dm) this.register_once({
+             distinct_id: Sx,
+             $device_id: null
+           }, "");
+           else if (!this.get_distinct_id()) {
+             const mm = this.config.get_device_id(ng());
+             this.register_once({
+               distinct_id: mm,
+               $device_id: mm
+             }, ""), this.persistence.set_property(Px, lx)
+           }
+           return Rn(Cx, "onpagehide" in self ? "pagehide" : "unload", this._handle_unload.bind(this), {
+             passive: !1
+           }), Rn(Cx, "pageshow", (() => {
+             var mm;
+             this._isPageUnloading = !1, this._isShutdown || null === (mm = this._retryQueue) || void 0 === mm || mm.resume()
+ ... (24 more added lines; see GitHub link above)
```

#### 330. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7937-L7978` → after: `L6548-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6548-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6548-L6579) · [Before (L7937-L7978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7937-L7978)

```diff
-             for (const Um of this.xUm().meshes) Um._removeLightSource(this, !0);
-             this._uniformBuffer.dispose(), this.xUm().removeLight(this), super.dispose(mm, Hm)
-           }
-           getTypeID() {
-             return 0
-           }
-           getScaledIntensity() {
-             return this._photometricScale * this.intensity
-           }
-           clone(Hm) {
-             let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             const dm = mm.GetConstructorFromName(this.getTypeID(), Hm, this.xUm());
-             if (!dm) return null;
-             const xm = hm.b.Clone(dm, this);
-             return Hm && (xm.name = Hm), Um && (xm.parent = Um), xm.Mq(this.isEnabled()), this.onClonedObservable.notifyObservers(xm), xm
-           }
- ... (26 more removed lines; see GitHub link above)
+           }))) : this._extensions.push(mm)
+         }
+         _enrollFeatureFlags() {
+           var xm, Qm, am, Xm = this;
+           const Om = null !== (xm = null === (Qm = this.config.__extensionClasses) || void 0 === Qm ? void 0 : Qm.featureFlags) && void 0 !== xm ? xm : null === (am = mm.__defaultExtensionClasses) || void 0 === am ? void 0 : am.featureFlags;
+           var nm, gm, Ym;
+           if (Om)
+             if (this.featureFlags && this.featureFlags instanceof Om || (null === (nm = this._featureFlagsReloadingUnsubscribe) || void 0 === nm || nm.call(this), this._featureFlagsReloadingUnsubscribe = void 0, this.featureFlags = new Om(this)), JQ(this.featureFlags.onReloading) … [truncated]
+               if (!this._featureFlagsReloadingUnsubscribe) {
+                 this._featureFlagsReloadingUnsubscribe = this.featureFlags.onReloading((() => {
+                   this._internalEventEmitter.emit("featureFlagsReloading", !0)
+                 }));
+                 const mm = this.featureFlags;
+                 iQ((function*() {
+                   try {
+                     yield mm.setup(Xm._getBrowserClientAdapter())
+ ... (16 more added lines; see GitHub link above)
```

#### 331. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7980` → after: `L6581-L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6581-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6581-L6614) · [Before (L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7980)

```diff
-               Bm.e.ParseAnimationRanges(Am, Hm, Um)
+             } else null === (gm = (Ym = this.featureFlags).initialize) || void 0 === gm || gm.call(Ym)
+         }
+         _initExtensions(xm) {
+           const Qm = performance.now(),
+             am = PX(PX({}, mm.__defaultExtensionClasses), this.config.__extensionClasses),
+             Xm = [];
+           var Om, nm, gm, Ym, cm, Km, ym, em;
+           am.exceptions && this._extensions.push(this.exceptions = null !== (Om = this.exceptions) && void 0 !== Om ? Om : new am.exceptions(this)), am.historyAutocapture && this._extensions.push(this.historyAutocapture = new am.historyAutocapture(this)), am.tracingHeaders && thi … [truncated]
+             this.scrollManager.startMeasuringScrollPosition()
+           })), am.autocapture && this._enrollExtension(this.autocapture = new am.autocapture(this), Xm), am.surveys && this._enrollExtension(this.surveys = null !== (nm = this.surveys) && void 0 !== nm ? nm : new am.surveys(this), Xm), am.logs && this._enrollExtension(this.logs = … [truncated]
+             mm.initialize && Xm.push((() => {
+               var xm;
+               null === (xm = mm.initialize) || void 0 === xm || xm.call(mm)
+             }))
+           })), Xm.push((() => {
+             if (this._pendingRemoteConfig) {
+ ... (18 more added lines; see GitHub link above)
```

#### 332. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L7984-L8001` → after: `L6617-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6617-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6617-L6630) · [Before (L7984-L8001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L7984-L8001)

```diff
-           _onParsed(mm, Hm) {}
-           _hookArrayForExcluded(mm) {
-             var Hm = this;
-             const Um = mm.push;
-             mm.push = function() {
-               for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
-               const Dm = Um.apply(mm, xm);
-               if (Hm._clusteredContainer) return Dm;
-               for (const mm of xm) mm._resyncLightSource(Hm);
-               return Dm
-             };
-             const dm = mm.splice;
-             mm.splice = (Hm, Um) => {
-               const xm = dm.call(mm, Hm, Um ?? mm.length);
-               if (this._clusteredContainer) return xm;
-               for (const mm of xm) mm._resyncLightSource(this);
- ... (2 more removed lines; see GitHub link above)
+           const Qm = Math.round(performance.now() - xm);
+           this.register_for_session({
+             [rx]: this.config.__preview_deferred_init_extensions ? "deferred" : "synchronous",
+             [dx]: Qm
+           }), this.config.__preview_deferred_init_extensions && In.info(`PostHog extensions initialized (${Qm}ms)`)
+         }
+         _onRemoteConfig(mm) {
+           if (!mQ || !mQ.body) return In.info("document not ready yet, trying again in 500 milliseconds..."), void setTimeout((() => {
+             this._onRemoteConfig(mm)
+           }), 500);
+           if (this.config.__preview_deferred_init_extensions && (this._pendingRemoteConfig = mm), this._lastRemoteConfig = mm, this.compression = void 0, mm.ok) {
+             var xm;
+             const Qm = mm.config;
+             Qm.supportedCompression && !this.config.disable_compression && (this.compression = eQ(Qm.supportedCompression, Pv.GZipJS) ? Pv.GZipJS : eQ(Qm.supportedCompression, Pv.Base64) ? Pv.Base64 : void 0), (null === (xm = Qm.analytics) || void 0 === xm ? void 0 : xm.endpoint) … [truncated]
```

#### 333. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8003-L8042` → after: `L6632-L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6632-L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6632-L6701) · [Before (L8003-L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8003-L8042)

```diff
-           _hookArrayForIncludedOnly(mm) {
-             var Hm = this;
-             const Um = mm.push;
-             mm.push = function() {
-               for (var dm = arguments.length, xm = new Array(dm), Am = 0; Am < dm; Am++) xm[Am] = arguments[Am];
-               const Dm = Um.apply(mm, xm);
-               return Hm._resyncMeshes(), Dm
-             };
-             const dm = mm.splice;
-             mm.splice = (Hm, Um) => {
-               const xm = dm.call(mm, Hm, Um ?? mm.length);
-               return this._resyncMeshes(), xm
-             }, this._resyncMeshes()
-           }
-           _resyncMeshes() {
-             if (!this._clusteredContainer)
- ... (24 more removed lines; see GitHub link above)
+           this.set_config({
+             person_profiles: this._initialPersonProfilesConfig ? this._initialPersonProfilesConfig : ix
+           }), this._internalEventEmitter.emit("extensionsRemoteConfig", mm), this._extensions.forEach((xm => {
+             var Qm;
+             return null === (Qm = xm.onRemoteConfig) || void 0 === Qm ? void 0 : Qm.call(xm, mm)
+           }))
+         }
+         _loaded() {
+           try {
+             this.config.loaded(this)
+           } catch (mm) {
+             In.critical("`loaded` function failed", mm)
+           }
+           if (this._start_queue_if_opted_in(), this.config.internal_or_test_user_hostname && (null == xQ ? void 0 : xQ.hostname)) {
+             const mm = xQ.hostname,
+               xm = this.config.internal_or_test_user_hostname;
+ ... (54 more added lines; see GitHub link above)
```

#### 334. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8044-L8055` → after: `L6703-L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6703-L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6703-L6727) · [Before (L8044-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8044-L8055)

```diff
-                 break;
-               case mm.LIGHTTYPEID_DIRECTIONALLIGHT:
-                 switch (dm) {
-                   case mm.INTENSITYMODE_ILLUMINANCE:
-                     Hm = 1;
-                     break;
-                   case mm.INTENSITYMODE_LUMINANCE: {
-                     let mm = this.radius;
-                     mm = Math.max(mm, .001);
-                     Hm = 2 * Math.PI * (1 - Math.cos(mm));
-                     break
-                   }
+               }))
+             };
+             Om(Qm, this), Om(am, this), Om(Xm, this)
+           } finally {
+             TK--
+           }
+         }
+         push(xm) {
+           if (TK > 0 && tQ(xm) && oQ(xm[0])) {
+             const Qm = mm.prototype[xm[0]];
+             JQ(Qm) && Qm.apply(this, xm.slice(1))
+           } else this._execute_array([xm])
+         }
+         get _facebookClickIdChannel() {
+           return {
+             property: dm,
+ ... (9 more added lines; see GitHub link above)
```

#### 335. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8057-L8060` → after: `L6729-L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6729-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6729-L6733) · [Before (L8057-L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8057-L8060)

```diff
-                 break;
-               case mm.LIGHTTYPEID_HEMISPHERICLIGHT:
-               case mm.LIGHTTYPEID_RECT_AREALIGHT:
-                 Hm = 1
+               })
+             },
+             unregister: () => {
+               var mm;
+               return null === (mm = this.persistence) || void 0 === mm ? void 0 : mm.unregister(sm)
```

#### 336. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8064-L8066` → after: `L6736-L6755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6736-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6736-L6755) · [Before (L8064-L8066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8064-L8066)

```diff
-           _reorderLightsInScene() {
-             const mm = this.xUm();
-             0 != this._renderPriority && (mm.requireLightSorting = !0), this.xUm().sortLightsByPriority()
+         }
+         get _facebookBrowserIdChannel() {
+           return {
+             property: Gm,
+             persistenceKey: fm,
+             cookieName: "_fbp",
+             pattern: EK,
+             register: (mm, xm) => {
+               var Qm;
+               return null === (Qm = this.persistence) || void 0 === Qm ? void 0 : Qm.register({
+                 [fm]: {
+                   value: mm,
+                   delivered: xm
+                 }
+               })
+             },
+ ... (4 more added lines; see GitHub link above)
```

#### 337. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8068-L8069` → after: `L6757-L6926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6757-L6926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6757-L6926) · [Before (L8068-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8068-L8069)

```diff
-           areLightTexturesReady() {
-             return !0
+         }
+         _getPersistedMetaIdentifier(mm) {
+           var xm;
+           const Qm = null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.get_property(mm.persistenceKey);
+           return oQ(Qm) && mm.pattern.test(Qm) ? {
+             value: Qm,
+             delivered: !1
+           } : AQ(Qm) && oQ(Qm.value) && mm.pattern.test(Qm.value) ? {
+             value: Qm.value,
+             delivered: !0 === Qm.delivered
+           } : void 0
+         }
+         _storeMetaIdentifier(mm, xm, Qm) {
+           return xm === (null == Qm ? void 0 : Qm.value) ? {
+             value: xm,
+             pending: !Qm.delivered
+ ... (154 more added lines; see GitHub link above)
```

#### 338. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8071-L8072` → after: `L6928-L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6928-L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6928-L6932) · [Before (L8071-L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8071-L8072)

```diff
-           _isReady() {
-             return !0
+           const km = PX(PX({}, ym.properties.$set), ym.$set);
+           if (ZQ(km) || this.setPersonPropertiesForFlags(km), !rQ(this.config.before_send)) {
+             const mm = this._runBeforeSend(ym);
+             if (!mm) return;
+             ym = mm, ym.uuid = vX(ym.uuid, ng)
```

#### 339. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8074-L8115` → after: `L6934-L6967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6934-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6934-L6967) · [Before (L8074-L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8074-L8115)

```diff
-         }, Hm = new WeakMap, (() => {
-           const Hm = "function" === typeof Symbol && Symbol.metadata ? Object.create(qm[Symbol.metadata] ?? null) : void 0;
-           Um = [(0, xm.k)()], bm = [(0, xm.k)()], am = [(0, xm.G)()], km = [(0, xm.G)()], Rm = [(0, xm.G)()], lm = [(0, xm.G)()], Im = [(0, xm.G)()], Nm = [(0, xm.G)()], sm = [(0, xm.b)("_reorderLightsInScene")], pm = [(0, xm.G)("shadowEnabled")], Mm = [(0, xm.G)("excludeWithLaye … [truncated]
-             kind: "getter",
-             name: "range",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "range" in mm,
-               get: mm => mm.range
-             },
-             metadata: Hm
-           }, null, cm), (0, dm.h)(mm, null, lm, {
-             kind: "getter",
-             name: "intensityMode",
-             static: !1,
- ... (26 more removed lines; see GitHub link above)
+           this.sessionRecording && !this._replayDebugPropertiesPaused && NK(mm) && (this._replayDebugPropertiesPaused = !0, setTimeout((() => this._replayDebugPropertiesPaused = !1), 3e4));
+           const om = tm.filter((mm => {
+             let {
+               channel: xm,
+               update: Qm
+             } = mm;
+             var am, Xm, Om;
+             const nm = null !== (am = null === (Xm = ym.$set) || void 0 === Xm ? void 0 : Xm[xm.property]) && void 0 !== am ? am : AQ(null === (Om = ym.properties) || void 0 === Om ? void 0 : Om.$set) ? ym.properties.$set[xm.property] : void 0;
+             return (null == Qm ? void 0 : Qm.pending) && nm === Qm.value
+           }));
+           this._internalEventEmitter.emit("eventCaptured", ym);
+           const Sm = null !== (am = null == Qm ? void 0 : Qm._url) && void 0 !== am ? am : this.requestRouter.endpointFor("api", this.analyticsDefaultEndpoint),
+             Tm = "recordings" === (null == Qm ? void 0 : Qm._batchKey) || /\/s\/(?:\?|$)/.test(Sm),
+             rm = PX(PX(PX({
+               method: "POST",
+               url: Sm,
+ ... (18 more added lines; see GitHub link above)
```

#### 340. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8117-L8450` → after: `L6969-L6975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6969-L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6969-L6975) · [Before (L8117-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8117-L8450)

```diff
-             },
-             metadata: Hm
-           }, Tm, em), (0, dm.h)(null, null, Um, {
-             kind: "field",
-             name: "diffuse",
-             static: !1,
-             private: !1,
-             access: {
-               has: mm => "diffuse" in mm,
-               get: mm => mm.diffuse,
-               set: (mm, Hm) => {
-                 mm.diffuse = Hm
-               }
-             },
-             metadata: Hm
-           }, Xm, tm), (0, dm.h)(null, null, bm, {
- ... (318 more removed lines; see GitHub link above)
+             } : {});
+           if (!this.config.request_batching || Qm && !(null == Qm ? void 0 : Qm._batchKey) || (null == Qm ? void 0 : Qm.send_instantly)) {
+             var sm;
+             let mm;
+             !rm.transport && !rm.callback && ZQ(null !== (sm = this.config.request_headers) && void 0 !== sm ? sm : {}) && this._isPageUnloading && (mm = "sendBeacon"), this._send_retriable_request(rm, mm)
+           } else this._requestQueue.enqueue(rm);
+           return ym
```

#### 341. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8452-L8582` → after: `L6977-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6977-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6977-L6978) · [Before (L8452-L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8452-L8582)

```diff
-         return this._cachedSize
-       }
-       getBaseSize() {
-         return this.isReady() && this._texture ? this._texture._size ? (this._cachedBaseSize.width = this._texture._size, this._cachedBaseSize.height = this._texture._size, this._cachedBaseSize) : (this._cachedBaseSize.width = this._texture.baseWidth, this._cachedBaseSize.height  … [truncated]
-       }
-       get samplingMode() {
-         return this._texture ? this._texture.samplingMode : this._initialSamplingMode
-       }
-       updateSamplingMode(mm) {
-         let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this._texture && this._engine && this._engine.updateTextureSamplingMode(mm, this._texture, this._texture.generateMipMaps && Hm)
-       }
-       releaseInternalTexture() {
-         this._texture && (this._texture.dispose(), this._texture = null)
-       }
-       dispose() {
- ... (115 more removed lines; see GitHub link above)
+         _addCaptureHook(mm) {
+           return this.on("eventCaptured", (xm => mm(xm.event, xm)))
```

#### 342. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8584-L8585` → after: `L6980-L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6980-L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6980-L6982) · [Before (L8584-L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8584-L8585)

```diff
-         get lodGenerationOffset() {
-           return this._texture ? this._texture._lodGenerationOffset : 0
+         getExtension(mm) {
+           var xm;
+           return null === (xm = this._browserClientAdapter) || void 0 === xm ? void 0 : xm.getExtension(mm)
```

#### 343. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8587-L8588` → after: `L6984-L6986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6984-L6986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6984-L6986) · [Before (L8587-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8587-L8588)

```diff
-         set lodGenerationOffset(mm) {
-           this._texture && (this._texture._lodGenerationOffset = mm)
+         _getBrowserClientAdapter() {
+           var mm;
+           return null !== (mm = this._browserClientAdapter) && void 0 !== mm ? mm : this._browserClientAdapter = new oK(this)
```

#### 344. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8590-L8591` → after: `L6988-L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6988-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6988-L6995) · [Before (L8590-L8591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8590-L8591)

```diff
-         get lodGenerationScale() {
-           return this._texture ? this._texture._lodGenerationScale : 0
+         _registerExtensionEventProperties(mm) {
+           this._extensionEventPropertyProducers.push(mm);
+           let xm = !0;
+           return () => {
+             if (!xm) return;
+             xm = !1;
+             const Qm = this._extensionEventPropertyProducers.indexOf(mm); - 1 !== Qm && this._extensionEventPropertyProducers.splice(Qm, 1)
+           }
```

#### 345. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8593-L8594` → after: `L6997-L7132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L6997-L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L6997-L7132) · [Before (L8593-L8594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8593-L8594)

```diff
-         set lodGenerationScale(mm) {
-           this._texture && (this._texture._lodGenerationScale = mm)
+         _processCookieIdentityChange() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var xm, Qm, am;
+           return !!(null === (xm = this.persistence) || void 0 === xm ? void 0 : xm.consumeCookieIdentityChange()) && (this._cachedPersonProperties = null, "anonymous" === this.persistence.get_property("$user_state") && (null === (am = this.sessionPersistence) || void 0 === am || … [truncated]
+         }
+         calculateEventProperties(mm, xm, Qm, am, Om) {
+           if (Qm = Qm || new Date, !this.persistence || !this.sessionPersistence) return xm;
+           this._syncCookielessIdentity(), this.persistence.syncCookieProperties(), this._processCookieIdentityChange();
+           const nm = Om ? void 0 : this.persistence.remove_event_timer(mm);
+           let gm = PX({}, xm);
+           if (gm.token = this.config.token, gm.$config_defaults = this.config.defaults, this._inCookielessMode() && (gm[Tx] = !0), "$snapshot" === mm) {
+             const mm = PX(PX({}, this.persistence.properties()), this.sessionPersistence.properties());
+             return gm.distinct_id = mm.distinct_id, (!oQ(gm.distinct_id) && !dQ(gm.distinct_id) || SQ(gm.distinct_id)) && In.error("Invalid distinct_id for replay event. This indicates a bug in your implementation"), gm
+           }
+           const Ym = function(mm, xm, Qm) {
+             let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+ ... (120 more added lines; see GitHub link above)
```

#### 346. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8596-L8597` → after: `L7134-L7136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7134-L7136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7134-L7136) · [Before (L8596-L8597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8596-L8597)

```diff
-         get linearSpecularLOD() {
-           return !!this._texture && this._texture._linearSpecularLOD
+         register_once(mm, xm, Qm) {
+           var am;
+           null === (am = this.persistence) || void 0 === am || am.register_once(mm, xm, Qm)
```

#### 347. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8599-L8600` → after: `L7138-L7140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7138-L7140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7138-L7140) · [Before (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8599-L8600)

```diff
-         set linearSpecularLOD(mm) {
-           this._texture && (this._texture._linearSpecularLOD = mm)
+         register_for_session(mm) {
+           var xm, Qm;
+           null === (xm = this.persistence) || void 0 === xm || xm.syncCookieProperties(), this._processCookieIdentityChange(), null === (Qm = this.sessionPersistence) || void 0 === Qm || Qm.register(mm), Object.keys(mm).forEach((mm => this._sessionRegisteredPropKeys.add(mm))), th … [truncated]
```

#### 348. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8602-L8603` → after: `L7142-L7144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7142-L7144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7142-L7144) · [Before (L8602-L8603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8602-L8603)

```diff
-         get irradianceTexture() {
-           return this._texture ? this._texture._irradianceTexture : null
+         unregister(mm) {
+           var xm;
+           null === (xm = this.persistence) || void 0 === xm || xm.unregister(mm)
```

#### 349. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8605-L8606` → after: `L7146-L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7146-L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7146-L7148) · [Before (L8605-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8605-L8606)

```diff
-         set irradianceTexture(mm) {
-           this._texture && (this._texture._irradianceTexture = mm)
+         unregister_for_session(mm) {
+           var xm;
+           null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm), this._sessionRegisteredPropKeys.delete(mm), this._persistSessionRegisteredPropKeys()
```

#### 350. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8608-L8609` → after: `L7150-L7153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7150-L7153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7150-L7153) · [Before (L8608-L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8608-L8609)

```diff
-         get uid() {
-           return this._uid || (this._uid = (0, Pm.c)()), this._uid
+         _register_single(mm, xm) {
+           this.register({
+             [mm]: xm
+           })
```

#### 351. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8611-L8612` → after: `L7155-L7159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7155-L7159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7155-L7159) · [Before (L8611-L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8611-L8612)

```diff
-         toString() {
-           return this.name
+         _clearSessionRegisteredProps() {
+           this._sessionRegisteredPropKeys.forEach((mm => {
+             var xm;
+             null === (xm = this.sessionPersistence) || void 0 === xm || xm.unregister(mm)
+           })), this._sessionRegisteredPropKeys.clear(), this._persistSessionRegisteredPropKeys()
```

#### 352. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8614-L8615` → after: `L7161-L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7161-L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7161-L7166) · [Before (L8614-L8615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8614-L8615)

```diff
-         getClassName() {
-           return "BaseTexture"
+         _persistSessionRegisteredPropKeys() {
+           var mm;
+           if (!this._sessionRegisteredPropertiesStorageKey) return;
+           if ("memory" === this.config.persistence || (null === (mm = this.sessionPersistence) || void 0 === mm ? void 0 : mm._disabled) || !Tg._is_supported()) return void Tg._remove(this._sessionRegisteredPropertiesStorageKey);
+           const xm = [];
+           this._sessionRegisteredPropKeys.forEach((mm => xm.push(mm))), xm.length > 0 ? Tg._set(this._sessionRegisteredPropertiesStorageKey, xm) : Tg._remove(this._sessionRegisteredPropertiesStorageKey)
```

#### 353. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8617-L8618` → after: `L7168-L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7168-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7168-L7170) · [Before (L8617-L8618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8617-L8618)

```diff
-         set onDispose(mm) {
-           this._onDisposeObserver && this.AUm.remove(this._onDisposeObserver), this._onDisposeObserver = this.AUm.add(mm)
+         getFeatureFlag(mm, xm) {
+           var Qm;
+           return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlag(mm, xm)
```

#### 354. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8620-L8621` → after: `L7172-L7174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7172-L7174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7172-L7174) · [Before (L8620-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8620-L8621)

```diff
-         get isBlocking() {
-           return !0
+         getFeatureFlagPayload(mm) {
+           var xm;
+           return null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getFeatureFlagPayload(mm)
```

#### 355. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8623-L8624` → after: `L7176-L7178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7176-L7178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7176-L7178) · [Before (L8623-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8623-L8624)

```diff
-         get loadingError() {
-           return this._loadingError
+         getFeatureFlagResult(mm, xm) {
+           var Qm;
+           return null === (Qm = this.featureFlags) || void 0 === Qm ? void 0 : Qm.getFeatureFlagResult(mm, xm)
```

#### 356. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8626-L8627` → after: `L7180-L7182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7180-L7182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7180-L7182) · [Before (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8626-L8627)

```diff
-         get errorObject() {
-           return this._errorObject
+         getAllFeatureFlags() {
+           var mm, xm;
+           return null !== (mm = null === (xm = this.featureFlags) || void 0 === xm ? void 0 : xm.getAllFeatureFlags()) && void 0 !== mm ? mm : []
```

#### 357. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8629-L8631` → after: `L7184-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7184-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7184-L7186) · [Before (L8629-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8629-L8631)

```diff
-         constructor(Hm) {
-           let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           super(null), this.uniqueId = ((0, dm.i)(this, um), (0, dm.i)(this, Tm, void 0)), this.name = ((0, dm.i)(this, em), (0, dm.i)(this, Sm, void 0)), this.displayName = ((0, dm.i)(this, rm), (0, dm.i)(this, gm, void 0)), this.metadata = ((0, dm.i)(this, ym), (0, dm.i)(this,  … [truncated]
+         isFeatureEnabled(mm, xm) {
+           var Qm, am;
+           return null !== (Qm = null === (am = this.featureFlags) || void 0 === am ? void 0 : am.isFeatureEnabled(mm, xm)) && void 0 !== Qm ? Qm : null == xm ? void 0 : xm.defaultValue
```

#### 358. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8633-L8634` → after: `L7188-L7190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7188-L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7188-L7190) · [Before (L8633-L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8633-L8634)

```diff
-         xUm() {
-           return this._scene
+         reloadFeatureFlags() {
+           var mm;
+           null === (mm = this.featureFlags) || void 0 === mm || mm.reloadFeatureFlags()
```

#### 359. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8636-L8637` → after: `L7192-L7194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7192-L7194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7192-L7194) · [Before (L8636-L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8636-L8637)

```diff
-         _getEngine() {
-           return this._engine
+         updateFlags(mm, xm, Qm) {
+           var am;
+           null === (am = this.featureFlags) || void 0 === am || am.updateFlags(mm, xm, Qm)
```

#### 360. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8639-L8640` → after: `L7196-L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7196-L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7196-L7198) · [Before (L8639-L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8639-L8640)

```diff
-         getTextureMatrix() {
-           return Dm.c.IdentityReadOnly
+         updateEarlyAccessFeatureEnrollment(mm, xm, Qm) {
+           var am;
+           null === (am = this.featureFlags) || void 0 === am || am.updateEarlyAccessFeatureEnrollment(mm, xm, Qm)
```

#### 361. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8642-L8643` → after: `L7200-L7204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7200-L7204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7200-L7204) · [Before (L8642-L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8642-L8643)

```diff
-         getReflectionTextureMatrix() {
-           return Dm.c.IdentityReadOnly
+         getEarlyAccessFeatures(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+             Qm = arguments.length > 2 ? arguments[2] : void 0;
+           var am;
+           return null === (am = this.featureFlags) || void 0 === am ? void 0 : am.getEarlyAccessFeatures(mm, xm, Qm)
```

#### 362. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8645-L8646` → after: `L7206-L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7206-L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7206-L7207) · [Before (L8645-L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8645-L8646)

```diff
-         getRefractionTextureMatrix() {
-           return this.getReflectionTextureMatrix()
+         on(mm, xm) {
+           return this._internalEventEmitter.on(mm, xm)
```

#### 363. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8648-L8649` → after: `L7209-L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7209-L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7209-L7212) · [Before (L8648-L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8648-L8649)

```diff
-         isReadyOrNotBlocking() {
-           return !this.isBlocking || this.isReady() || this.loadingError
+         onFeatureFlags(mm) {
+           return this.featureFlags ? this.featureFlags.onFeatureFlags(mm) : (mm([], {}, {
+             errorsLoading: !0
+           }), () => {})
```

#### 364. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8651-L8653` → after: `L7214-L7218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7214-L7218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7214-L7218) · [Before (L8651-L8653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8651-L8653)

```diff
-         scale(mm) {}
-         get canRescale() {
-           return !1
+         onSurveysLoaded(mm) {
+           return this.surveys ? this.surveys.onSurveysLoaded(mm) : (mm([], {
+             isLoaded: !1,
+             error: sK
+           }), () => {})
```

#### 365. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8655-L8662` → after: `L7220-L7261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7220-L7261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7220-L7261) · [Before (L8655-L8662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8655-L8662)

```diff
-         _getFromCache(mm, Hm, Um, dm, xm, Am) {
-           const Dm = this._getEngine();
-           if (!Dm) return null;
-           const Bm = Dm._getUseSRGBBuffer(!!xm, Hm),
-             Pm = Dm.getLoadedTexturesCache();
-           for (let Lm = 0; Lm < Pm.length; Lm++) {
-             const Dm = Pm[Lm];
-             if ((void 0 === xm || Bm === Dm._useSRGBBuffer) && (void 0 === dm || dm === Dm.invertY) && Dm.url === mm && Dm.generateMipMaps === !Hm && (!Um || Um === Dm.samplingMode) && (void 0 === Am || Am === Dm.isCube)) return Dm.incrementReferences(), Dm
+         onSessionId(mm) {
+           var xm, Qm;
+           return null !== (xm = null === (Qm = this.sessionManager) || void 0 === Qm ? void 0 : Qm.onSessionId(mm)) && void 0 !== xm ? xm : () => {}
+         }
+         getSurveys(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getSurveys(mm, xm) : mm([], {
+             isLoaded: !1,
+             error: sK
+           })
+         }
+         getActiveMatchingSurveys(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           this.surveys ? this.surveys.getActiveMatchingSurveys(mm, xm) : mm([], {
+             isLoaded: !1,
+             error: sK
+ ... (26 more added lines; see GitHub link above)
```

#### 366. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8666-L8668` → after: `L7264-L7270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7264-L7270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7264-L7270) · [Before (L8666-L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8666-L8668)

```diff
-         _rebuild() {}
-         clone() {
-           return null
+         canRenderSurveyAsync(mm) {
+           let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           var Qm, am;
+           return null !== (Qm = null === (am = this.surveys) || void 0 === am ? void 0 : am.canRenderSurveyAsync(mm, xm)) && void 0 !== Qm ? Qm : Promise.resolve({
+             visible: !1,
+             disabledReason: sK
+           })
```

#### 367. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8670-L8715` → after: `L7272-L7284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7272-L7284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7272-L7284) · [Before (L8670-L8715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8670-L8715)

```diff
-         get textureType() {
-           return this._texture && void 0 !== this._texture.type ? this._texture.type : 0
-         }
-         get textureFormat() {
-           return this._texture && void 0 !== this._texture.format ? this._texture.format : 5
-         }
-         _markAllSubMeshesAsTexturesDirty() {
-           const mm = this.xUm();
-           mm && mm.markAllMaterialsAsDirty(1)
-         }
-         readPixels() {
-           let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-             Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-             Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-             dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
-             xm = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
- ... (30 more removed lines; see GitHub link above)
+         _validateIdentifyId(mm) {
+           return !mm || SQ(mm) ? (In.critical("Unique user id has not been set in posthog.identify"), !1) : "$posthog_cookieless" === mm ? (In.critical(`The string "${mm}" was set in posthog.identify which indicates an error. This ID is only used as a sentinel value.`), !1) : ![" … [truncated]
+         }
+         identify(mm, xm, Qm) {
+           if (!this.__loaded || !this.persistence) return In.uninitializedWarning("posthog.identify");
+           if (dQ(mm) && (mm = mm.toString(), In.warn("The first argument to posthog.identify was a number, but it should be a string. It has been converted to a string.")), !this._validateIdentifyId(mm)) return;
+           if (!this._requirePersonProcessing("posthog.identify")) return;
+           this._syncCookielessIdentity();
+           const am = this.get_distinct_id(),
+             Xm = this.persistence.syncCookieProperties() && this.get_distinct_id() !== am,
+             Om = this._processCookieIdentityChange(!1),
+             nm = this.persistence._beginCookieSyncSuppression();
+           let gm = !1;
```

#### 368. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8717-L8719` → after: `L7286-L7364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7286-L7364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7286-L7364) · [Before (L8717-L8719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8717-L8719)

```diff
-             return this._texture.isCube ? Pm._readTexturePixelsSync(this._texture, Dm, Bm, mm, Hm, Um, dm, xm) : Pm._readTexturePixelsSync(this._texture, Dm, Bm, -1, Hm, Um, dm, xm)
-           } catch (Lm) {
-             return null
+             const am = this.get_distinct_id();
+             this.register({
+               $user_id: mm
+             }), this.get_property("$device_id") || this.register_once({
+               $had_persisted_distinct_id: !0,
+               $device_id: am
+             }, ""), mm !== am && mm !== this.get_property("__alias") && (this.unregister(Tm), this.register({
+               distinct_id: mm
+             }));
+             const nm = (this.persistence.get_property("$user_state") || "anonymous") === lx,
+               cm = mm !== am,
+               Km = !cm && nm;
+             if (cm && nm) {
+               var Ym;
+               const Xm = this.config.reuseAnonymousId ? {
+                 distinct_id: mm
+ ... (63 more added lines; see GitHub link above)
```

#### 369. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8722-L8723` → after: `L7370-L7373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7370-L7373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7370-L7373) · [Before (L8722-L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8722-L8723)

```diff
-         get _lodTextureHigh() {
-           return this._texture ? this._texture._lodTextureHigh : null
+         resetGroups() {
+           this.register({
+             $groups: {}
+           }), this.resetGroupPropertiesForFlags(), this.reloadFeatureFlags()
```

#### 370. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8725-L8726` → after: `L7375-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7375-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7375-L7378) · [Before (L8725-L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8725-L8726)

```diff
-         get _lodTextureMid() {
-           return this._texture ? this._texture._lodTextureMid : null
+         setPersonPropertiesForFlags(mm) {
+           let xm = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+           var Qm;
+           null === (Qm = this.featureFlags) || void 0 === Qm || Qm.setPersonPropertiesForFlags(mm, xm)
```

#### 371. `bundles/bloxd.io/chunks/js/338.js` (Changed code · before: `L8728-L8729` → after: `L7380-L7383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07R7380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/73356b7d927000a078671e081dc57ef5582856ee...build/bloxd.io/f61kqq.249dffbe#diff-33d04d0c4d36864a6695de022976523a2c88756d9c9acf81691a7338e7ec7a07) · [After (L7380-L7383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/f61kqq.249dffbe/bundles/bloxd.io/chunks/js/338.js#L7380-L7383) · [Before (L8728-L8729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/73356b7d927000a078671e081dc57ef5582856ee/bundles/bloxd.io/chunks/js/338.js#L8728-L8729)

```diff
-         get _lodTextureLow() {
-           return this._texture ? this._texture._lodTextureLow : null
+         resetPersonPropertiesForFlags() {
+           let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+           var xm;
+           null === (xm = this.featureFlags) || void 0 === xm || xm.resetPersonPropertiesForFlags(mm)
```
