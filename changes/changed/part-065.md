# Changed — Bundle Modifications Report (Part 065 / 154)

- **Updated at**: `2026-11-29T02:01 JST`
- **Part**: `65 / 154` (**431** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 064](part-064.md) · [Part 066 →](part-066.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/288.js` (welxxc.ffac0572 → 2ftl9.b431fc5e · continued)

- **File**: `bundles/bloxd.io/chunks/js/288.js` (496 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1)

#### 418. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8301-L8302` → after: `L8301-L8302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8301-L8302) · [Before (L8301-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8301-L8302)

```diff
-         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = pb.e.Now;
-         else if (this.onReadyTimeoutDuration > 0 && pb.e.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
+         if (this._registerTransientComponents(), 0 === this._timeoutChecksStartTime) this._timeoutChecksStartTime = Kt.d.Now;
+         else if (this.onReadyTimeoutDuration > 0 && Kt.d.Now - this._timeoutChecksStartTime > this.onReadyTimeoutDuration) return this.onReadyTimeoutObservable.notifyObservers(this), void this._clearReadynessChecksData();
```

#### 419. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8312` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8312) · [Before (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8312)

```diff
-         this._animationTimeLast = pb.e.Now
+         this._animationTimeLast = Kt.d.Now
```

#### 420. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8327` → after: `L8327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8327) · [Before (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8327)

```diff
-         this._multiviewSceneUboIsActive = !!(Mb && eb && this._multiviewSceneUbo), this._viewUpdateFlag === bb.updateFlag && this._projectionUpdateFlag === wb.updateFlag || (this._viewUpdateFlag = bb.updateFlag, this._projectionUpdateFlag = wb.updateFlag, this._viewMatrix = bb, t … [truncated]
+         this._multiviewSceneUboIsActive = !!(bt && dt && this._multiviewSceneUbo), this._viewUpdateFlag === tt.updateFlag && this._projectionUpdateFlag === jt.updateFlag || (this._viewUpdateFlag = tt.updateFlag, this._projectionUpdateFlag = jt.updateFlag, this._viewMatrix = tt, t … [truncated]
```

#### 421. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8333-L8334` → after: `L8333-L8334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8333-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8333-L8334) · [Before (L8333-L8334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8333-L8334)

```diff
-         const Mb = "boolean" === typeof wb ? wb : wb?.trackUBOsInFrame,
-           eb = new Ub.c(this._engine, void 0, !1, bb ?? "JE", void 0, Mb);
+         const bt = "boolean" === typeof jt ? jt : jt?.trackUBOsInFrame,
+           dt = new pt.d(this._engine, void 0, !1, tt ?? "xT", void 0, bt);
```

#### 422. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8349` → after: `L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8349) · [Before (L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8349)

```diff
-       lpb(bb) {
+       YKt(tt) {
```

#### 423. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8351` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8351) · [Before (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8351)

```diff
-         if (!this._blockEntityCollection && (this.meshes.push(bb), bb._resyncLightSources(), bb.parent || bb._addToSceneRootNodes(), Hb.d.SetImmediate((() => {
+         if (!this._blockEntityCollection && (this.meshes.push(tt), tt._resyncLightSources(), tt.parent || tt._addToSceneRootNodes(), qt.e.SetImmediate((() => {
```

#### 424. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8355` → after: `L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8355) · [Before (L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8355)

```diff
-           for (const bb of wb) this.lpb(bb)
+           for (const tt of jt) this.YKt(tt)
```

#### 425. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8363` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8363) · [Before (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8363)

```diff
-           for (const bb of wb) this.dJ(bb)
+           for (const tt of jt) this.sZ(tt)
```

#### 426. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8368` → after: `L8368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8368) · [Before (L8368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8368)

```diff
-         this._blockEntityCollection || bb.RJ() === this && -1 !== bb._indexInSceneTransformNodesArray || (bb._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(bb), bb.parent || bb._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+         this._blockEntityCollection || tt.Hx() === this && -1 !== tt._indexInSceneTransformNodesArray || (tt._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(tt), tt.parent || tt._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
```

#### 427. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8405-L8406` → after: `L8405-L8406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8405-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8405-L8406) · [Before (L8405-L8406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8405-L8406)

```diff
-         const wb = this.kR.indexOf(bb);
-         return -1 !== wb && (this.kR.splice(wb, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(bb), wb
+         const jt = this.Dv.indexOf(tt);
+         return -1 !== jt && (this.Dv.splice(jt, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(tt), jt
```

#### 428. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8460` → after: `L8460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8460) · [Before (L8460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8460)

```diff
-           Hb.d.SetImmediate((() => {
+           qt.e.SetImmediate((() => {
```

#### 429. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8466` → after: `L8466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8466) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8466)

```diff
-         this.requireLightSorting && this.lights.sort(yb.c.CompareLightsPriority)
+         this.requireLightSorting && this.lights.sort(ft.b.CompareLightsPriority)
```

#### 430. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8469` → after: `L8469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8469) · [Before (L8469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8469)

```diff
-         this._blockEntityCollection || (this.cameras.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.cameras.push(tt), qt.e.SetImmediate((() => {
```

#### 431. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8474` → after: `L8474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8474) · [Before (L8474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8474)

```diff
-         this._blockEntityCollection || (this.skeletons.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.skeletons.push(tt), qt.e.SetImmediate((() => {
```

#### 432. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8479` → after: `L8479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8479) · [Before (L8479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8479)

```diff
-         this._blockEntityCollection || (this.kR.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.Dv.push(tt), qt.e.SetImmediate((() => {
```

#### 433. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8487` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8487) · [Before (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8487)

```diff
-         this._blockEntityCollection || (this.animationGroups.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.animationGroups.push(tt), qt.e.SetImmediate((() => {
```

#### 434. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8492` → after: `L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8492) · [Before (L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8492)

```diff
-         this._blockEntityCollection || (this.multiMaterials.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.multiMaterials.push(tt), qt.e.SetImmediate((() => {
```

#### 435. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8497` → after: `L8497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8497) · [Before (L8497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8497)

```diff
-         this._blockEntityCollection || bb.RJ() === this && -1 !== bb._indexInSceneMaterialArray || (bb._indexInSceneMaterialArray = this.materials.length, this.materials.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || tt.Hx() === this && -1 !== tt._indexInSceneMaterialArray || (tt._indexInSceneMaterialArray = this.materials.length, this.materials.push(tt), qt.e.SetImmediate((() => {
```

#### 436. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8514` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8514) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8514)

```diff
-         this.frameGraphs.push(bb), Hb.d.SetImmediate((() => {
+         this.frameGraphs.push(tt), qt.e.SetImmediate((() => {
```

#### 437. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8519` → after: `L8519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8519) · [Before (L8519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8519)

```diff
-         this.objectRenderers.push(bb), Hb.d.SetImmediate((() => {
+         this.objectRenderers.push(tt), qt.e.SetImmediate((() => {
```

#### 438. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8524` → after: `L8524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8524) · [Before (L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8524)

```diff
-         this._blockEntityCollection || (this.postProcesses.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.postProcesses.push(tt), qt.e.SetImmediate((() => {
```

#### 439. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8529` → after: `L8529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8529) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8529)

```diff
-         this._blockEntityCollection || (this.effectLayers.push(bb), Hb.d.SetImmediate((() => {
+         this._blockEntityCollection || (this.effectLayers.push(tt), qt.e.SetImmediate((() => {
```

#### 440. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8644-L8645` → after: `L8644-L8645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8644-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8644-L8645) · [Before (L8644-L8645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8644-L8645)

```diff
-         for (let wb = 0; wb < this.kR.length; wb++)
-           if (this.kR[wb].id === bb) return this.kR[wb];
+         for (let jt = 0; jt < this.Dv.length; jt++)
+           if (this.Dv[jt].id === tt) return this.Dv[jt];
```

#### 441. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8668` → after: `L8668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8668) · [Before (L8668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8668)

```diff
-         return !(!wb && this._getGeometryByUniqueId(bb.uniqueId)) && (this.addGeometry(bb), Hb.d.SetImmediate((() => {
+         return !(!jt && this._getGeometryByUniqueId(tt.uniqueId)) && (this.addGeometry(tt), qt.e.SetImmediate((() => {
```

#### 442. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8852` → after: `L8852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8852) · [Before (L8852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8852)

```diff
-           const Mb = bb.AC();
+           const bt = tt.UI();
```

#### 443. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8895` → after: `L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8895) · [Before (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8895)

```diff
-           return this._freezeActiveMeshesCancel = (0, Hb.e)((() => {
+           return this._freezeActiveMeshesCancel = (0, qt.g)((() => {
```

#### 444. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8907` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8907) · [Before (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8907)

```diff
-               Mb ? Mb(wb) : (wM.b.Error(wb), bb && wM.b.Error(bb))
+               bt ? bt(jt) : (jb.d.Error(jt), tt && jb.d.Error(tt))
```

#### 445. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8910` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8910) · [Before (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8910)

```diff
-               Mb ? Mb(wb) : (wM.b.Error(wb), bb && (wM.b.Error(bb), bb.stack && wM.b.Error(bb.stack)))
+               bt ? bt(jt) : (jb.d.Error(jt), tt && (jb.d.Error(tt), tt.stack && jb.d.Error(tt.stack)))
```

#### 446. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8959` → after: `L8959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8959) · [Before (L8959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8959)

```diff
-           Mb = ib.d.Enabled,
+           bt = Et.c.Enabled,
```

#### 447. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8963` → after: `L8963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8963) · [Before (L8963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8963)

```diff
-             pb = !eb && !wb.QJ && !wb._internalMeshDataInfo?._LODLevels.length;
+             Kt = !dt && !jt.Xx && !jt._internalMeshDataInfo?._LODLevels.length;
```

#### 448. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8965` → after: `L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8965) · [Before (L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8965)

```diff
-           if ((pb || (Vb = wb._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Vb ? Vb[1] = -1 : (Vb = [wb, -1], wb._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Vb))), !wb.isBlocked) && (Mb && this._totalVertices.addCount(wb.getTotalVertices() … [truncated]
+           if ((Kt || (Wt = jt._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Wt ? Wt[1] = -1 : (Wt = [jt, -1], jt._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Wt))), !jt.isBlocked) && (bt && this._totalVertices.addCount(jt.getTotalVertices() … [truncated]
```

#### 449. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8968` → after: `L8968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8968) · [Before (L8968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8968)

```diff
-             if (gb !== wb && 0 !== gb.billboardMode && gb.computeWorldMatrix(), wb._preActivate(), wb.isVisible && wb.visibility > 0 && 0 !== (wb.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || wb.cC || wb.isInFrustum(this._frustumPlanes))) {
+             if (Dt !== jt && 0 !== Dt.billboardMode && Dt.computeWorldMatrix(), jt._preActivate(), jt.isVisible && jt.visibility > 0 && 0 !== (jt.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || jt.cI || jt.isInFrustum(this._frustumPlanes))) {
```

#### 450. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8973` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8973) · [Before (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8973)

```diff
-               wb._activate(this._renderId, !1) && (wb.QJ ? wb._internalAbstractMeshDataInfo._actAsRegularMesh && (gb = wb) : gb._internalAbstractMeshDataInfo._onlyForInstances = !1, gb._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(wb, gb)), wb._postActivate()
+               jt._activate(this._renderId, !1) && (jt.Xx ? jt._internalAbstractMeshDataInfo._actAsRegularMesh && (Dt = jt) : Dt._internalAbstractMeshDataInfo._onlyForInstances = !1, Dt._internalAbstractMeshDataInfo._isActive = !0, this._activeMesh(jt, Dt)), jt._postActivate()
```

#### 451. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8979-L8980` → after: `L8979-L8980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8979-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8979-L8980) · [Before (L8979-L8980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8979-L8980)

```diff
-           for (let bb = 0; bb < this.kR.length; bb++) {
-             const wb = this.kR[bb];
+           for (let tt = 0; tt < this.Dv.length; tt++) {
+             const jt = this.Dv[tt];
```

#### 452. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L8993-L8994` → after: `L8993-L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R8993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L8993-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L8993-L8994) · [Before (L8993-L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L8993-L8994)

```diff
-         let Mb = bb.ypb || bb.QJ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || wb.cC;
-         if (wb && wb.oR && wb.oR.length > 0) {
+         let bt = tt.JWt || tt.Xx || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || jt.cI;
+         if (jt && jt.kN && jt.kN.length > 0) {
```

#### 453. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9106` → after: `L9106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9106) · [Before (L9106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9106)

```diff
-                   Hb = eb.Gpb(wb, bb.usePreciseIntersection),
+                   qt = dt.dWt(jt, tt.usePreciseIntersection),
```

#### 454. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9126` → after: `L9126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9126) · [Before (L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9126)

```diff
-           for (pb = Math.min(pb, Hb); bb > 0 && eb < pb;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = wb * Mb, this._animate(wb), this.onAfterAnimationsObservable.notifyObservers(this), this.iG && this._advancePhysicsEngineStep(wb), this.onAfterStepO … [truncated]
+           for (Kt = Math.min(Kt, qt); tt > 0 && dt < Kt;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = jt * bt, this._animate(jt), this.onAfterAnimationsObservable.notifyObservers(this), this.Uy && this._advancePhysicsEngineStep(jt), this.onAfterStepO … [truncated]
```

#### 455. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9130` → after: `L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9130) · [Before (L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9130)

```diff
-           this._animationRatio = .06 * bb, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.iG && this._advancePhysicsEngineStep(bb)
+           this._animationRatio = .06 * tt, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Uy && this._advancePhysicsEngineStep(tt)
```

#### 456. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9195` → after: `L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9195) · [Before (L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9195)

```diff
-               Mb._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, Mb.isBlocked || (this._totalVertices.addCount(Mb.getTotalVertices(), !1), Mb.isReady() && Mb.isEnabled() && !Mb.CO.hasAZeroComponent && (Mb.computeWorldMatrix(bb), Mb.actionManager && Mb.actionManager.hasSpe … [truncated]
+               bt._internalAbstractMeshDataInfo._wasActiveLastFrame = !1, bt.isBlocked || (this._totalVertices.addCount(bt.getTotalVertices(), !1), bt.isReady() && bt.isEnabled() && !bt.iJ.hasAZeroComponent && (bt.computeWorldMatrix(tt), bt.actionManager && bt.actionManager.hasSpe … [truncated]
```

#### 457. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9198-L9199` → after: `L9198-L9199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9198-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9198-L9199) · [Before (L9198-L9199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9198-L9199)

```diff
-               for (let bb = 0; bb < this.kR.length; bb++) {
-                 const wb = this.kR[bb];
+               for (let tt = 0; tt < this.Dv.length; tt++) {
+                 const jt = this.Dv[tt];
```

#### 458. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9220` → after: `L9220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9220) · [Before (L9220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9220)

```diff
-         if (this.RD) return;
+         if (this.bM) return;
```

#### 459. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9229` → after: `L9229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9229) · [Before (L9229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9229)

```diff
-         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), Fb.b.RJ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), ot.c.Hx = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
```

#### 460. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9291-L9292` → after: `L9291-L9292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9291-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9291-L9292) · [Before (L9291-L9292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9291-L9292)

```diff
-         if (this.RD) return;
-         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+         if (this.bM) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
```

#### 461. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9301` → after: `L9301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9301) · [Before (L9301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9301)

```diff
-           this.vJ.notifyObservers(this)
+           this.Zx.notifyObservers(this)
```

#### 462. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9303` → after: `L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9303) · [Before (L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9303)

```diff
-           wM.b.Error("An error occurred while calling onDisposeObservable!", Hb)
+           jb.d.Error("An error occurred while calling onDisposeObservable!", qt)
```

#### 463. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9311` → after: `L9311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9311) · [Before (L9311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9311)

```diff
-         this._disposeList(Mb), this._disposeList(this.kR), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         this._disposeList(bt), this._disposeList(this.Dv), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
```

#### 464. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9313-L9315` → after: `L9313-L9315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9313-L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9313-L9315) · [Before (L9313-L9315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9313-L9315)

```diff
-         if (eb > -1 && this._engine.scenes.splice(eb, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, Fb.h)(), hb.e._LastCreatedScene === this) {
-           hb.e._LastCreatedScene = null;
-           let bb = hb.e.Instances.length - 1;
+         if (dt > -1 && this._engine.scenes.splice(dt, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, ot.g)(), zt.d._LastCreatedScene === this) {
+           zt.d._LastCreatedScene = null;
+           let tt = zt.d.Instances.length - 1;
```

#### 465. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9317` → after: `L9317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9317) · [Before (L9317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9317)

```diff
-             const wb = hb.e.Instances[bb];
+             const jt = zt.d.Instances[tt];
```

#### 466. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9319` → after: `L9319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9319) · [Before (L9319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9319)

```diff
-               hb.e._LastCreatedScene = wb.scenes[this._engine.scenes.length - 1];
+               zt.d._LastCreatedScene = jt.scenes[this._engine.scenes.length - 1];
```

#### 467. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9325` → after: `L9325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9325) · [Before (L9325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9325)

```diff
-         eb = this._engine._virtualScenes.indexOf(this), eb > -1 && this._engine._virtualScenes.splice(eb, 1), this._engine.wipeCaches(!0), this.vJ.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+         dt = this._engine._virtualScenes.indexOf(this), dt > -1 && this._engine._virtualScenes.splice(dt, 1), this._engine.wipeCaches(!0), this.Zx.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
```

#### 468. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9353-L9354` → after: `L9353-L9354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9353-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9353-L9354) · [Before (L9353-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9353-L9354)

```diff
-           if (Hb.computeWorldMatrix(!0), !Hb.oR || 0 === Hb.oR.length || Hb.infiniteDistance) continue;
-           const bb = Hb.XN(),
+           if (qt.computeWorldMatrix(!0), !qt.kN || 0 === qt.kN.length || qt.infiniteDistance) continue;
+           const tt = qt.aE(),
```

#### 469. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9368` → after: `L9368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9368) · [Before (L9368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9368)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 470. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9371` → after: `L9371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9371) · [Before (L9371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9371)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 471. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9374` → after: `L9374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9374) · [Before (L9374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9374)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 472. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9377` → after: `L9377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9377) · [Before (L9377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9377)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 473. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9380-L9381` → after: `L9380-L9381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9380-L9381) · [Before (L9380-L9381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9380-L9381)

```diff
-         const Vb = (0, zb.k)("Ray", !0);
-         return Vb && wM.b.Warn(Vb), new tb.c
+         const Wt = (0, lt.m)("Ray", !0);
+         return Wt && jb.d.Warn(Wt), new It.b
```

#### 474. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9384-L9385` → after: `L9384-L9385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9384-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9384-L9385) · [Before (L9384-L9385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9384-L9385)

```diff
-         const pb = (0, zb.k)("Ray", !0);
-         return pb && wM.b.Warn(pb), new tb.c
+         const Kt = (0, lt.m)("Ray", !0);
+         return Kt && jb.d.Warn(Kt), new It.b
```

#### 475. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9388` → after: `L9388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9388) · [Before (L9388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9388)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 476. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9391` → after: `L9391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9391) · [Before (L9391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9391)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 477. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9394` → after: `L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9394) · [Before (L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9394)

```diff
-         throw (0, zb.k)("Ray")
+         throw (0, lt.m)("Ray")
```

#### 478. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9407` → after: `L9407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9407) · [Before (L9407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9407)

```diff
-         for (const bb of this.kR) bb.rebuild();
+         for (const tt of this.Dv) tt.rebuild();
```

#### 479. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9420` → after: `L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9420) · [Before (L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9420)

```diff
-           Lb.c && Lb.c.MatchesQuery(pb, wb) && (!Mb || Mb(pb)) && eb.push(pb)
+           Ct.d && Ct.d.MatchesQuery(Kt, jt) && (!bt || bt(Kt)) && dt.push(Kt)
```

#### 480. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9464` → after: `L9464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9464) · [Before (L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9464)

```diff
-           for (const Mb of this.materials) wb && !wb(Mb) || Mb.eeb(bb)
+           for (const bt of this.materials) jt && !jt(bt) || bt.idt(tt)
```

#### 481. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9467` → after: `L9467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9467) · [Before (L9467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9467)

```diff
-         const gb = (0, nb.k)(bb, wb, Mb, eb ? this.offlineProvider : void 0, Hb, pb, Vb);
+         const Dt = (0, kt.p)(tt, jt, bt, dt ? this.offlineProvider : void 0, qt, Kt, Wt);
```

#### 482. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9483` → after: `L9483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9483) · [Before (L9483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9483)

```diff
-         const eb = `${bb}|${wb?"binary":"string"}`;
+         const dt = `${tt}|${jt?"binary":"string"}`;
```

#### 483. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9498` → after: `L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9498) · [Before (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9498)

```diff
-         const gb = (0, nb.w)(bb, wb, Mb, eb ? this.offlineProvider : void 0, Hb, pb, Vb);
+         const Dt = (0, kt.z)(tt, jt, bt, dt ? this.offlineProvider : void 0, qt, Kt, Wt);
```

#### 484. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9513` → after: `L9513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9513) · [Before (L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9513)

```diff
-         const pb = (0, nb.p)(bb, wb, Mb, eb, Hb);
+         const Kt = (0, kt.r)(tt, jt, bt, dt, qt);
```

#### 485. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9528` → after: `L9528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9528) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9528)

```diff
-         throw (0, zb.k)("performanceViewerSceneExtension")
+         throw (0, lt.m)("performanceViewerSceneExtension")
```

#### 486. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9598-L9599` → after: `L9598-L9599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9598-L9599) · [Before (L9598-L9599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9598-L9599)

```diff
-       gM || (gM = !0, (0, MM.e)("BABYLON.Scene", VM))
-     }(kb = VM.prototype).sortActiveAnimatables ?? (kb.sortActiveAnimatables = (0, zb.h)("Scene", "sortActiveAnimatables")), (bw = VM.prototype).beginWeightedAnimation ?? (bw.beginWeightedAnimation = (0, zb.h)("Scene", "beginWeightedAnimation")), (ww = VM.prototype).beginAnimation … [truncated]
+       Db || (Db = !0, (0, bb.g)("BABYLON.Scene", Wb))
+     }(tj = Wb.prototype).sortActiveAnimatables ?? (tj.sortActiveAnimatables = (0, lt.j)("Scene", "sortActiveAnimatables")), (jj = Wb.prototype).beginWeightedAnimation ?? (jj.beginWeightedAnimation = (0, lt.j)("Scene", "beginWeightedAnimation")), (bj = Wb.prototype).beginAnimation … [truncated]
```

#### 487. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9601` → after: `L9601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9601) · [Before (L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9601)

```diff
-   41841: (bb, wb, Mb) => {
+   41986: (tt, jt, bt) => {
```

#### 488. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9603` → after: `L9603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9603) · [Before (L9603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9603)

```diff
-       b: () => eb,
+       e: () => dt,
```

#### 489. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9607` → after: `L9607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9607) · [Before (L9607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9607)

```diff
-     eb.NAME_EFFECTLAYER = "EffectLayer", eb.NAME_LAYER = "Layer", eb.NAME_LENSFLARESYSTEM = "LensFlareSystem", eb.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", eb.NAME_PARTICLESYSTEM = "ParticleSystem", eb.NAME_GAMEPAD = "Gamepad", eb.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
+     dt.NAME_EFFECTLAYER = "EffectLayer", dt.NAME_LAYER = "Layer", dt.NAME_LENSFLARESYSTEM = "LensFlareSystem", dt.NAME_BOUNDINGBOXRENDERER = "BoundingBoxRenderer", dt.NAME_PARTICLESYSTEM = "ParticleSystem", dt.NAME_GAMEPAD = "Gamepad", dt.NAME_SIMPLIFICATIONQUEUE = "Simplificatio … [truncated]
```

#### 490. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9631` → after: `L9631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9631) · [Before (L9631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9631)

```diff
-   41675: (bb, wb, Mb) => {
+   41802: (tt, jt, bt) => {
```

#### 491. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9633-L9634` → after: `L9633-L9634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9633-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9633-L9634) · [Before (L9633-L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9633-L9634)

```diff
-       b: () => Vb,
-       f: () => gb,
+       c: () => Wt,
+       e: () => Dt,
```

#### 492. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9636` → after: `L9636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9636) · [Before (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9636)

```diff
-       m: () => Hb,
+       l: () => qt,
```

#### 493. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9645` → after: `L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9645) · [Before (L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9645)

```diff
-       for (var gb, lb = eb.kind, Lb = "getter" === lb ? "get" : "setter" === lb ? "set" : "value", Ib = !wb && bb ? eb.static ? bb : bb.prototype : null, Ob = wb || (Ib ? Object.getOwnPropertyDescriptor(Ib, eb.name) : {}), Ub = !1, tb = Mb.length - 1; tb >= 0; tb--) {
+       for (var Dt, Qt = dt.kind, Ct = "getter" === Qt ? "get" : "setter" === Qt ? "set" : "value", Jt = !jt && tt ? dt.static ? tt : tt.prototype : null, Vt = jt || (Jt ? Object.getOwnPropertyDescriptor(Jt, dt.name) : {}), pt = !1, It = bt.length - 1; It >= 0; It--) {
```

#### 494. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9668` → after: `L9668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9668) · [Before (L9668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9668)

```diff
-       return eb ? Mb : void 0
+       return dt ? bt : void 0
```

#### 495. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9682-L9683` → after: `L9682-L9683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9682-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9682-L9683) · [Before (L9682-L9683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9682-L9683)

```diff
-       if ("function" === typeof wb ? bb !== wb || !eb : !wb.has(bb)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
-       return "m" === Mb ? eb : "a" === Mb ? eb.call(bb) : eb ? eb.value : wb.get(bb)
+       if ("function" === typeof jt ? tt !== jt || !dt : !jt.has(tt)) throw new TypeError("Cannot read private member from an object whose class did not declare it");
+       return "m" === bt ? dt : "a" === bt ? dt.call(tt) : dt ? dt.value : jt.get(tt)
```

#### 496. `bundles/bloxd.io/chunks/js/288.js` (Changed code · before: `L9689-L9690` → after: `L9689-L9690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1R9689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-e881535e8a25a8376fa6e15f3b283d93c07016cf7c2ddf69a6868053e16d0ef1) · [After (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/288.js#L9689-L9690) · [Before (L9689-L9690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/288.js#L9689-L9690)

```diff
-       if ("function" === typeof wb ? bb !== wb || !Hb : !wb.has(bb)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
-       return "a" === eb ? Hb.call(bb, Mb) : Hb ? Hb.value = Mb : wb.set(bb, Mb), Mb
+       if ("function" === typeof jt ? tt !== jt || !qt : !jt.has(tt)) throw new TypeError("Cannot write private member to an object whose class did not declare it");
+       return "a" === dt ? qt.call(tt, bt) : qt ? qt.value = bt : jt.set(tt, bt), bt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/289.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/289.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848)

#### 1. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/289.js#L4)

```diff
-   41518: (bb, wb, Mb) => {
+   41674: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/289.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/289.js#L6)

```diff
-       e: () => eb
+       b: () => dt
```

#### 3. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/289.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/289.js#L21)

```diff
-   64421: (bb, wb, Mb) => {
+   64671: (tt, jt, bt) => {
```

#### 4. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/289.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/289.js#L25)

```diff
-     var eb = Mb(41518);
+     var dt = bt(41674);
```

#### 5. `bundles/bloxd.io/chunks/js/289.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-c8b5dd7bed3156c3e2f3738ccac0ab08204f76064d1916bae09213927275e848) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/289.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/289.js#L28)

```diff
-     eb.e.ShadersStore[Hb] || (eb.e.ShadersStore[Hb] = pb);
+     dt.b.ShadersStore[qt] || (dt.b.ShadersStore[qt] = Kt);
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/290.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/290.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b)

#### 1. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L4)

```diff
-   41740: (bb, wb, Mb) => {
+   41873: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L6)

```diff
-       d: () => Ub,
+       b: () => pt,
+       e: () => Vt,
```

#### 3. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L12` → after: `L9-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L9-L12) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L8-L12)

```diff
-       i: () => lb,
-       m: () => tb,
-       q: () => Lb,
-       r: () => gb,
-       s: () => Ib
+       j: () => It,
+       l: () => Ct,
+       o: () => Dt,
+       r: () => Jt
```

#### 4. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L14-L15)

```diff
-     var eb = Mb(39971),
-       Hb = Mb(41742);
+     var dt = bt(40187),
+       qt = bt(41882);
```

#### 5. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L21)

```diff
-           return eb && (wb = Math.max(wb / 127, -1)), wb
+           return dt && (jt = Math.max(jt / 127, -1)), jt
```

#### 6. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L25)

```diff
-           return eb && (wb /= 255), wb
+           return dt && (jt /= 255), jt
```

#### 7. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L29` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L29) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L29)

```diff
-           return eb && (wb = Math.max(wb / 32767, -1)), wb
+           return dt && (jt = Math.max(jt / 32767, -1)), jt
```

#### 8. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L33)

```diff
-           return eb && (wb /= 65535), wb
+           return dt && (jt /= 65535), jt
```

#### 9. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L44)

```diff
-           throw new Error(`Invalid component type ${wb}`)
+           throw new Error(`Invalid component type ${jt}`)
```

#### 10. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L63)

```diff
-           bb.setUint16(Mb, (0, Hb.i)(pb), !0);
+           tt.setUint16(bt, (0, qt.g)(Kt), !0);
```

#### 11. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L75)

```diff
-           throw new Error(`Invalid component type ${wb}`)
+           throw new Error(`Invalid component type ${jt}`)
```

#### 12. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L93)

```diff
-           throw new Error(`Invalid type '${bb}'`)
+           throw new Error(`Invalid type '${tt}'`)
```

#### 13. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L137` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L137) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L137)

```diff
-           return 0 !== (3 & wb) && (eb.b.Warn("Float array must be aligned to 4-bytes border"), Ib = !0), Ib ? new Float32Array(bb.buffer.slice(wb, wb + Ub * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(bb.buffer, wb, Ub)
+           return 0 !== (3 & jt) && (dt.d.Warn("Float array must be aligned to 4-bytes border"), Jt = !0), Jt ? new Float32Array(tt.buffer.slice(jt, jt + pt * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(tt.buffer, jt, pt)
```

#### 14. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L164)

```diff
-               throw new Error(`Invalid component type '${bb}'`)
+               throw new Error(`Invalid component type '${tt}'`)
```

#### 15. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L195)

```diff
-       return 1 !== Ib && 0 !== (Cb & Ib - 1) && (eb.b.Warn("Array must be aligned to border of element size. Data will be copied."), Lb = !0), Lb ? new Ob(tb.slice(Cb, Cb + Ub * Ib)) : new Ob(tb, Cb, Ub)
+       return 1 !== Jt && 0 !== (Tt & Jt - 1) && (dt.d.Warn("Array must be aligned to border of element size. Data will be copied."), Ct = !0), Ct ? new Vt(It.slice(Tt, Tt + pt * Jt)) : new Vt(It, Tt, pt)
```

#### 16. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L208` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L208) · [Before (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L208)

```diff
-         if (0 !== (3 & wb)) return eb.b.Warn("Float array must be aligned to 4-bytes border"), void Ib.set(new Float32Array(bb.buffer.slice(wb, wb + Ub * Float32Array.BYTES_PER_ELEMENT)));
+         if (0 !== (3 & jt)) return dt.d.Warn("Float array must be aligned to 4-bytes border"), void Jt.set(new Float32Array(tt.buffer.slice(jt, jt + pt * Float32Array.BYTES_PER_ELEMENT)));
```

#### 17. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L237)

```diff
-   41562: (bb, wb, Mb) => {
+   41711: (tt, jt, bt) => {
```

#### 18. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L239-L241` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L239-L240) · [Before (L239-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L239-L241)

```diff
-       c: () => jb,
-       g: () => Xb,
-       l: () => xb,
+       b: () => Nt,
+       d: () => Bt,
```

#### 19. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L243` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L242-L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L243)

```diff
-       m: () => fb
+       f: () => st,
+       l: () => mt
```

#### 20. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L339)

```diff
-             wb.length -= 2, wb.push(`(${eb}${Mb}${bb})`)
+             jt.length -= 2, jt.push(`(${dt}${bt}${tt})`)
```

#### 21. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L442-L443` → after: `L442-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L442-L443) · [Before (L442-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L442-L443)

```diff
-     var Ub = Mb(41554),
-       tb = Mb(41548);
+     var pt = bt(41707),
+       It = bt(41702);
```

#### 22. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L463` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L463) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L463)

```diff
-             const Mb = wb.shouldUseHighPrecisionShader; - 1 === bb.indexOf("precision highp float") ? bb = Mb ? "precision highp float;\n" + bb : "precision mediump float;\n" + bb : Mb || (bb = bb.replace("precision highp float", "precision mediump float"));
+             const bt = jt.shouldUseHighPrecisionShader; - 1 === tt.indexOf("precision highp float") ? tt = bt ? "precision highp float;\n" + tt : "precision mediump float;\n" + tt : bt || (tt = tt.replace("precision highp float", "precision mediump float"));
```

#### 23. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L517)

```diff
-           const eb = "&&" == Hb ? new Ib : new Lb;
+           const dt = "&&" == qt ? new Jt : new Ct;
```

#### 24. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L553)

```diff
-                 eb.children.push(Vb), Rb(bb, eb, Vb, Mb);
+                 dt.children.push(Wt), St(tt, dt, Wt, bt);
```

#### 25. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L565)

```diff
-                 eb.children.push(Vb), Rb(bb, eb, Vb, Mb);
+                 dt.children.push(Wt), St(tt, dt, Wt, bt);
```

#### 26. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L571` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L571) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L571)

```diff
-                 wb.children.push(eb), eb.children.push(Vb), Rb(bb, eb, Vb, Mb);
+                 jt.children.push(dt), dt.children.push(Wt), St(tt, dt, Wt, bt);
```

#### 27. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L600` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L600) · [Before (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L600)

```diff
-       return 0 === bb.processor?.shaderLanguage && (eb.GL_ES = "true"), eb.__VERSION__ = bb.version, eb[bb.platformName] = "true", (0, tb.j)(eb, wb?.isNDCHalfZRange, wb?.rHb, wb?.useExactSrgbConversions), eb
+       return 0 === tt.processor?.shaderLanguage && (dt.GL_ES = "true"), dt.__VERSION__ = tt.version, dt[tt.platformName] = "true", (0, It.k)(dt, jt?.isNDCHalfZRange, jt?.Pqt, jt?.useExactSrgbConversions), dt
```

#### 28. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L651)

```diff
-         throw (0, Ub.k)("FileTools")
+         throw (0, pt.m)("FileTools")
```

#### 29. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L655` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L655) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L655)

```diff
-   41548: (bb, wb, Mb) => {
+   41702: (tt, jt, bt) => {
```

#### 30. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L657-L659` → after: `L657-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L657-L659) · [Before (L657-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L657-L659)

```diff
-       d: () => Hb,
-       h: () => pb,
-       j: () => gb,
+       e: () => qt,
+       g: () => Kt,
+       k: () => Dt,
```

#### 31. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L661)

```diff
-       m: () => lb
+       o: () => Qt
```

#### 32. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L663)

```diff
-     var eb = Mb(41554);
+     var dt = bt(41707);
```

#### 33. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L672` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L672) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L672)

```diff
-       if (!Lb) throw (0, eb.k)("FileTools");
+       if (!Ct) throw (0, dt.m)("FileTools");
```

#### 34. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L690)

```diff
-           return eb && bb.set(new Int8Array(eb)), bb
+           return dt && tt.set(new Int8Array(dt)), tt
```

#### 35. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L694)

```diff
-           return eb && bb.set(new Uint8Array(eb)), bb
+           return dt && tt.set(new Uint8Array(dt)), tt
```

#### 36. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L698)

```diff
-           return eb && bb.set(new Int16Array(eb)), bb
+           return dt && tt.set(new Int16Array(dt)), tt
```

#### 37. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L706)

```diff
-           return eb && bb.set(new Uint16Array(eb)), bb
+           return dt && tt.set(new Uint16Array(dt)), tt
```

#### 38. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L710)

```diff
-           return eb && bb.set(new Int32Array(eb)), bb
+           return dt && tt.set(new Int32Array(dt)), tt
```

#### 39. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L719` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L719) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L719)

```diff
-           return eb && bb.set(new Uint32Array(eb)), bb
+           return dt && tt.set(new Uint32Array(dt)), tt
```

#### 40. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L723)

```diff
-           return eb && bb.set(new Float32Array(eb)), bb
+           return dt && tt.set(new Float32Array(dt)), tt
```

#### 41. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L730)

```diff
-   41554: (bb, wb, Mb) => {
+   41707: (tt, jt, bt) => {
```

#### 42. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L732-L735` → after: `L732-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L732-L735) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L732-L735)

```diff
-       e: () => Lb,
-       g: () => Ib,
-       h: () => lb,
-       k: () => Hb
+       c: () => Ct,
+       f: () => Jt,
+       j: () => Qt,
+       m: () => qt
```

#### 43. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !eb[bb]) return eb[bb] = !0, `${bb} needs to be imported before as it contains a side-effect required by your code.`
+       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !dt[tt]) return dt[tt] = !0, `${tt} needs to be imported before as it contains a side-effect required by your code.`
```

#### 44. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L750-L751)

```diff
-           const Mb = `${bb}.${wb}`;
-           pb[Mb] || (pb[Mb] = !0, console.warn(`[Babylon.js] ${Mb}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
+           const bt = `${tt}.${jt}`;
+           Kt[bt] || (Kt[bt] = !0, console.warn(`[Babylon.js] ${bt}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
```

#### 45. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L777` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L777) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L777)

```diff
-   41535: (bb, wb, Mb) => {
+   41688: (tt, jt, bt) => {
```

#### 46. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L799-L800` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L799-L800) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L799-L800)

```diff
-       g: () => Hb,
-       j: () => eb
+       j: () => qt,
+       k: () => dt
```

#### 47. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L803)

```diff
-   41730: (bb, wb, Mb) => {
+   41857: (tt, jt, bt) => {
```

#### 48. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L806-L807` → after: `L806-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L806-L807) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L806-L807)

```diff
-       g: () => Hb,
-       j: () => pb
+       e: () => qt,
+       i: () => Kt
```

#### 49. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L826)

```diff
-   41722: (bb, wb, Mb) => {
+   41846: (tt, jt, bt) => {
```

#### 50. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L828-L830` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L828) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L828-L830)

```diff
-       b: () => Yb,
-       c: () => mb,
-       d: () => rb,
+       e: () => ct,
```

#### 51. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L832-L833` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L830-L831) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L832-L833)

```diff
-       k: () => jb,
-       o: () => Xb,
+       h: () => Ot,
+       l: () => Mt,
```

#### 52. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L835-L837` → after: `L833-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L833-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L833-L837) · [Before (L835-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L835-L837)

```diff
-       t: () => Jb,
-       w: () => Kb,
-       x: () => hb
+       q: () => Bt,
+       r: () => Yt,
+       v: () => Gt,
+       z: () => vt,
+       A: () => zt
```

#### 53. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L839-L841` → after: `L839-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L839-L841) · [Before (L839-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L839-L841)

```diff
-     var eb = Mb(41727),
-       Hb = Mb(41535),
-       pb = Mb(38318);
+     var dt = bt(41849),
+       qt = bt(41688),
+       Kt = bt(38578);
```

#### 54. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L844-L851` → after: `L844-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L844-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L844-L851) · [Before (L844-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L844-L851)

```diff
-     var gb = Mb(41730),
-       lb = Mb(41734),
-       Lb = Mb(38313),
-       Ib = Mb(41548),
-       Ob = Mb(41562),
-       Ub = Mb(39971),
-       tb = Mb(41565),
-       Cb = Mb(41740);
+     var Dt = bt(41857),
+       Qt = bt(41865),
+       Ct = bt(38570),
+       Jt = bt(41702),
+       Vt = bt(41711),
+       pt = bt(40187),
+       It = bt(41713),
+       Tt = bt(41873);
```

#### 55. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L853)

```diff
-     class Fb extends gb.j {
+     class ot extends Dt.i {
```

#### 56. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L855` → after: `L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L855) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L855)

```diff
-         super(bb, gb.g.LoadFileError), this.name = "LoadFileError", gb.d._setPrototypeOf(this, Fb.prototype), wb instanceof eb.b ? this.request = wb : this.file = wb
+         super(tt, Dt.e.LoadFileError), this.name = "LoadFileError", Dt.d._setPrototypeOf(this, ot.prototype), jt instanceof dt.b ? this.request = jt : this.file = jt
```

#### 57. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L858)

```diff
-     class Bb extends gb.j {
+     class rt extends Dt.i {
```

#### 58. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L860` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L860) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L860)

```diff
-         super(bb, gb.g.RequestFileError), this.request = wb, this.name = "RequestFileError", gb.d._setPrototypeOf(this, Bb.prototype)
+         super(tt, Dt.e.RequestFileError), this.request = jt, this.name = "RequestFileError", Dt.d._setPrototypeOf(this, rt.prototype)
```

#### 59. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L863)

```diff
-     class sb extends gb.j {
+     class it extends Dt.i {
```

#### 60. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L865)

```diff
-         super(bb, gb.g.ReadFileError), this.file = wb, this.name = "ReadFileError", gb.d._setPrototypeOf(this, sb.prototype)
+         super(tt, Dt.e.ReadFileError), this.file = jt, this.name = "ReadFileError", Dt.d._setPrototypeOf(this, it.prototype)
```

#### 61. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L897)

```diff
-           Ob = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Lb.e.LastCreatedEngine;
+           Vt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Ct.d.LastCreatedEngine;
```

#### 62. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L903)

```diff
-             const wb = bb instanceof ArrayBuffer ? bb : (0, Cb.m)(bb);
+             const jt = tt instanceof ArrayBuffer ? tt : (0, Tt.j)(tt);
```

#### 63. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L920)

```diff
-             wb = bb instanceof ArrayBuffer ? bb : (0, Cb.m)(bb), pb = URL.createObjectURL(new Blob([wb], {
+             jt = tt instanceof ArrayBuffer ? tt : (0, Tt.j)(tt), Kt = URL.createObjectURL(new Blob([jt], {
```

#### 64. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L923)

```diff
-           } else pb = `data:${gb};base64,` + (0, lb.h)(bb);
+           } else Kt = `data:${Dt};base64,` + (0, Qt.h)(tt);
```

#### 65. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L928)

```diff
-             Mb(`Error while trying to load image: ${0===eb.indexOf("http")||eb.length<=128?eb:eb.slice(0,128)+"..."}`, wb)
+             bt(`Error while trying to load image: ${0===dt.indexOf("http")||dt.length<=128?dt:dt.slice(0,128)+"..."}`, jt)
```

#### 66. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L973)

```diff
-             if (bb.blockedURI !== Eb.src || "bO" === bb.disposition) return;
+             if (tt.blockedURI !== nt.src || "KJ" === tt.disposition) return;
```

#### 67. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L975-L976` → after: `L975-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L975-L976) · [Before (L975-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L975-L976)

```diff
-             const wb = new Error(`CSP violation of policy ${bb.effectiveDirective} ${bb.blockedURI}. Current policy is ${bb.originalPolicy}`);
-             Lb.e.UseFallbackTexture = !1, tb(wb), Ub && Eb.src && URL.revokeObjectURL(Eb.src), Eb.src = ""
+             const jt = new Error(`CSP violation of policy ${tt.effectiveDirective} ${tt.blockedURI}. Current policy is ${tt.originalPolicy}`);
+             Ct.d.UseFallbackTexture = !1, It(jt), pt && nt.src && URL.revokeObjectURL(nt.src), nt.src = ""
```

#### 68. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L984` → after: `L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L984) · [Before (L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L984)

```diff
-             sb || Xb || !eb.b.IsCustomRequestAvailable ? Eb.src = pb : jb(pb, ((bb, wb, Mb) => {
+             it || Bt || !dt.b.IsCustomRequestAvailable ? nt.src = Kt : Nt(Kt, ((tt, jt, bt) => {
```

#### 69. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L986` → after: `L986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L986) · [Before (L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L986)

```diff
-                   type: !gb && Mb ? Mb : gb
+                   type: !Dt && bt ? bt : Dt
```

#### 70. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1023` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1023) · [Before (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1023)

```diff
-             onCompleteObservable: new pb.b,
+             onCompleteObservable: new Kt.d,
```

#### 71. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1027` → after: `L1027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1027) · [Before (L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1027)

```diff
-           Hb(new sb(`Unable to read ${bb.name}`, bb))
+           qt(new it(`Unable to read ${tt.name}`, tt))
```

#### 72. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1049` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1049) · [Before (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1049)

```diff
-             onCompleteObservable: new pb.b,
+             onCompleteObservable: new Kt.d,
```

#### 73. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1056` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1056) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1056)

```diff
-             lb ? lb(void 0, gb) : Ub.b.Error(gb.message || "Failed to parse the Data URL")
+             Qt ? Qt(void 0, Dt) : pt.d.Error(Dt.message || "Failed to parse the Data URL")
```

#### 74. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1058` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1058) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1058)

```diff
-           return tb.d.SetImmediate((() => {
+           return It.e.SetImmediate((() => {
```

#### 75. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1069)

```diff
-         null !== Vb && (Vb ?? (Vb = Lb.e.LastCreatedScene?.offlineProvider)), bb = mb.CleanUrl(bb), bb = mb.PreprocessUrl(bb);
+         null !== Wt && (Wt ?? (Wt = Ct.d.LastCreatedScene?.offlineProvider)), tt = Rt.CleanUrl(tt), tt = Rt.PreprocessUrl(tt);
```

#### 76. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1073` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1073) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1073)

```diff
-             onCompleteObservable: new pb.b,
+             onCompleteObservable: new Kt.d,
```

#### 77. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1090)

```diff
-                 lb && pb ? lb(new Bb(wb, pb)) : Ub.b.Error(wb)
+                 Qt && Kt ? Qt(new rt(jt, Kt)) : pt.d.Error(jt)
```

#### 78. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1101` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1101) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1101)

```diff
-                       if (bb && pb.removeEventListener("readystatechange", bb), pb.status >= 200 && pb.status < 300 || 0 === pb.status && (!(0, Hb.j)() || Rb())) {
+                       if (tt && Kt.removeEventListener("readystatechange", tt), Kt.status >= 200 && Kt.status < 300 || 0 === Kt.status && (!(0, qt.k)() || St())) {
```

#### 79. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1152` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1152) · [Before (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1152)

```diff
-           case "dW":
+           case "iG":
```

#### 80. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1188` → after: `L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1188) · [Before (L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1188)

```diff
-     const Zb = bb => (0, lb.e)(bb.split(",")[1]);
+     const st = tt => (0, Qt.d)(tt.split(",")[1]);
```

#### 81. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1238)

```diff
-       Wb || (Wb = !0, Ab(Yb, Zb, mb, Db, Rb, jb, Xb, xb, Kb, hb), Ib.d.loadFile = jb, Ib.d.loadImage = Xb, Ob.m.loadFile = jb)
+       Ut || (Ut = !0, et(ct, st, Rt, Mt, St, Nt, Bt, Yt, vt, zt), Jt.e.loadFile = Nt, Jt.e.loadImage = Bt, Vt.l.loadFile = Nt)
```

#### 82. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1241)

```diff
-   41742: (bb, wb, Mb) => {
+   41882: (tt, jt, bt) => {
```

#### 83. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1244-L1245` → after: `L1244-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1244-L1245) · [Before (L1244-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1244-L1245)

```diff
-       e: () => pb,
-       i: () => Vb
+       f: () => Kt,
+       g: () => Wt
```

#### 84. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1300` → after: `L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1300) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1300)

```diff
-   41734: (bb, wb, Mb) => {
+   41865: (tt, jt, bt) => {
```

#### 85. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1303` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1303) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1303)

```diff
-       e: () => Hb,
+       d: () => qt,
```

#### 86. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1325` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1325) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1325)

```diff
-   41565: (bb, wb, Mb) => {
+   41713: (tt, jt, bt) => {
```

#### 87. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1327-L1328` → after: `L1327-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1327-L1328) · [Before (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1327-L1328)

```diff
-       d: () => Hb,
-       e: () => Vb
+       e: () => qt,
+       g: () => Wt
```

#### 88. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1360` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1360) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1360)

```diff
-   41727: (bb, wb, Mb) => {
+   41849: (tt, jt, bt) => {
```

#### 89. `bundles/bloxd.io/chunks/js/290.js` (Changed code · before: `L1438` → after: `L1438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3bR1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-5a8e3b5da95cabcf0b95f8659c221dea1f8e28b1db4d7f97b0d235f3f133ae3b) · [After (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/290.js#L1438) · [Before (L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/290.js#L1438)

```diff
-               } else pb(new Error(`HTTP ${Vb.status} loading '${Vb.requestURL}': ${Vb.statusText}`))
+               } else Kt(new Error(`HTTP ${Wt.status} loading '${Wt.requestURL}': ${Wt.statusText}`))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/291.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/291.js` (80 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4)

#### 1. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L4)

```diff
-   41773: (bb, wb, Mb) => {
+   41917: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L6)

```diff
-       e: () => pb
+       d: () => Kt
```

#### 3. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L8-L9)

```diff
-     var eb = Mb(39971),
-       Hb = Mb(38333);
+     var dt = bt(40187),
+       qt = bt(38591);
```

#### 4. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L15)

```diff
-         eb.b.Warn(bb + " not found, you may have missed an import.");
+         dt.d.Warn(tt + " not found, you may have missed an import.");
```

#### 5. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L24)

```diff
-   41581: (bb, wb, Mb) => {
+   41723: (tt, jt, bt) => {
```

#### 6. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L26)

```diff
-       e: () => Hb
+       d: () => qt
```

#### 7. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L28)

```diff
-     var eb = Mb(41535);
+     var dt = bt(41688);
```

#### 8. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L31)

```diff
-         return (0, eb.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+         return (0, dt.k)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 9. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L35)

```diff
-   41611: (bb, wb, Mb) => {
+   41754: (tt, jt, bt) => {
```

#### 10. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L51)

```diff
-       return wb - bb > bb - Mb ? Mb : wb
+       return jt - tt > tt - bt ? bt : jt
```

#### 11. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L80-L81` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L80-L81) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L80-L81)

```diff
-       k: () => Hb,
-       l: () => pb
+       m: () => qt,
+       p: () => Kt
```

#### 12. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L84)

```diff
-   41771: (bb, wb, Mb) => {
+   41912: (tt, jt, bt) => {
```

#### 13. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L87)

```diff
-       d: () => zb,
+       c: () => lt,
```

#### 14. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L89)

```diff
-       h: () => sb
+       g: () => it
```

#### 15. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L91-L103` → after: `L91-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L91-L103) · [Before (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L91-L103)

```diff
-     var eb, Hb = Mb(38318),
-       pb = Mb(41535),
-       Vb = Mb(39971),
-       gb = Mb(39966),
-       lb = Mb(41581),
-       Lb = Mb(41554),
-       Ib = Mb(41727),
-       Ob = Mb(38313),
-       Ub = Mb(41722),
-       tb = Mb(41565),
-       Cb = Mb(41773),
-       Eb = Mb(39148),
-       Fb = Mb(41611);
+     var dt, qt = bt(38578),
+       Kt = bt(41688),
+       Wt = bt(40187),
+       Dt = bt(40185),
+       Qt = bt(41723),
+       Ct = bt(41707),
+       Jt = bt(41849),
+       Vt = bt(38570),
+       pt = bt(41846),
+       It = bt(41713),
+       Tt = bt(41917),
+       nt = bt(39409),
+       ot = bt(41754);
```

#### 16. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L106)

```diff
-         return Ub.c.BaseUrl
+         return pt.g.BaseUrl
```

#### 17. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L109)

```diff
-         Ub.c.BaseUrl = bb
+         pt.g.BaseUrl = tt
```

#### 18. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L112)

```diff
-         return Ub.c.CleanUrl
+         return pt.g.CleanUrl
```

#### 19. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L115)

```diff
-         Ub.c.CleanUrl = bb
+         pt.g.CleanUrl = tt
```

#### 20. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L121)

```diff
-         Ub.c.ScriptBaseUrl = bb
+         pt.g.ScriptBaseUrl = tt
```

#### 21. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L124)

```diff
-         return Ub.c.ScriptBaseUrl
+         return pt.g.ScriptBaseUrl
```

#### 22. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L130)

```diff
-         Ub.c.ScriptPreprocessUrl = bb
+         pt.g.ScriptPreprocessUrl = tt
```

#### 23. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L133)

```diff
-         return Ub.c.ScriptPreprocessUrl
+         return pt.g.ScriptPreprocessUrl
```

#### 24. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L136)

```diff
-         return Ub.c.DefaultRetryStrategy
+         return pt.g.DefaultRetryStrategy
```

#### 25. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L139)

```diff
-         Ub.c.DefaultRetryStrategy = bb
+         pt.g.DefaultRetryStrategy = tt
```

#### 26. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L142)

```diff
-         return Ub.c.CorsBehavior
+         return pt.g.CorsBehavior
```

#### 27. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L145)

```diff
-         Ub.c.CorsBehavior = bb
+         pt.g.CorsBehavior = tt
```

#### 28. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L148)

```diff
-         return Ob.e.UseFallbackTexture
+         return Vt.d.UseFallbackTexture
```

#### 29. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L151)

```diff
-         Ob.e.UseFallbackTexture = bb
+         Vt.d.UseFallbackTexture = tt
```

#### 30. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L154)

```diff
-         return Cb.e.RegisteredExternalClasses
+         return Tt.d.RegisteredExternalClasses
```

#### 31. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L157)

```diff
-         Cb.e.RegisteredExternalClasses = bb
+         Tt.d.RegisteredExternalClasses = tt
```

#### 32. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L160)

```diff
-         return Ob.e.FallbackTexture
+         return Vt.d.FallbackTexture
```

#### 33. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L163)

```diff
-         Ob.e.FallbackTexture = bb
+         Vt.d.FallbackTexture = tt
```

#### 34. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L173)

```diff
-         return Cb.e.Instantiate(bb)
+         return Tt.d.Instantiate(tt)
```

#### 35. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L176` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L176) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L176)

```diff
-         tb.d.SetImmediate(bb)
+         It.e.SetImmediate(tt)
```

#### 36. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L186` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L186) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L186)

```diff
-         return wb < 0 ? bb : bb.substring(wb + 1)
+         return jt < 0 ? tt : tt.substring(jt + 1)
```

#### 37. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L191)

```diff
-         return Mb < 0 ? wb ? bb : "" : bb.substring(0, Mb + 1)
+         return bt < 0 ? jt ? tt : "" : tt.substring(0, bt + 1)
```

#### 38. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L206)

```diff
-         return !0 === wb || void 0 !== bb && null != bb ? Array.isArray(bb) ? bb : [bb] : null
+         return !0 === jt || void 0 !== tt && null != tt ? Array.isArray(tt) ? tt : [tt] : null
```

#### 39. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L209)

```diff
-         return (0, pb.j)() && !window.PointerEvent ? "mouse" : "pointer"
+         return (0, Kt.k)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 40. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L212` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L212) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L212)

```diff
-         (0, Ub.x)(bb, wb)
+         (0, pt.A)(tt, jt)
```

#### 41. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L218)

```diff
-         return Ub.c.PreprocessUrl
+         return pt.g.PreprocessUrl
```

#### 42. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L221)

```diff
-         Ub.c.PreprocessUrl = bb
+         pt.g.PreprocessUrl = tt
```

#### 43. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L224)

```diff
-         return (0, Ub.o)(bb, wb, Mb, eb, Hb, pb)
+         return (0, pt.q)(tt, jt, bt, dt, qt, Kt)
```

#### 44. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L227)

```diff
-         return (0, Ub.k)(bb, wb, Mb, eb, Hb, pb)
+         return (0, pt.p)(tt, jt, bt, dt, qt, Kt)
```

#### 45. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L232)

```diff
-           (0, Ub.k)(bb, (bb => {
+           (0, pt.p)(tt, (tt => {
```

#### 46. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L254)

```diff
-           const wb = `${eb._DefaultCdnUrl}/v${eb._CdnVersion}`;
+           const jt = `${dt._DefaultCdnUrl}/v${dt._CdnVersion}`;
```

#### 47. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L288)

```diff
-             Mb?.(`Unable to load script '${bb}' in worker`, lb)
+             bt?.(`Unable to load script '${tt}' in worker`, Qt)
```

#### 48. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L292)

```diff
-         if (!(0, pb.j)()) return void Mb?.(`Cannot load script '${bb}' outside of a window or a worker`);
+         if (!(0, Kt.k)()) return void bt?.(`Cannot load script '${tt}' outside of a window or a worker`);
```

#### 49. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L298)

```diff
-           Mb && Mb(`Unable to load script '${bb}'`, wb)
+           bt && bt(`Unable to load script '${tt}'`, jt)
```

#### 50. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L313` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L313) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L313)

```diff
-             onCompleteObservable: new Hb.b,
+             onCompleteObservable: new qt.d,
```

#### 51. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L323)

```diff
-         return (0, Ub.p)(bb, wb, Mb, eb, Hb)
+         return (0, pt.r)(tt, jt, bt, dt, qt)
```

#### 52. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L334)

```diff
-         gb.e.DeepCopy(bb, wb, Mb, eb)
+         Dt.d.DeepCopy(tt, jt, bt, dt)
```

#### 53. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L360)

```diff
-         throw (0, Lb.k)("DumpTools")
+         throw (0, Ct.m)("DumpTools")
```

#### 54. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L363` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L363) · [Before (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L363)

```diff
-         throw (0, Lb.k)("DumpTools")
+         throw (0, Ct.m)("DumpTools")
```

#### 55. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L366)

```diff
-         throw (0, Lb.k)("DumpTools")
+         throw (0, Ct.m)("DumpTools")
```

#### 56. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L441` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L441) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L441)

```diff
-         throw (0, Lb.k)("ScreenshotTools")
+         throw (0, Ct.m)("ScreenshotTools")
```

#### 57. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L444)

```diff
-         throw (0, Lb.k)("ScreenshotTools")
+         throw (0, Ct.m)("ScreenshotTools")
```

#### 58. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L447)

```diff
-         throw (0, Lb.k)("ScreenshotTools")
+         throw (0, Ct.m)("ScreenshotTools")
```

#### 59. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L450)

```diff
-         throw (0, Lb.k)("ScreenshotTools")
+         throw (0, Ct.m)("ScreenshotTools")
```

#### 60. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L453` → after: `L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L453) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L453)

```diff
-         return (0, Eb.c)()
+         return (0, nt.d)()
```

#### 61. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L456` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L456) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L456)

```diff
-         return (0, Ub.g)(bb)
+         return (0, pt.l)(tt)
```

#### 62. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L459)

```diff
-         return (0, Ub.b)(bb)
+         return (0, pt.e)(tt)
```

#### 63. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L462)

```diff
-         return Vb.b.errorsCount
+         return Wt.d.errorsCount
```

#### 64. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L465)

```diff
-         Vb.b.Log(bb)
+         Wt.d.Log(tt)
```

#### 65. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L468)

```diff
-         Vb.b.Warn(bb)
+         Wt.d.Warn(tt)
```

#### 66. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L471` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L471) · [Before (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L471)

```diff
-         Vb.b.Error(bb)
+         Wt.d.Error(tt)
```

#### 67. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L474)

```diff
-         return Vb.b.LogCache
+         return Wt.d.LogCache
```

#### 68. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L477)

```diff
-         Vb.b.ClearLogCache()
+         Wt.d.ClearLogCache()
```

#### 69. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L480)

```diff
-         Vb.b.LogLevels = bb
+         Wt.d.LogLevels = tt
```

#### 70. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L490)

```diff
-           if (!(0, pb.j)()) return;
+           if (!(0, Kt.k)()) return;
```

#### 71. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L508)

```diff
-           if (eb._NativePerformanceCounterHandles.has(bb)) eb.Warn(`Performance counter with name ${bb} is already started.`);
+           if (dt._NativePerformanceCounterHandles.has(tt)) dt.Warn(`Performance counter with name ${tt} is already started.`);
```

#### 72. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L517)

```diff
-           wb ? (_native.endPerformanceCounter(wb), eb._NativePerformanceCounterHandles.delete(bb)) : eb.Warn(`Performance counter with name ${bb} was not started.`)
+           jt ? (_native.endPerformanceCounter(jt), dt._NativePerformanceCounterHandles.delete(tt)) : dt.Warn(`Performance counter with name ${tt} was not started.`)
```

#### 73. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L521)

```diff
-         return lb.e.Now
+         return Qt.d.Now
```

#### 74. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L529)

```diff
-             Mb = (wb ? bb : Object.getPrototypeOf(bb)).constructor.__bjsclassName__
+             bt = (jt ? tt : Object.getPrototypeOf(tt)).constructor.__bjsclassName__
```

#### 75. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L547)

```diff
-             const Hb = wb ? bb : Object.getPrototypeOf(bb);
+             const qt = jt ? tt : Object.getPrototypeOf(tt);
```

#### 76. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L552)

```diff
-         return Mb ? (null != eb ? eb + "." : "") + Mb : null
+         return bt ? (null != dt ? dt + "." : "") + bt : null
```

#### 77. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L562)

```diff
-         return !!(0, pb.g)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+         return !!(0, Kt.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

#### 78. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L568)

```diff
-         Mb.__bjsclassName__ = bb, Mb.__bjsmoduleName__ = null != wb ? wb : null
+         bt.__bjsclassName__ = tt, bt.__bjsmoduleName__ = null != jt ? jt : null
```

#### 79. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L576)

```diff
-     }, Bb.NoneLogLevel = Vb.b.NoneLogLevel, Bb.MessageLogLevel = Vb.b.MessageLogLevel, Bb.WarningLogLevel = Vb.b.WarningLogLevel, Bb.ErrorLogLevel = Vb.b.ErrorLogLevel, Bb.AllLogLevel = Vb.b.AllLogLevel, Bb.IsWindowObjectExist = pb.j, Bb.PerformanceNoneLogLevel = 0, Bb.Performanc … [truncated]
+     }, rt.NoneLogLevel = Wt.d.NoneLogLevel, rt.MessageLogLevel = Wt.d.MessageLogLevel, rt.WarningLogLevel = Wt.d.WarningLogLevel, rt.ErrorLogLevel = Wt.d.ErrorLogLevel, rt.AllLogLevel = Wt.d.AllLogLevel, rt.IsWindowObjectExist = Kt.k, rt.PerformanceNoneLogLevel = 0, rt.Performanc … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/291.js` (Changed code · before: `L612` → after: `L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b80f857b7e6d0fb1de595109c0d0b0637f908c8a3a19e15c6d4d6372c11dc9c4) · [After (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/291.js#L612) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/291.js#L612)

```diff
-       hb || (hb = !0, Bb.Mix = Fb.k, Bb.IsExponentOfTwo = Fb.i, Ob.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
+       zt || (zt = !0, rt.Mix = ot.m, rt.IsExponentOfTwo = ot.i, Vt.d.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/292.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/292.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76)

#### 1. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L4)

```diff
-   42107: (bb, wb, Mb) => {
+   42256: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L6)

```diff
-       d: () => eb
+       c: () => dt
```

#### 3. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L10)

```diff
-   41671: (bb, wb, Mb) => {
+   41796: (tt, jt, bt) => {
```

#### 4. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L12)

```diff
-       b: () => Cb
+       d: () => Tt
```

#### 5. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L14-L20` → after: `L14-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L14-L20) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L14-L20)

```diff
-     var eb = Mb(41675),
-       Hb = Mb(41679),
-       pb = Mb(38318),
-       Vb = Mb(38285),
-       gb = Mb(38313),
-       lb = Mb(39148),
-       Lb = Mb(41693);
+     var dt = bt(41802),
+       qt = bt(41805),
+       Kt = bt(38578),
+       Wt = bt(38548),
+       Dt = bt(38570),
+       Qt = bt(39409),
+       Ct = bt(41814);
```

#### 6. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L62)

```diff
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Lb.b.Zero(), this._cachedBaseSize = Lb.b.Zero(), this._initialSamplingMode = 2, this._texture = Ib. … [truncated]
+         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = Ct.d.Zero(), this._cachedBaseSize = Ct.d.Zero(), this._initialSamplingMode = 2, this._texture = Jt. … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L95-L96` → after: `L95-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L95-L96) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L95-L96)

```diff
-     var Ob, Ub = Mb(41697),
-       tb = Mb(41554);
+     var Vt, pt = bt(41818),
+       It = bt(41707);
```

#### 8. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L172)

```diff
-           this._texture ? this._texture.isCube = bb : this._isCube = bb
+           this._texture ? this._texture.isCube = tt : this._isCube = tt
```

#### 9. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L197)

```diff
-           this.RJ()?.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this)))
+           this.Hx()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))
```

#### 10. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L203)

```diff
-           bb !== this.isRGBD && (this._texture && (this._texture._isRGBD = bb), this.RJ()?.markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this))))
+           tt !== this.isRGBD && (this._texture && (this._texture._isRGBD = tt), this.Hx()?.markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this))))
```

#### 11. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L233)

```diff
-           return this._uid || (this._uid = (0, lb.c)()), this._uid
+           return this._uid || (this._uid = (0, Qt.d)()), this._uid
```

#### 12. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L242)

```diff
-           this._onDisposeObserver && this.vJ.remove(this._onDisposeObserver), this._onDisposeObserver = this.vJ.add(bb)
+           this._onDisposeObserver && this.Zx.remove(this._onDisposeObserver), this._onDisposeObserver = this.Zx.add(tt)
```

#### 13. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L255)

```diff
-           super(null), this.uniqueId = ((0, eb.m)(this, Jb), (0, eb.m)(this, Sb, void 0)), this.name = ((0, eb.m)(this, Nb), (0, eb.m)(this, vb, void 0)), this.displayName = ((0, eb.m)(this, Qb), (0, eb.m)(this, Gb, void 0)), this.metadata = ((0, eb.m)(this, qb), (0, eb.m)(this,  … [truncated]
+           super(null), this.uniqueId = ((0, dt.l)(this, Gt), (0, dt.l)(this, xt, void 0)), this.name = ((0, dt.l)(this, ht), (0, dt.l)(this, Zt, void 0)), this.displayName = ((0, dt.l)(this, Pt), (0, dt.l)(this, ut, void 0)), this.metadata = ((0, dt.l)(this, gt), (0, dt.l)(this,  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L264)

```diff
-           return Vb.b.IdentityReadOnly
+           return Wt.c.IdentityReadOnly
```

#### 15. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L267)

```diff
-           return Vb.b.IdentityReadOnly
+           return Wt.c.IdentityReadOnly
```

#### 16. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L301)

```diff
-           const bb = this.RJ();
+           const tt = this.Hx();
```

#### 17. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L364)

```diff
-           this.vJ.notifyObservers(this), this.vJ.clear(), this.metadata = null, super.dispose()
+           this.Zx.notifyObservers(this), this.Zx.clear(), this.metadata = null, super.dispose()
```

#### 18. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L369-L370` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L369-L370) · [Before (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L369-L370)

```diff
-           const wb = Ub.d.Serialize(this);
-           return Ub.d.AppendSerializedAnimations(this, wb), wb
+           const jt = pt.e.Serialize(this);
+           return pt.e.AppendSerializedAnimations(this, jt), jt
```

#### 19. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L391` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L391) · [Before (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L391)

```diff
-         wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], Lb = [(0, Hb.E)()], Ob = [(0, Hb.E)()], tb = [(0, Hb.E)("hasAlpha")], Cb = [(0, Hb.E)("getAlphaFromRGB")], Eb = [(0, Hb.E)()], Fb = [(0, Hb.E)("coordinatesIndex")], Bb = [(0, Hb.E)()], sb = [(0, Hb.E)("coordinatesMode")], mb = [(0,  … [truncated]
+         jt = [(0, qt.J)()], bt = [(0, qt.J)()], Ct = [(0, qt.J)()], Vt = [(0, qt.J)()], It = [(0, qt.J)("hasAlpha")], Tt = [(0, qt.J)("getAlphaFromRGB")], nt = [(0, qt.J)()], ot = [(0, qt.J)("coordinatesIndex")], rt = [(0, qt.J)()], it = [(0, qt.J)("coordinatesMode")], Rt = [(0,  … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L694)

```diff
-     (Ob = Cb.prototype).forceSphericalPolynomialsRecompute ?? (Ob.forceSphericalPolynomialsRecompute = (0, tb.h)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Cb.prototype, "sphericalPolynomial") || Object.defineProperty(Cb.prototype, "sph … [truncated]
+     (Vt = Tt.prototype).forceSphericalPolynomialsRecompute ?? (Vt.forceSphericalPolynomialsRecompute = (0, It.j)("BaseTexture", "forceSphericalPolynomialsRecompute")), Object.getOwnPropertyDescriptor(Tt.prototype, "sphericalPolynomial") || Object.defineProperty(Tt.prototype, "sph … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L696` → after: `L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L696) · [Before (L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L696)

```diff
-   42152: (bb, wb, Mb) => {
+   42298: (tt, jt, bt) => {
```

#### 22. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L698-L699` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L698-L699) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L698-L699)

```diff
-       c: () => zb,
-       f: () => mb
+       e: () => lt,
+       g: () => Rt
```

#### 23. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L701-L711` → after: `L701-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L701-L711) · [Before (L701-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L701-L711)

```diff
-     var eb = Mb(41675),
-       Hb = Mb(41679),
-       pb = Mb(38318),
-       Vb = Mb(38285),
-       gb = Mb(41671),
-       lb = Mb(38333),
-       Lb = Mb(41554),
-       Ib = Mb(41565),
-       Ob = Mb(41773),
-       Ub = Mb(39001),
-       tb = Mb(41734);
+     var dt = bt(41802),
+       qt = bt(41805),
+       Kt = bt(38578),
+       Wt = bt(38548),
+       Dt = bt(41796),
+       Qt = bt(38591),
+       Ct = bt(41707),
+       Jt = bt(41713),
+       Vt = bt(41917),
+       pt = bt(39243),
+       It = bt(41865);
```

#### 24. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L756-L757` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L756-L757) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L756-L757)

```diff
-     var Bb = Mb(42107),
-       sb = Mb(41697);
+     var rt = bt(42256),
+       it = bt(41818);
```

#### 25. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L760` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L760) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L760)

```diff
-         let wb, Mb, Cb, mb, hb, zb, Xb, xb, jb, Kb, rb, Rb, Db, cb = gb.b,
+         let jt, bt, Tt, Rt, zt, lt, Bt, Yt, Nt, vt, Ot, St, Mt, Ht = Dt.d,
```

#### 26. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L789)

```diff
-             throw (0, Lb.k)("VideoTexture")
+             throw (0, Ct.m)("VideoTexture")
```

#### 27. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L817)

```diff
-             super(Mb), this.url = ((0, eb.m)(this, Yb), (0, eb.m)(this, Zb, null)), this.uOffset = ((0, eb.m)(this, fb), (0, eb.m)(this, Ab, 0)), this.vOffset = ((0, eb.m)(this, Wb), (0, eb.m)(this, Jb, 0)), this.uScale = ((0, eb.m)(this, Sb), (0, eb.m)(this, Nb, 1)), this.vScale … [truncated]
+             super(bt), this.url = ((0, dt.l)(this, ct), (0, dt.l)(this, st, null)), this.uOffset = ((0, dt.l)(this, mt), (0, dt.l)(this, et, 0)), this.vOffset = ((0, dt.l)(this, Ut), (0, dt.l)(this, Gt, 0)), this.uScale = ((0, dt.l)(this, xt), (0, dt.l)(this, ht, 1)), this.vScale … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L821-L822` → after: `L821-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L821-L822) · [Before (L821-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L821-L822)

```diff
-             "object" === typeof Hb && null !== Hb ? (gb = Hb.noMipmap ?? !1, Vb = Hb.invertY ?? !Bb.d, lb = Hb.samplingMode ?? bb.TRILINEAR_SAMPLINGMODE, Lb = Hb.onLoad ?? null, Ob = Hb.onError ?? null, Ub = Hb.buffer ?? null, tb = Hb.deleteBuffer ?? !1, Cb = Hb.format, Eb = Hb.m … [truncated]
-             const xb = this.RJ(),
+             "object" === typeof qt && null !== qt ? (Dt = qt.noMipmap ?? !1, Wt = qt.invertY ?? !rt.c, Qt = qt.samplingMode ?? tt.TRILINEAR_SAMPLINGMODE, Ct = qt.onLoad ?? null, Vt = qt.onError ?? null, pt = qt.buffer ?? null, It = qt.deleteBuffer ?? !1, Tt = qt.format, nt = qt.m … [truncated]
+             const Yt = this.Hx(),
```

#### 29. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L837` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L837) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L837)

```diff
-               if (this._texture.isReady) Ib.d.SetImmediate((() => Kb()));
+               if (this._texture.isReady) Jt.e.SetImmediate((() => vt()));
```

#### 30. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L858)

```diff
-             this.url && (this.releaseInternalTexture(), this.RJ().markAllMaterialsAsDirty(1, (bb => bb.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = bb), this.url = bb, this._buffer = wb, this._forcedExtension = eb, this.delayLoadState = 4;
+             this.url && (this.releaseInternalTexture(), this.Hx().markAllMaterialsAsDirty(1, (tt => tt.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = tt), this.url = tt, this._buffer = jt, this._forcedExtension = dt, this.delayLoadState = 4;
```

#### 31. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L866` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L866) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L866)

```diff
-             const bb = this.RJ();
+             const tt = this.Hx();
```

#### 32. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L869)

```diff
-             !wb && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (wb = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(wb, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
+             !jt && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (jt = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(jt, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L877-L878` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L877-L878) · [Before (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L877-L878)

```diff
-             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * bb, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
-             const wb = this.RJ();
+             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * tt, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
+             const jt = this.Hx();
```

#### 34. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L884)

```diff
-             const wb = this.RJ();
+             const jt = this.Hx();
```

#### 35. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L890)

```diff
-             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Vb.b.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Vb.b.Zero());
+             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Wt.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Wt.c.Zero());
```

#### 36. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L894)

```diff
-                 Vb.b.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
+                 Wt.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
```

#### 37. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L897` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L897) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L897)

```diff
-                 Vb.b.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+                 Wt.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
```

#### 38. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L903` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L903) · [Before (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L903)

```diff
-                 Vb.b.IdentityToRef(this._cachedReflectionTextureMatrix)
+                 Wt.c.IdentityToRef(this._cachedReflectionTextureMatrix)
```

#### 39. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L922) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L922)

```diff
-             return sb.d.Clone((() => new bb(this._texture ? this._texture.url : null, this.RJ(), wb)), this)
+             return it.e.Clone((() => new tt(this._texture ? this._texture.url : null, this.Hx(), jt)), this)
```

#### 40. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L933)

```diff
-               Mb.base64String = `data:${bb};base64,${(0,tb.h)(this._buffer)}`
+               bt.base64String = `data:${tt};base64,${(0,It.h)(this._buffer)}`
```

#### 41. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L945) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L945)

```diff
-               const bb = Ob.e.Instantiate(wb.customType).Parse(wb, Mb, eb);
+               const tt = Vt.d.Instantiate(jt.customType).Parse(jt, bt, dt);
```

#### 42. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L953` → after: `L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L953) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L953)

```diff
-               const bb = Mb.DC().getLoadedTexturesCache();
+               const tt = bt.HI().getLoadedTexturesCache();
```

#### 43. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L973)

```diff
-             return sb.d.Parse((() => {
+             return it.e.Parse((() => {
```

#### 44. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L977` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L977) · [Before (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L977)

```diff
-                 return eb._waitingRenderList = wb.renderList, eb.mirrorPlane = Ub.d.FromArray(wb.mirrorPlane), Vb(eb), eb
+                 return dt._waitingRenderList = jt.renderList, dt.mirrorPlane = pt.c.FromArray(jt.mirrorPlane), Wt(dt), dt
```

#### 45. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1048` → after: `L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1048) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1048)

```diff
-           wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], Cb = [(0, Hb.E)()], mb = [(0, Hb.E)()], hb = [(0, Hb.E)()], zb = [(0, Hb.E)()], Xb = [(0, Hb.E)()], xb = [(0, Hb.E)()], jb = [(0, Hb.E)()], Kb = [(0, Hb.E)()], rb = [(0, Hb.E)()], Rb = [(0, Hb.E)()], Db = [(0, Hb.E)()], (0, eb.i)( … [truncated]
+           jt = [(0, qt.J)()], bt = [(0, qt.J)()], Tt = [(0, qt.J)()], Rt = [(0, qt.J)()], zt = [(0, qt.J)()], lt = [(0, qt.J)()], Bt = [(0, qt.J)()], Yt = [(0, qt.J)()], Nt = [(0, qt.J)()], vt = [(0, qt.J)()], Ot = [(0, qt.J)()], St = [(0, qt.J)()], Mt = [(0, qt.J)()], (0, dt.i)( … [truncated]
```

#### 46. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1220-L1221` → after: `L1220-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1220-L1221) · [Before (L1220-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1220-L1221)

```diff
-         })(), bb.SerializeBuffers = !0, bb.ForceSerializeBuffers = !1, bb.OnTextureLoadErrorObservable = new pb.b, bb._SerializeInternalTextureUniqueId = !1, bb._CubeTextureParser = (bb, wb, Mb) => {
-           throw (0, Lb.k)("CubeTexture")
+         })(), tt.SerializeBuffers = !0, tt.ForceSerializeBuffers = !1, tt.OnTextureLoadErrorObservable = new Kt.d, tt._SerializeInternalTextureUniqueId = !1, tt._CubeTextureParser = (tt, jt, bt) => {
+           throw (0, Ct.m)("CubeTexture")
```

#### 47. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1223` → after: `L1223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1223) · [Before (L1223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1223)

```diff
-           throw (0, Lb.k)("MirrorTexture")
+           throw (0, Ct.m)("MirrorTexture")
```

#### 48. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1225` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1225) · [Before (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1225)

```diff
-           throw (0, Lb.k)("RenderTargetTexture")
+           throw (0, Ct.m)("RenderTargetTexture")
```

#### 49. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1231` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1231) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1231)

```diff
-       hb || (hb = !0, (0, lb.e)("BABYLON.Texture", mb), sb.d._TextureParser = mb.Parse)
+       zt || (zt = !0, (0, Qt.g)("BABYLON.Texture", Rt), it.e._TextureParser = Rt.Parse)
```

#### 50. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1234)

```diff
-   41693: (bb, wb, Mb) => {
+   41814: (tt, jt, bt) => {
```

#### 51. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1236` → after: `L1236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1236) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1236)

```diff
-       b: () => eb
+       d: () => dt
```

#### 52. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1255` → after: `L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1255) · [Before (L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1255)

```diff
-       twb(bb, wb) {
+       ljt(tt, jt) {
```

#### 53. `bundles/bloxd.io/chunks/js/292.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-271c977fae0bd0740d213dc2f7c683b68622f2bb6a8420f51d620bc67662ae76) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/292.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/292.js#L1259)

```diff
-         return this.twb(bb, wb)
+         return this.ljt(tt, jt)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/293.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/293.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663)

#### 1. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L4)

```diff
-   41916: (bb, wb, Mb) => {
+   42054: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L6-L7)

```diff
-       b: () => Vb,
-       d: () => gb
+       e: () => Wt,
+       i: () => Dt
```

#### 3. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L9-L11)

```diff
-     var eb = Mb(39971),
-       Hb = Mb(41697),
-       pb = Mb(41879),
+     var dt = bt(40187),
+       qt = bt(41818),
+       Kt = bt(42030),
```

#### 4. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L19)

```diff
-         this.attached[wb] ? eb.b.Warn("camera input of type " + wb + " already exists on camera") : (this.attached[wb] = bb, bb.camera = this.camera, bb.checkInputs && (this.checkInputs = this._addCheckInputs(bb.checkInputs.bind(bb))), this.attachedToElement && bb.attachControl(t … [truncated]
+         this.attached[jt] ? dt.d.Warn("camera input of type " + jt + " already exists on camera") : (this.attached[jt] = tt, tt.camera = this.camera, tt.checkInputs && (this.checkInputs = this._addCheckInputs(tt.checkInputs.bind(tt))), this.attachedToElement && tt.attachControl(t … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L45)

```diff
-           bb = !pb.c.ForceAttachControlToAlwaysPreventDefault && bb, this.attachedToElement = !0, this.noPreventDefault = bb;
+           tt = !Kt.d.ForceAttachControlToAlwaysPreventDefault && tt, this.attachedToElement = !0, this.noPreventDefault = tt;
```

#### 6. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L68)

```diff
-             eb = Hb.d.Serialize(bb);
+             dt = qt.e.Serialize(tt);
```

#### 7. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L81)

```diff
-                 pb = Hb.d.Parse((() => new Mb), eb, null);
+                 Kt = qt.e.Parse((() => new bt), dt, null);
```

#### 8. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L89)

```diff
-               const eb = Hb.d.Parse((() => new wb), bb, null);
+               const dt = qt.e.Parse((() => new jt), tt, null);
```

#### 9. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L96` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L96) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L96)

```diff
-   42805: (bb, wb, Mb) => {
+   42974: (tt, jt, bt) => {
```

#### 10. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L98)

```diff
-       e: () => mb
+       c: () => Rt
```

#### 11. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L100-L114` → after: `L100-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L100-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L100-L114) · [Before (L100-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L100-L114)

```diff
-     var eb = Mb(41675),
-       Hb = Mb(41679),
-       pb = Mb(41565),
-       Vb = Mb(38285),
-       gb = Mb(41671),
-       lb = Mb(42152),
-       Lb = Mb(38333),
-       Ib = Mb(38318),
-       Ob = Mb(41697),
-       Ub = Mb(41506),
-       tb = Mb(39971),
-       Cb = Mb(41722),
-       Eb = Mb(39148),
-       Fb = Mb(41755);
-     var Bb = Mb(41572);
+     var dt = bt(41802),
+       qt = bt(41805),
+       Kt = bt(41713),
+       Wt = bt(38548),
+       Dt = bt(41796),
+       Qt = bt(42298),
+       Ct = bt(38591),
+       Jt = bt(38578),
+       Vt = bt(41818),
+       pt = bt(41653),
+       It = bt(40187),
+       Tt = bt(41846),
+       nt = bt(39409),
+       ot = bt(41889);
+     var rt = bt(41720);
```

#### 12. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L118)

```diff
-         let wb, Mb, Lb, mb, hb, zb, Xb, xb, jb, Kb = gb.b,
+         let jt, bt, Ct, Rt, zt, lt, Bt, Yt, Nt, vt = Dt.d,
```

#### 13. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L138` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L138) · [Before (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L138)

```diff
-             const wb = this.RJ();
+             const jt = this.Hx();
```

#### 14. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L145)

```diff
-             this._rotationY = bb, this.setReflectionTextureMatrix(Vb.b.RotationY(this._rotationY))
+             this._rotationY = tt, this.setReflectionTextureMatrix(Wt.c.RotationY(this._rotationY))
```

#### 15. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L170)

```diff
-             super(wb), this._delayedOnLoad = (0, eb.m)(this, rb), this.onLoadObservable = new Ib.b, this.url = (0, eb.m)(this, Rb, void 0), this.boundingBoxPosition = ((0, eb.m)(this, Db), (0, eb.m)(this, cb, Vb.o.Zero())), this._boundingBoxSize = (0, eb.m)(this, Yb), this._rotat … [truncated]
+             super(jt), this._delayedOnLoad = (0, dt.l)(this, Ot), this.onLoadObservable = new Jt.d, this.url = (0, dt.l)(this, St, void 0), this.boundingBoxPosition = ((0, dt.l)(this, Mt), (0, dt.l)(this, Ht, Wt.o.Zero())), this._boundingBoxSize = (0, dt.l)(this, ct), this._rotat … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L177)

```diff
-             }, Bb.d.prototype._cascadeLoadFiles = function(bb, wb, Mb) {
+             }, rt.e.prototype._cascadeLoadFiles = function(tt, jt, bt) {
```

#### 17. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L182)

```diff
-             }, Bb.d.prototype._cascadeLoadImgs = function(bb, wb, Mb, eb) {
+             }, rt.e.prototype._cascadeLoadImgs = function(tt, jt, bt, dt) {
```

#### 18. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L188)

```diff
-             }, Bb.d.prototype._partialLoadImg = function(bb, wb, Mb, eb, Hb, pb) {
+             }, rt.e.prototype._partialLoadImg = function(tt, jt, bt, dt, qt, Kt) {
```

#### 19. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L191-L192)

```diff
-               const lb = (0, Eb.c)();
-               (0, Cb.o)(bb, (bb => {
+               const Qt = (0, nt.d)();
+               (0, Tt.q)(tt, (tt => {
```

#### 20. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L197)

```diff
-             }, Bb.d.prototype.createCubeTextureBase = function(bb, wb, Mb, eb) {
+             }, rt.e.prototype.createCubeTextureBase = function(tt, jt, bt, dt) {
```

#### 21. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L210` → after: `L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L210) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L210)

```diff
-               const mb = Ob || new Ub.e(this, 7);
+               const Rt = Vt || new pt.d(this, 7);
```

#### 22. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L221)

```diff
-                   mb.dispose(), pb ? pb(bb, wb) : bb && tb.b.Warn(bb)
+                   Rt.dispose(), Kt ? Kt(tt, jt) : tt && It.d.Warn(tt)
```

#### 23. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L224)

```diff
-                   bb === hb ? pb && xb(pb.status + " " + pb.statusText, Ob) : (tb.b.Warn(`Failed to load ${bb}, falling back to the ${hb}`), this.createCubeTextureBase(hb, wb, Mb, !!eb, Hb, xb, Vb, gb, lb, Lb, Ib, mb, Cb, Eb, Bb, sb))
+                   tt === zt ? Kt && Yt(Kt.status + " " + Kt.statusText, Vt) : (It.d.Warn(`Failed to load ${tt}, falling back to the ${zt}`), this.createCubeTextureBase(zt, jt, bt, !!dt, qt, Yt, Wt, Dt, Qt, Ct, Jt, Rt, Tt, nt, rt, it))
```

#### 24. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L241)

```diff
-             }), this.name = bb, this.url = bb, this._noMipmap = pb, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Vb.b.Identity(), this.coordinatesMode = lb.f.CUBIC_MODE;
+             }), this.name = tt, this.url = tt, this._noMipmap = Kt, this.hasAlpha = !1, this.isCube = !0, this._textureMatrix = Wt.c.Identity(), this.coordinatesMode = Qt.g.CUBIC_MODE;
```

#### 25. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L243)

```diff
-             null === Hb || Array.isArray(Hb) ? (this._noMipmap = pb, this._format = mb, this._createPolynomials = Xb, Mb = Hb, this._loaderOptions = Kb, this._useSRGBBuffer = qb, this._lodScale = xb, this._lodOffset = jb) : (Mb = Hb.extensions ?? null, this._noMipmap = Hb.noMipma … [truncated]
+             null === qt || Array.isArray(qt) ? (this._noMipmap = Kt, this._format = Rt, this._createPolynomials = Bt, bt = qt, this._loaderOptions = vt, this._useSRGBBuffer = gt, this._lodScale = Yt, this._lodOffset = Nt) : (bt = qt.extensions ?? null, this._noMipmap = qt.noMipma … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L278-L279` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L278-L279) · [Before (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L278-L279)

```diff
-             if (bb.isIdentity() !== this._textureMatrix.isIdentity() && this.RJ()?.markAllMaterialsAsDirty(1, (bb => -1 !== bb.getActiveTextures().indexOf(this))), this._textureMatrix = bb, !this.RJ()?.useRightHandedSystem) return;
-             const wb = Vb.j.YC[0],
+             if (tt.isIdentity() !== this._textureMatrix.isIdentity() && this.Hx()?.markAllMaterialsAsDirty(1, (tt => -1 !== tt.getActiveTextures().indexOf(this))), this._textureMatrix = tt, !this.Hx()?.useRightHandedSystem) return;
+             const jt = Wt.j.sI[0],
```

#### 27. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L281-L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L281-L282)

```diff
-               eb = Vb.j.YC[1];
-             this._textureMatrix.decompose(wb, Mb, eb), Mb.z *= -1, Mb.w *= -1, Vb.b.ComposeToRef(wb, Mb, eb, this._textureMatrixRefraction)
+               dt = Wt.j.sI[1];
+             this._textureMatrix.decompose(jt, bt, dt), bt.z *= -1, bt.w *= -1, Wt.c.ComposeToRef(jt, bt, dt, this._textureMatrixRefraction)
```

#### 28. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L285)

```diff
-             return this.RJ()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
+             return this.Hx()?.useRightHandedSystem ? this._textureMatrixRefraction : this._textureMatrix
```

#### 29. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L290)

```diff
-             const Mb = this.RJ(),
+             const bt = this.Hx(),
```

#### 30. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L294)

```diff
-                 this.onLoadObservable.notifyObservers(this), eb && (eb.dispose(), this.RJ()?.markAllMaterialsAsDirty(1)), bb && bb()
+                 this.onLoadObservable.notifyObservers(this), dt && (dt.dispose(), this.Hx()?.markAllMaterialsAsDirty(1)), tt && tt()
```

#### 31. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L300)

```diff
-                 }, wb && wb(bb, Mb), lb.f.OnTextureLoadErrorObservable.notifyObservers(this)
+                 }, jt && jt(tt, bt), Qt.g.OnTextureLoadErrorObservable.notifyObservers(this)
```

#### 32. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L302)

```diff
-             this._texture ? this._texture.isReady ? pb.d.SetImmediate((() => Hb())) : this._texture.onLoadedObservable.add((() => Hb())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, Mb, this._lodScale, this._lodOffset, bb, Vb, th … [truncated]
+             this._texture ? this._texture.isReady ? Kt.e.SetImmediate((() => qt())) : this._texture.onLoadedObservable.add((() => qt())) : (this._prefiltered ? this._texture = this._getEngine().createPrefilteredCubeTexture(this.url, bt, this._lodScale, this._lodOffset, tt, Wt, th … [truncated]
```

#### 33. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L307-L308` → after: `L307-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L307-L308) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L307-L308)

```diff
-               eb = Ob.d.Clone((() => {
-                 const Mb = new bb(this.url, this.RJ() || this._getEngine(), this._extensions, this._noMipmap, this._files);
+               dt = Vt.e.Clone((() => {
+                 const bt = new tt(this.url, this.Hx() || this._getEngine(), this._extensions, this._noMipmap, this._files);
```

#### 34. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L315)

```diff
-           wb = [(0, Hb.E)()], Mb = [(0, Hb.B)()], Lb = [(0, Hb.B)()], mb = [(0, Hb.E)("rotationY")], hb = [(0, Hb.E)("files")], zb = [(0, Hb.E)("forcedExtension")], Xb = [(0, Hb.E)("extensions")], xb = [(0, Hb.q)("textureMatrix")], jb = [(0, Hb.q)("textureMatrixRefraction")], (0, … [truncated]
+           jt = [(0, qt.J)()], bt = [(0, qt.I)()], Ct = [(0, qt.I)()], Rt = [(0, qt.J)("rotationY")], zt = [(0, qt.J)("files")], lt = [(0, qt.J)("forcedExtension")], Bt = [(0, qt.J)("extensions")], Yt = [(0, qt.s)("textureMatrix")], Nt = [(0, qt.s)("textureMatrixRefraction")], (0, … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L454` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L454) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L454)

```diff
-       const eb = Ob.d.Parse((() => {
+       const dt = Vt.e.Parse((() => {
```

#### 36. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L466)

```diff
-     hb || (hb = !0, mb.CreateFromImages = zb, mb.CreateFromPrefilteredData = Xb, mb.Parse = xb, lb.f._CubeTextureParser = xb, (0, Lb.e)("BABYLON.CubeTexture", mb))
+     zt || (zt = !0, Rt.CreateFromImages = lt, Rt.CreateFromPrefilteredData = Bt, Rt.Parse = Yt, Qt.g._CubeTextureParser = Yt, (0, Ct.g)("BABYLON.CubeTexture", Rt))
```

#### 37. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L468)

```diff
-   42847: (bb, wb, Mb) => {
+   43010: (tt, jt, bt) => {
```

#### 38. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L470)

```diff
-       e: () => Lb
+       d: () => Ct
```

#### 39. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L472-L476` → after: `L472-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L472-L476) · [Before (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L472-L476)

```diff
-     var eb = Mb(39971),
-       Hb = Mb(42152),
-       pb = Mb(41611),
-       Vb = Mb(41511),
-       gb = Mb(41506);
+     var dt = bt(40187),
+       qt = bt(42298),
+       Kt = bt(41754),
+       Wt = bt(41665),
+       Dt = bt(41653);
```

#### 40. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L478)

```diff
-     class Lb extends Hb.f {
+     class Ct extends qt.g {
```

#### 41. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L485-L486` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L485-L486) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L485-L486)

```diff
-         super(null, Ub ? Mb : Mb?.JE, Ub ? !eb : Mb, Ob, Lb, void 0, void 0, void 0, void 0, Ib), lb || (lb = !0, Vb.ThinEngine.prototype.createDynamicTexture = function(bb, wb, Mb, eb) {
-           const Hb = new gb.e(this, 4);
+         super(null, pt ? bt : bt?.xT, pt ? !dt : bt, Vt, Ct, void 0, void 0, void 0, void 0, Jt), Qt || (Qt = !0, Wt.ThinEngine.prototype.createDynamicTexture = function(tt, jt, bt, dt) {
+           const qt = new Dt.d(this, 4);
```

#### 42. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L501)

```diff
-         }), this.name = bb, this.wrapU = Hb.f.CLAMP_ADDRESSMODE, this.wrapV = Hb.f.CLAMP_ADDRESSMODE, this._generateMipMaps = eb;
+         }), this.name = tt, this.wrapU = qt.g.CLAMP_ADDRESSMODE, this.wrapV = qt.g.CLAMP_ADDRESSMODE, this._generateMipMaps = dt;
```

#### 43. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L559)

```diff
-         const bb = this.RJ();
+         const tt = this.Hx();
```

#### 44. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L566-L567` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L566-L567) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L566-L567)

```diff
-         const bb = this.RJ();
-         bb && !bb.isReady() && eb.b.Warn("The scene must be ready before serializing the dynamic texture");
+         const tt = this.Hx();
+         tt && !tt.isReady() && dt.d.Warn("The scene must be ready before serializing the dynamic texture");
```

#### 45. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L579` → after: `L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L579) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L579)

```diff
-   42822: (bb, wb, Mb) => {
+   42985: (tt, jt, bt) => {
```

#### 46. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L581)

```diff
-       d: () => Hb
+       b: () => qt
```

#### 47. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L583-L584` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L583-L584) · [Before (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L583-L584)

```diff
-     var eb = Mb(42152);
-     class Hb extends eb.f {
+     var dt = bt(42298);
+     class qt extends dt.g {
```

#### 48. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L591)

```diff
-           Lb = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : eb.f.TRILINEAR_SAMPLINGMODE,
+           Ct = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : dt.g.TRILINEAR_SAMPLINGMODE,
```

#### 49. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L595)

```diff
-         super(null, Vb, !gb, lb), this.format = pb, this._texture = Vb.DC().createRawTexture2DArray(bb, wb, Mb, Hb, pb, gb, lb, Lb, null, Ib, Ob ?? 0, Ub), this._depth = Hb, this.is2DArray = !0
+         super(null, Wt, !Dt, Qt), this.format = Kt, this._texture = Wt.HI().createRawTexture2DArray(tt, jt, bt, qt, Kt, Dt, Qt, Ct, null, Jt, Vt ?? 0, pt), this._depth = qt, this.is2DArray = !0
```

#### 50. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L608)

```diff
-   42814: (bb, wb, Mb) => {
+   42981: (tt, jt, bt) => {
```

#### 51. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L610)

```diff
-       e: () => eb.d
+       d: () => dt.e
```

#### 52. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L612-L613` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L612-L613) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L612-L613)

```diff
-     var eb = Mb(42044);
-     (0, eb.h)()
+     var dt = bt(42170);
+     (0, dt.f)()
```

#### 53. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L615` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L615) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L615)

```diff
-   41759: (bb, wb, Mb) => {
+   41896: (tt, jt, bt) => {
```

#### 54. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L617)

```diff
-       b: () => eb.g
+       c: () => dt.f
```

#### 55. `bundles/bloxd.io/chunks/js/293.js` (Changed code · before: `L619-L620` → after: `L619-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-b6d9993382b0be87aec4eeae2340495b2250028ee5b88a0a5e89d893719e2663) · [After (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/293.js#L619-L620) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/293.js#L619-L620)

```diff
-     var eb = Mb(41764);
-     (0, eb.d)()
+     var dt = bt(41904);
+     (0, dt.c)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/294.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/294.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b)

#### 1. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L4)

```diff
-   41864: (bb, wb, Mb) => {
+   42017: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L8-L14)

```diff
-     var eb = Mb(41675),
-       Hb = Mb(41679),
-       pb = Mb(38285),
-       Vb = Mb(41871),
-       gb = Mb(41916),
-       lb = Mb(41845),
-       Lb = Mb(41771);
+     var dt = bt(41802),
+       qt = bt(41805),
+       Kt = bt(38548),
+       Wt = bt(42022),
+       Dt = bt(42054),
+       Qt = bt(41992),
+       Ct = bt(41912);
```

#### 3. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L41)

```diff
-           this.keysUp = (0, eb.m)(this, Bb, [38]), this.keysUpward = ((0, eb.m)(this, sb), (0, eb.m)(this, mb, [33])), this.keysDown = ((0, eb.m)(this, hb), (0, eb.m)(this, zb, [40])), this.keysDownward = ((0, eb.m)(this, Xb), (0, eb.m)(this, xb, [34])), this.keysLeft = ((0, eb.m … [truncated]
+           this.keysUp = (0, dt.l)(this, rt, [38]), this.keysUpward = ((0, dt.l)(this, it), (0, dt.l)(this, Rt, [33])), this.keysDown = ((0, dt.l)(this, zt), (0, dt.l)(this, lt, [40])), this.keysDownward = ((0, dt.l)(this, Bt), (0, dt.l)(this, Yt, [34])), this.keysLeft = ((0, dt.l … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L44)

```diff
-           bb = Lb.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.RJ(), this._engine = this._scene.DC(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
+           tt = Ct.e.BackCompatCameraNoPreventDefault(arguments), this._onCanvasBlurObserver || (this._scene = this.camera.Hx(), this._engine = this._scene.HI(), this._onCanvasBlurObserver = this._engine.onCanvasBlurObservable.add((() => {
```

#### 5. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L49)

```diff
-               if (wb.type === lb.e.KEYDOWN) {
+               if (jt.type === Qt.d.KEYDOWN) {
```

#### 6. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L69)

```diff
-               Vb = bb._localDirection.twb(0, 0, 0);
+               Wt = tt._localDirection.ljt(0, 0, 0);
```

#### 7. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L75)

```diff
-               Vb.normalize().scaleInPlace(wb), bb.RJ().useRightHandedSystem && (Vb.z *= -1), bb.getViewMatrix().invertToRef(bb._cameraTransformMatrix), pb.o.TransformNormalToRef(Vb, bb._cameraTransformMatrix, bb._transformedDirection), bb.cameraDirection.addInPlace(bb._transforme … [truncated]
+               Wt.normalize().scaleInPlace(jt), tt.Hx().useRightHandedSystem && (Wt.z *= -1), tt.getViewMatrix().invertToRef(tt._cameraTransformMatrix), Kt.o.TransformNormalToRef(Wt, tt._cameraTransformMatrix, tt._transformedDirection), tt.cameraDirection.addInPlace(tt._transforme … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L94)

```diff
-         wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], Vb = [(0, Hb.E)()], gb = [(0, Hb.E)()], Ib = [(0, Hb.E)()], Ob = [(0, Hb.E)()], Ub = [(0, Hb.E)()], tb = [(0, Hb.E)()], Cb = [(0, Hb.E)()], Eb = [(0, Hb.E)()], Fb = [(0, Hb.E)()], (0, eb.i)(null, null, wb, {
+         jt = [(0, qt.J)()], bt = [(0, qt.J)()], Wt = [(0, qt.J)()], Dt = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], It = [(0, qt.J)()], Tt = [(0, qt.J)()], nt = [(0, qt.J)()], ot = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
```

#### 9. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L245-L247` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L245-L247) · [Before (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L245-L247)

```diff
-     gb.b.FreeCameraKeyboardMoveInput = Ib;
-     var Ob = Mb(38318),
-       Ub = Mb(41843);
+     Dt.e.FreeCameraKeyboardMoveInput = Jt;
+     var Vt = bt(38578),
+       pt = bt(41990);
```

#### 10. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L259-L260` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L259-L260) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L259-L260)

```diff
-           const eb = Mb.B5 ?? Mb.sensitivity ?? 1 / this.angularSensibility,
-             Hb = Mb.Y5 ?? Mb.sensitivity ?? 1 / this.angularSensibility;
+           const dt = bt.K3 ?? bt.sensitivity ?? 1 / this.angularSensibility,
+             qt = bt.I3 ?? bt.sensitivity ?? 1 / this.angularSensibility;
```

#### 11. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L265)

```diff
-           this.touchEnabled = bb, this.buttons = (0, eb.m)(this, pb, [0, 1, 2]), this.angularSensibility = ((0, eb.m)(this, Vb), (0, eb.m)(this, gb, 2e3)), this._pointerInput = (0, eb.m)(this, lb), this._previousPosition = null, this.onPointerMovedObservable = new Ob.b, this._all … [truncated]
+           this.touchEnabled = tt, this.buttons = (0, dt.l)(this, Kt, [0, 1, 2]), this.angularSensibility = ((0, dt.l)(this, Wt), (0, dt.l)(this, Dt, 2e3)), this._pointerInput = (0, dt.l)(this, Qt), this._previousPosition = null, this.onPointerMovedObservable = new Vt.d, this._all … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L269)

```diff
-           const wb = this.camera.DC(),
+           const jt = this.camera.HI(),
```

#### 13. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L275)

```diff
-             if (eb.type !== Ub.b.POINTERMOVE && -1 === this.buttons.indexOf(Hb.button)) return;
+             if (dt.type !== pt.d.POINTERMOVE && -1 === this.buttons.indexOf(qt.button)) return;
```

#### 14. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L277)

```diff
-             if (eb.type === Ub.b.POINTERDOWN) {
+             if (dt.type === pt.d.POINTERDOWN) {
```

#### 15. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L286)

```diff
-             } else if (eb.type === Ub.b.POINTERUP) {
+             } else if (dt.type === pt.d.POINTERUP) {
```

#### 16. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L292)

```diff
-             } else if (eb.type === Ub.b.POINTERMOVE && (this._activePointerId === Hb.pointerId || !pb))
+             } else if (dt.type === pt.d.POINTERMOVE && (this._activePointerId === qt.pointerId || !Kt))
```

#### 17. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L310)

```diff
-           }, this._observer = this.camera.RJ()._inputManager._addCameraPointerObserver(this._pointerInput, Ub.b.POINTERDOWN | Ub.b.POINTERUP | Ub.b.POINTERMOVE), Mb && (this._contextMenuBind = bb => this.onContextMenu(bb), Mb.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
+           }, this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._pointerInput, pt.d.POINTERDOWN | pt.d.POINTERUP | pt.d.POINTERMOVE), bt && (this._contextMenuBind = tt => this.onContextMenu(tt), bt.addEventListener("contextmenu", this._contextMenuBind, … [truncated]
```

#### 18. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L317-L318` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L317-L318) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L317-L318)

```diff
-             if (this.camera.RJ()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
-               const bb = this.camera.DC().getInputElement();
+             if (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._contextMenuBind) {
+               const tt = this.camera.HI().getInputElement();
```

#### 19. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L333)

```diff
-         wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], (0, eb.i)(null, null, wb, {
+         jt = [(0, qt.J)()], bt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
```

#### 20. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L367-L368` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L367-L368) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L367-L368)

```diff
-     gb.b.FreeCameraMouseInput = tb;
-     var Cb = Mb(41852);
+     Dt.e.FreeCameraMouseInput = It;
+     var Tt = bt(41999);
```

#### 21. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L379)

```diff
-           this.wheelPrecisionX = (0, eb.m)(this, Vb, 3), this.wheelPrecisionY = ((0, eb.m)(this, gb), (0, eb.m)(this, lb, 3)), this.wheelPrecisionZ = ((0, eb.m)(this, Ib), (0, eb.m)(this, tb, 3)), this.onChangedObservable = ((0, eb.m)(this, Eb), new Ob.b), this._wheelDeltaX = 0,  … [truncated]
+           this.wheelPrecisionX = (0, dt.l)(this, Wt, 3), this.wheelPrecisionY = ((0, dt.l)(this, Dt), (0, dt.l)(this, Qt, 3)), this.wheelPrecisionZ = ((0, dt.l)(this, Jt), (0, dt.l)(this, It, 3)), this.onChangedObservable = ((0, dt.l)(this, nt), new Vt.d), this._wheelDeltaX = 0,  … [truncated]
```

#### 22. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L383)

```diff
-             if (wb.type !== Ub.b.POINTERWHEEL) return;
+             if (jt.type !== pt.d.POINTERWHEEL) return;
```

#### 23. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L385` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L385) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L385)

```diff
-               eb = Mb.deltaMode === Cb.c.DOM_DELTA_LINE ? this._ffMultiplier : 1;
+               dt = bt.deltaMode === Tt.e.DOM_DELTA_LINE ? this._ffMultiplier : 1;
```

#### 24. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L387)

```diff
-           }, this._observer = this.camera.RJ()._inputManager._addCameraPointerObserver(this._wheel, Ub.b.POINTERWHEEL)
+           }, this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._wheel, pt.d.POINTERWHEEL)
```

#### 25. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L390)

```diff
-           this._observer && (this.camera.RJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
+           this._observer && (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null, this._wheel = null), this.onChangedObservable && this.onChangedObservable.clear()
```

#### 26. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L407)

```diff
-         wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], pb = [(0, Hb.E)()], (0, eb.i)(null, null, wb, {
+         jt = [(0, qt.J)()], bt = [(0, qt.J)()], Kt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
```

#### 27. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L464` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L464) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L464)

```diff
-           super(...arguments), this.camera = (0, eb.m)(this, Cb), this._moveRelative = pb.o.Zero(), this._rotateRelative = pb.o.Zero(), this._moveScene = pb.o.Zero(), this._wheelXAction = Fb.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = Fb.MoveRelative, thi … [truncated]
+           super(...arguments), this.camera = (0, dt.l)(this, Tt), this._moveRelative = Kt.o.Zero(), this._rotateRelative = Kt.o.Zero(), this._moveScene = Kt.o.Zero(), this._wheelXAction = ot.MoveRelative, this._wheelXActionCoordinate = 0, this._wheelYAction = ot.MoveRelative, thi … [truncated]
```

#### 28. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L525-L526` → after: `L525-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L525-L526) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L525-L526)

```diff
-           this._moveRelative.Jbb(0), this._rotateRelative.Jbb(0), this._moveScene.Jbb(0), this._updateCamera(), this.camera.RJ().useRightHandedSystem && (this._moveRelative.z *= -1);
-           const bb = pb.b.Zero();
+           this._moveRelative.Ett(0), this._rotateRelative.Ett(0), this._moveScene.Ett(0), this._updateCamera(), this.camera.Hx().useRightHandedSystem && (this._moveRelative.z *= -1);
+           const tt = Kt.c.Zero();
```

#### 29. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L561)

```diff
-         wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], Vb = [(0, Hb.E)()], gb = [(0, Hb.E)()], lb = [(0, Hb.E)()], Lb = [(0, Hb.E)()], Ib = [(0, Hb.E)()], Ob = [(0, Hb.E)()], Ub = [(0, Hb.E)()], (0, eb.i)(bb, null, wb, {
+         jt = [(0, qt.J)()], bt = [(0, qt.J)()], Wt = [(0, qt.J)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], Ct = [(0, qt.J)()], Jt = [(0, qt.J)()], Vt = [(0, qt.J)()], pt = [(0, qt.J)()], (0, dt.i)(tt, null, jt, {
```

#### 30. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L677)

```diff
-     gb.b.FreeCameraMouseWheelInput = Bb;
+     Dt.e.FreeCameraMouseWheelInput = rt;
```

#### 31. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L687)

```diff
-           this.allowMouse = bb, this.touchAngularSensibility = (0, eb.m)(this, Vb, 2e5), this.touchMoveSensibility = ((0, eb.m)(this, gb), (0, eb.m)(this, lb, 250)), this.singleFingerRotate = ((0, eb.m)(this, Ib), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
+           this.allowMouse = tt, this.touchAngularSensibility = (0, dt.l)(this, Wt, 2e5), this.touchMoveSensibility = ((0, dt.l)(this, Dt), (0, dt.l)(this, Qt, 250)), this.singleFingerRotate = ((0, dt.l)(this, Jt), !1), this._offsetX = null, this._offsetY = null, this._pointerPres … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L698` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L698) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L698)

```diff
-                 if (Mb.type === Ub.b.POINTERDOWN) {
+                 if (bt.type === pt.d.POINTERDOWN) {
```

#### 33. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L704)

```diff
-                 } else if (Mb.type === Ub.b.POINTERUP) {
+                 } else if (bt.type === pt.d.POINTERUP) {
```

#### 34. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L710)

```diff
-               } else if (Mb.type === Ub.b.POINTERMOVE) {
+               } else if (bt.type === pt.d.POINTERMOVE) {
```

#### 35. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L715-L716` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L715-L716) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L715-L716)

```diff
-             }), this._observer = this.camera.RJ()._inputManager._addCameraPointerObserver(this._pointerInput, Ub.b.POINTERDOWN | Ub.b.POINTERUP | Ub.b.POINTERMOVE), this._onLostFocus) {
-             const bb = this.camera.DC().getInputElement();
+             }), this._observer = this.camera.Hx()._inputManager._addCameraPointerObserver(this._pointerInput, pt.d.POINTERDOWN | pt.d.POINTERUP | pt.d.POINTERMOVE), this._onLostFocus) {
+             const tt = this.camera.HI().getInputElement();
```

#### 36. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L722-L723` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L722-L723) · [Before (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L722-L723)

```diff
-             if (this._observer && (this.camera.RJ()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
-               const bb = this.camera.DC().getInputElement();
+             if (this._observer && (this.camera.Hx()._inputManager._removeCameraPointerObserver(this._observer), this._observer = null), this._onLostFocus) {
+               const tt = this.camera.HI().getInputElement();
```

#### 37. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L745-L746` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L745-L746) · [Before (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L745-L746)

```diff
-               Hb = pb.j.YC[0];
-             Hb.twb(0, 0, wb * this._offsetY * Mb), pb.b.RotationYawPitchRollToRef(bb.rotation.y, bb.rotation.x, 0, bb._cameraRotationMatrix), pb.o.TransformCoordinatesToRef(Hb, bb._cameraRotationMatrix, Hb), bb.cameraDirection.addInPlace(Hb)
+               qt = Kt.j.sI[0];
+             qt.ljt(0, 0, jt * this._offsetY * bt), Kt.c.RotationYawPitchRollToRef(tt.rotation.y, tt.rotation.x, 0, tt._cameraRotationMatrix), Kt.o.TransformCoordinatesToRef(qt, tt._cameraRotationMatrix, qt), tt.cameraDirection.addInPlace(qt)
```

#### 38. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L757)

```diff
-         wb = [(0, Hb.E)()], Mb = [(0, Hb.E)()], (0, eb.i)(null, null, wb, {
+         jt = [(0, qt.J)()], bt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
```

#### 39. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L791-L793` → after: `L791-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L791-L793) · [Before (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L791-L793)

```diff
-     gb.b.FreeCameraTouchInput = sb;
-     var mb, hb, zb, Xb = Mb(41554);
-     class xb extends gb.d {
+     Dt.e.FreeCameraTouchInput = it;
+     var Rt, zt, lt, Bt = bt(41707);
+     class Yt extends Dt.i {
```

#### 40. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L819-L821` → after: `L819-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L819-L821) · [Before (L819-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L819-L821)

```diff
-     }(mb = xb.prototype).addDeviceOrientation ?? (mb.addDeviceOrientation = (0, Xb.h)("FreeCameraInputsManager", "addDeviceOrientation")), (hb = xb.prototype).addVirtualJoystick ?? (hb.addVirtualJoystick = (0, Xb.h)("FreeCameraInputsManager", "addVirtualJoystick")), (zb = xb.prot … [truncated]
-     var jb = Mb(41572),
-       Kb = Mb(38333);
+     }(Rt = Yt.prototype).addDeviceOrientation ?? (Rt.addDeviceOrientation = (0, Bt.j)("FreeCameraInputsManager", "addDeviceOrientation")), (zt = Yt.prototype).addVirtualJoystick ?? (zt.addVirtualJoystick = (0, Bt.j)("FreeCameraInputsManager", "addVirtualJoystick")), (lt = Yt.prot … [truncated]
+     var Nt = bt(41720),
+       vt = bt(38591);
```

#### 41. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L824)

```diff
-         let wb, Mb, gb, lb, Ib = Vb.f,
+         let jt, bt, Dt, Qt, Jt = Wt.i,
```

#### 42. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L924` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L924) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L924)

```diff
-             super(bb, wb, Mb, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), Hb = this, this.ellipsoid = (0, eb.m)(this, Ob, new pb.o(.5, 1, .5)), this.ellipsoidOffset = ((0, eb.m)(this, Ub), (0, eb.m)(this, tb, new pb.o(0, 0, 0))), this.checkCollisions = (( … [truncated]
+             super(tt, jt, bt, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3]), qt = this, this.ellipsoid = (0, dt.l)(this, Vt, new Kt.o(.5, 1, .5)), this.ellipsoidOffset = ((0, dt.l)(this, pt), (0, dt.l)(this, It, new Kt.o(0, 0, 0))), this.checkCollisions = (( … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L926)

```diff
-               Hb._newPosition.eZ(wb), Hb._newPosition.subtractToRef(Hb._oldPosition, Hb._diffPosition), Hb._diffPosition.length() > jb.d.CollisionsEpsilon && (Hb.position.addToRef(Hb._diffPosition, Hb._deferredPositionUpdate), Hb._deferOnly ? Hb._deferredUpdated = !0 : Hb.positio … [truncated]
+               qt._newPosition.Tm(jt), qt._newPosition.subtractToRef(qt._oldPosition, qt._diffPosition), qt._diffPosition.length() > Nt.e.CollisionsEpsilon && (qt.position.addToRef(qt._diffPosition, qt._deferredPositionUpdate), qt._deferOnly ? qt._deferredUpdated = !0 : qt.positio … [truncated]
```

#### 44. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L933)

```diff
-             this.inputs.detachElement(), this.cameraDirection = new pb.o(0, 0, 0), this.cameraRotation = new pb.m(0, 0)
+             this.inputs.detachElement(), this.cameraDirection = new Kt.o(0, 0, 0), this.cameraRotation = new Kt.n(0, 0)
```

#### 45. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L944` → after: `L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L944) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L944)

```diff
-             const Mb = this.RJ().collisionCoordinator;
+             const bt = this.Hx().collisionCoordinator;
```

#### 46. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L947)

```diff
-             this.applyGravity && (eb = bb.add(this.RJ().gravity)), Mb.getNewPosition(this._oldPosition, eb, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
+             this.applyGravity && (dt = tt.add(this.Hx().gravity)), bt.getNewPosition(this._oldPosition, dt, this._collider, 3, null, this._onCollisionPositionChange, this.uniqueId)
```

#### 47. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L962` → after: `L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L962) · [Before (L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L962)

```diff
-             this.checkCollisions && this.RJ().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
+             this.checkCollisions && this.Hx().collisionsEnabled ? this._collideWithWorld(this.cameraDirection) : super._updatePosition()
```

#### 48. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L972)

```diff
-           wb = [(0, Hb.B)()], Mb = [(0, Hb.B)()], gb = [(0, Hb.E)()], lb = [(0, Hb.E)()], (0, eb.i)(null, null, wb, {
+           jt = [(0, qt.I)()], bt = [(0, qt.I)()], Dt = [(0, qt.J)()], Qt = [(0, qt.J)()], (0, dt.i)(null, null, jt, {
```

#### 49. `bundles/bloxd.io/chunks/js/294.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090bR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-79e094299a1128ead5ddf0a9cced07c05cc045d69301c1307fc44cfc3d9c090b) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/294.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/294.js#L1033)

```diff
-     Rb || (Rb = !0, (0, Kb.e)("BABYLON.FreeCamera", rb))
+     St || (St = !0, (0, vt.g)("BABYLON.FreeCamera", Ot))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/295.js` (welxxc.ffac0572 → 2ftl9.b431fc5e)

- **File**: `bundles/bloxd.io/chunks/js/295.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617)

#### 1. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L4)

```diff
-   41931: (bb, wb, Mb) => {
+   42073: (tt, jt, bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L6)

```diff
-       d: () => Ub
+       c: () => pt
```

#### 3. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L8-L16` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L8-L16) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L8-L16)

```diff
-     var eb = Mb(41675),
-       Hb = Mb(41679),
-       pb = Mb(38285),
-       Vb = Mb(38406),
-       gb = Mb(41886),
-       lb = Mb(41806),
-       Lb = Mb(38333),
-       Ib = Mb(41858),
-       Ob = Mb(41697);
+     var dt = bt(41802),
+       qt = bt(41805),
+       Kt = bt(38548),
+       Wt = bt(38663),
+       Dt = bt(42037),
+       Qt = bt(41940),
+       Ct = bt(38591),
+       Jt = bt(42014),
+       Vt = bt(41818);
```

#### 4. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L19)

```diff
-       let Mb, Ub, tb, Cb, Eb, Fb, Bb, sb, mb, hb, zb, Xb, xb, jb = gb.d,
+       let bt, pt, It, Tt, nt, ot, rt, it, Rt, zt, lt, Bt, Yt, Nt = Dt.b,
```

#### 5. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L61)

```diff
-           return (0, eb.b)(this, wb, "f")
+           return (0, dt.c)(this, jt, "f")
```

#### 6. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L64)

```diff
-           (0, eb.f)(this, wb, bb, "f")
+           (0, dt.e)(this, jt, tt, "f")
```

#### 7. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L109)

```diff
-           super(Mb, Hb, !1), this.diffuse = ((0, eb.m)(this, Kb), (0, eb.m)(this, rb, new Vb.e(1, 1, 1))), this.specular = ((0, eb.m)(this, Rb), (0, eb.m)(this, Db, new Vb.e(1, 1, 1))), this.falloffType = ((0, eb.m)(this, cb), (0, eb.m)(this, Yb, bb.FALLOFF_DEFAULT)), this.intens … [truncated]
+           super(bt, qt, !1), this.diffuse = ((0, dt.l)(this, vt), (0, dt.l)(this, Ot, new Wt.b(1, 1, 1))), this.specular = ((0, dt.l)(this, St), (0, dt.l)(this, Mt, new Wt.b(1, 1, 1))), this.falloffType = ((0, dt.l)(this, Ht), (0, dt.l)(this, ct, tt.FALLOFF_DEFAULT)), this.intens … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L121` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L121) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L121)

```diff
-             this.transferToEffect(Mb, pb), this.diffuse.scaleToRef(bb, Vb.k.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Vb.k.Color3[0], this.range, pb), eb && (this.specular.scaleToRef(bb, Vb.k.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Vb.k. … [truncated]
+             this.transferToEffect(bt, Kt), this.diffuse.scaleToRef(tt, Wt.i.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Wt.i.Color3[0], this.range, Kt), dt && (this.specular.scaleToRef(tt, Wt.i.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Wt.i. … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L139)

```diff
-           super._syncParentEnabledState(), this.RD() || this._resyncMeshes()
+           super._syncParentEnabledState(), this.bM() || this._resyncMeshes()
```

#### 10. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L142)

```diff
-           super.Bx(bb), this._resyncMeshes()
+           super.TY(tt), this._resyncMeshes()
```

#### 11. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L166)

```diff
-           if (this.RJ().stopAnimation(this), this._parentContainer) {
+           if (this.Hx().stopAnimation(this), this._parentContainer) {
```

#### 12. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L170-L171` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L170-L171) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L170-L171)

```diff
-           for (const Mb of this.RJ().meshes) Mb._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.RJ().removeLight(this), super.dispose(bb, wb)
+           for (const bt of this.Hx().meshes) bt._removeLightSource(this, !0);
+           this._uniformBuffer.dispose(), this.Hx().removeLight(this), super.dispose(tt, jt)
```

#### 13. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L181)

```diff
-           const eb = bb.GetConstructorFromName(this.getTypeID(), wb, this.RJ());
+           const dt = tt.GetConstructorFromName(this.getTypeID(), jt, this.Hx());
```

#### 14. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L183-L184` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L183-L184) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L183-L184)

```diff
-           const Hb = Ob.d.Clone(eb, this);
-           return wb && (Hb.name = wb), Mb && (Hb.parent = Mb), Hb.Bx(this.isEnabled()), this.onClonedObservable.notifyObservers(Hb), Hb
+           const qt = Vt.e.Clone(dt, this);
+           return jt && (qt.name = jt), bt && (qt.parent = bt), qt.TY(this.isEnabled()), this.onClonedObservable.notifyObservers(qt), qt
```

#### 15. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L187)

```diff
-           const bb = Ob.d.Serialize(this);
+           const tt = Vt.e.Serialize(this);
```

#### 16. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L196` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L196) · [Before (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L196)

```diff
-           return Ob.d.AppendSerializedAnimations(this, bb), bb.gF = this.serializeAnimationRanges(), bb.isEnabled = this.isEnabled(), bb
+           return Vt.e.AppendSerializedAnimations(this, tt), tt.Dn = this.serializeAnimationRanges(), tt.isEnabled = this.isEnabled(), tt
```

#### 17. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L199)

```diff
-           const eb = gb.d.Construct("Light_Type_" + bb, wb, Mb);
+           const dt = Dt.b.Construct("Light_Type_" + tt, jt, bt);
```

#### 18. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L206)

```diff
-           const pb = Ob.d.Parse(Hb, wb, Mb, eb);
+           const Kt = Vt.e.Parse(qt, jt, bt, dt);
```

#### 19. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L213)

```diff
-             gb.d.ParseAnimationRanges(pb, wb, Mb)
+             Dt.b.ParseAnimationRanges(Kt, jt, bt)
```

#### 20. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L215` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L215) · [Before (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L215)

```diff
-           return wb.autoAnimate && Mb.beginAnimation(pb, wb.autoAnimateFrom, wb.autoAnimateTo, wb.autoAnimateLoop, wb.autoAnimateSpeed || 1), void 0 !== wb.isEnabled && pb.Bx(wb.isEnabled), pb._onParsed(wb, Mb, eb), pb
+           return jt.autoAnimate && bt.beginAnimation(Kt, jt.autoAnimateFrom, jt.autoAnimateTo, jt.autoAnimateLoop, jt.autoAnimateSpeed || 1), void 0 !== jt.isEnabled && Kt.TY(jt.isEnabled), Kt._onParsed(jt, bt, dt), Kt
```

#### 21. `bundles/bloxd.io/chunks/js/295.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/6a2751084cb5cd803683539a15fc0eafdae598f2...build/bloxd.io/2ftl9.b431fc5e#diff-50b1537f921d88f9387ff3ebef55c551c3f6e0805eb07efd3ba65a0bc6593617) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2ftl9.b431fc5e/bundles/bloxd.io/chunks/js/295.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/6a2751084cb5cd803683539a15fc0eafdae598f2/bundles/bloxd.io/chunks/js/295.js#L252)

```diff
-             for (const bb of this.RJ().meshes) bb._resyncLightSource(this)
+             for (const tt of this.Hx().meshes) tt._resyncLightSource(this)
```
