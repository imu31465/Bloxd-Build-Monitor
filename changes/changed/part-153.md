# Changed — Bundle Modifications Report (Part 153 / 168)

- **Updated at**: `2026-12-01T10:41 JST`
- **Part**: `153 / 168` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 152](part-152.md) · [Part 154 →](part-154.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (qj933q.ae719458 → 2goem.1258214c · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (181 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2331-L2334` → after: `L2331-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2331-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2331-L2334) · [Before (L2331-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2331-L2334)

```diff
-             maxFps: null !== (Qs = ps("replayMaxFps")) && void 0 !== Qs ? Qs : Ks.maxFps,
-             maxMacroblocks: null !== (fs = ps("replayMaxMacroblocks")) && void 0 !== fs ? fs : Ks.maxMacroblocks,
-             captureBudgetMsPerSecond: null !== (Ts = ps("replayCaptureBudgetMs")) && void 0 !== Ts ? Ts : Ks.captureBudgetMsPerSecond,
-             captureFrameCostFloorMs: null !== (ws = ps("replayCaptureCostFloorMs")) && void 0 !== ws ? ws : Ks.captureFrameCostFloorMs,
+             maxFps: null !== (Hx = sx("replayMaxFps")) && void 0 !== Hx ? Hx : cx.maxFps,
+             maxMacroblocks: null !== (Ox = sx("replayMaxMacroblocks")) && void 0 !== Ox ? Ox : cx.maxMacroblocks,
+             captureBudgetMsPerSecond: null !== (rx = sx("replayCaptureBudgetMs")) && void 0 !== rx ? rx : cx.captureBudgetMsPerSecond,
+             captureFrameCostFloorMs: null !== (Kx = sx("replayCaptureCostFloorMs")) && void 0 !== Kx ? Kx : cx.captureFrameCostFloorMs,
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2338` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2338) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2338)

```diff
-             skipLowMemoryDevices: null !== Fs && void 0 !== Fs ? Fs : Ks.skipLowMemoryDevices
+             skipLowMemoryDevices: null !== tx && void 0 !== tx ? tx : cx.skipLowMemoryDevices
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2344-L2345` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2344-L2345) · [Before (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2344-L2345)

```diff
-         const Us = (0, Qf.b)(this.videoConfig);
-         (0, xQ.k)("recorded" === Us ? "video" : "dom_only", ss), this.manifest = new sQ(ss.recordingId, ss.uploadToken, !Qs.dryRun, {
+         const Dx = (0, vH.e)(this.videoConfig);
+         (0, nH.m)("recorded" === Dx ? "video" : "dom_only", xx), this.manifest = new yx(xx.recordingId, xx.uploadToken, !Hx.dryRun, {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358)

```diff
-             if ("videoSegments" === Qs) null === (Ts = this.video.uploads) || void 0 === Ts || Ts.listed(fs.sequence, null !== (ws = fs.parts) && void 0 !== ws ? ws : null);
+             if ("videoSegments" === Hx) null === (rx = this.video.uploads) || void 0 === rx || rx.listed(Ox.sequence, null !== (Kx = Ox.parts) && void 0 !== Kx ? Kx : null);
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2367` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2367) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2367)

```diff
-         }), !Qs.dryRun && RQ.e.supported && (this.journal = new DQ(new RQ.e, ss, this.manifest.contents, (0, Zs.c)())), this.debug = function() {
+         }), !Hx.dryRun && ZH.b.supported && (this.journal = new rH(new ZH.b, xx, this.manifest.contents, (0, ux.b)())), this.debug = function() {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387)

```diff
-             this.debug.uploadedBytesByKind[ss.kind] = (null !== (fs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== fs ? fs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, Qs, ss.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[xx.kind] = (null !== (Ox = this.debug.uploadedBytesByKind[xx.kind]) && void 0 !== Ox ? Ox : 0) + xx.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(xx.meta, Hx, xx.bytes), this.pageExi … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2391` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2391) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2391)

```diff
-             if (console.warn(`Session replay dropped a ${ss.kind} segment: ${Qs}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Ts = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${xx.kind} segment: ${Hx}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === xx.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (rx = this.video.uplo … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402)

```diff
-             this.stop(`uploads refused: ${ss}`)
+             this.stop(`uploads refused: ${xx}`)
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438)

```diff
-             logStats: !0 === rs.k.getItem("replayLogStats")
+             logStats: !0 === Mx.g.getItem("replayLogStats")
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2446` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446)

```diff
-           const Qs = null !== (ss = (0, us.g)() ? ts.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : rs.k.getItem("replayPostHogHost");
+           const Hx = null !== (xx = (0, Qx.c)() ? bx.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== xx ? xx : Mx.g.getItem("replayPostHogHost");
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2452` → after: `L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2452) · [Before (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2452)

```diff
-         if (this.ownFpsMonitor = null === Hs ? new ff.c({
+         if (this.ownFpsMonitor = null === ox ? new xO.d({
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2459` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2459) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2459)

```diff
-           }) : null, ls.k.subscribe("sessionReplayLowFps", (ss => {
+           }) : null, Jx.j.subscribe("sessionReplayLowFps", (xx => {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2464` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2464) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2464)

```diff
-           })), ls.k.subscribe("sessionReplayStayProgress", (ss => {
+           })), Jx.j.subscribe("sessionReplayStayProgress", (xx => {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2466` → after: `L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2466) · [Before (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2466)

```diff
-           })), ls.k.subscribe("sessionReplayGameQuit", (ss => {
+           })), Jx.j.subscribe("sessionReplayGameQuit", (xx => {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472)

```diff
-           })), null !== Qs.currentGame && (this.listStay(Qs.currentGame), ls.k.oU("sessionReplayStayOpened", Qs.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Hs) {
+           })), null !== Hx.currentGame && (this.listStay(Hx.currentGame), Jx.j.ao("sessionReplayStayOpened", Hx.currentGame.gameNameWithVariation)), this.start(xx.expiresAtMs), this.dom = null, null !== ox) {
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2476-L2477` → after: `L2476-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2476-L2477) · [Before (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2476-L2477)

```diff
-           }, this.journal, new hs.e);
-           this.dom = fs, (0, qQ.e)({
+           }, this.journal, new Fx.d);
+           this.dom = Ox, (0, lH.d)({
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2490` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2490) · [Before (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2490)

```diff
-         return null !== (ss = null === (Qs = this.videoConfig) || void 0 === Qs ? void 0 : Qs.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
+         return null !== (xx = null === (Hx = this.videoConfig) || void 0 === Hx ? void 0 : Hx.manifestIntervalMs) && void 0 !== xx ? xx : 3e4
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2500` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2500) · [Before (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2500)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Qs ? fs : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Hx ? Ox : {
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2508` → after: `L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2508) · [Before (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2508)

```diff
-         }), this.flushTelemetry(), this.listStay(ss), ls.k.oU("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(xx), Jx.j.ao("sessionReplayStayOpened", xx.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2530` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2530) · [Before (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2530)

```diff
-         }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(Qs), this.telemetry.attach((0, XQ.b)(), (() => {
+         }), Math.max(0, xx - Date.now() - 6e4))), this.pageExit.listen(Hx), this.telemetry.attach((0, BH.e)(), (() => {
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2535)

```diff
-           (0, WQ.d)(ss) && this.manifest.flagCurrentGame("hadError")
+           (0, wH.c)(xx) && this.manifest.flagCurrentGame("hadError")
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2539` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2539) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2539)

```diff
-         (0, Qf.c)((() => {
+         (0, vH.i)((() => {
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2546` → after: `L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2546) · [Before (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2546)

```diff
-           console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${xx}`), this.debug.stoppedReason = xx, this.lifetime.abort();
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2548` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2548) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2548)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, qQ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (Qs = this.dom) || void 0 === Qs || Qs.cut(), null === (fs = this.dom) || void 0 === fs || fs.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, lH.j)(), this.telemetry.stop(), this.flushTelemetry(), null === (Hx = this.dom) || void 0 === Hx || Hx.cut(), null === (Ox = this.dom) || void 0 === Ox || Ox.close(), this.video.endVideo(), this … [truncated]
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2559` → after: `L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2559) · [Before (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2559)

```diff
-           canvas: null !== (ss = fs.backing) && void 0 !== ss ? ss : fs.canvas,
+           canvas: null !== (xx = Ox.backing) && void 0 !== xx ? xx : Ox.canvas,
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2622` → after: `L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2622) · [Before (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2622)

```diff
-   35707: (ss, Qs, fs) => {
+   35963: (xx, Hx, Ox) => {
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2624-L2625` → after: `L2624-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2624-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2624-L2626) · [Before (L2624-L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2624-L2625)

```diff
-       d: () => Ts,
-       e: () => ws,
+       b: () => rx,
+       f: () => Kx,
+       g: () => Jx,
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2627-L2628` → after: `L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2628) · [Before (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2627-L2628)

```diff
-       j: () => Ds,
-       n: () => Ks
+       k: () => cx
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2636` → after: `L2636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2636) · [Before (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2636)

```diff
-   35698: (ss, Qs, fs) => {
+   35957: (xx, Hx, Ox) => {
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2641` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2641) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2641)

```diff
-       h: () => ls,
+       j: () => Jx,
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2645` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645)

```diff
-       q: () => Hs
+       r: () => ox
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647)

```diff
-     var Ts = fs(35707);
+     var rx = Ox(35963);
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2652)

```diff
-       Fs = Ts.d,
+       tx = rx.b,
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-   7664: (ss, Qs, fs) => {
+   7829: (xx, Hx, Ox) => {
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2662-L2663` → after: `L2662-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2662-L2663) · [Before (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2662-L2663)

```diff
-       e: () => Zs,
-       h: () => Ls
+       b: () => ux,
+       c: () => dx
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665)

```diff
-     var Ts = fs(7671);
+     var rx = Ox(7833);
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2674` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2674) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2674)

```diff
-       as = 5,
+       ix = 5,
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2711` → after: `L2711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2711) · [Before (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2711)

```diff
-         fs.setUint8(Ts, vs), fs.setUint32(Ts + 1, this.timeUnits(ss), !0), fs.setUint16(Ts + 5, hs(Qs.backingWidth), !0), fs.setUint16(Ts + 7, hs(Qs.backingHeight), !0), fs.setUint16(Ts + 9, hs(Qs.cssWidth), !0), fs.setUint16(Ts + 11, hs(Qs.cssHeight), !0), fs.setUint16(Ts + 13,  … [truncated]
+         Ox.setUint8(rx, Sx), Ox.setUint32(rx + 1, this.timeUnits(xx), !0), Ox.setUint16(rx + 5, Fx(Hx.backingWidth), !0), Ox.setUint16(rx + 7, Fx(Hx.backingHeight), !0), Ox.setUint16(rx + 9, Fx(Hx.cssWidth), !0), Ox.setUint16(rx + 11, Fx(Hx.cssHeight), !0), Ox.setUint16(rx + 13,  … [truncated]
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726)

```diff
-         this.view.setUint8(Ds, as), this.view.setUint32(Ds + 1, this.timeUnits(ss), !0), this.view.setUint8(Ds + 5, Qs), this.view.setUint8(Ds + 6, (fs ? es : 0) | (Ts ? ns : 0) | (ws ? Ns : 0)), this.length += ys
+         this.view.setUint8(hx, ix), this.view.setUint32(hx + 1, this.timeUnits(xx), !0), this.view.setUint8(hx + 5, Hx), this.view.setUint8(hx + 6, (Ox ? fx : 0) | (rx ? Tx : 0) | (Kx ? ax : 0)), this.length += Ax
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-       if (fs < Ks || fs > Ds || Qs.getUint32(0, !0) !== ws) throw new Error(`Not a version ${Ks}-${Ds} replay telemetry chunk`);
+       if (Ox < cx || Ox > hx || Hx.getUint32(0, !0) !== Kx) throw new Error(`Not a version ${cx}-${hx} replay telemetry chunk`);
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2778) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2778)

```diff
-             renderer: null !== (ts = Cs[Qs.getUint8(ds + 15)]) && void 0 !== ts ? ts : "unknown",
+             renderer: null !== (bx = Wx[Hx.getUint8(Gx + 15)]) && void 0 !== bx ? bx : "unknown",
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2787` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2787) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2787)

```diff
-             event: null !== (rs = ks[Qs.getUint8(ds + 5)]) && void 0 !== rs ? rs : "none"
+             event: null !== (Mx = Yx[Hx.getUint8(Gx + 5)]) && void 0 !== Mx ? Mx : "none"
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2794` → after: `L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2794) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2794)

```diff
-           if (ss !== as || !Zs.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${ds}`);
+           if (xx !== ix || !ux.inputRecorded) throw new Error(`Unknown replay telemetry record type ${xx} at byte ${Gx}`);
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2800` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2800) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2800)

```diff
-               code: null !== (us = Ts.d[Qs.getUint8(ds + 5)]) && void 0 !== us ? us : Ts.d[0],
+               code: null !== (Qx = rx.d[Hx.getUint8(Gx + 5)]) && void 0 !== Qx ? Qx : rx.d[0],
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2811` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2811) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2811)

```diff
-   37890: ss => {
+   38213: xx => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   41940: (ss, Qs, fs) => {
+   42255: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var Ts = fs(41845),
-       ws = fs(34),
-       Ds = fs(41835),
-       Ks = fs(41813),
-       ls = fs(41838),
-       Fs = fs(1284);
+     var rx = Ox(42186),
+       Kx = Ox(29),
+       hx = Ox(42175),
+       cx = Ox(42158),
+       Jx = Ox(42177),
+       tx = Ox(1379);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         ws = (0, Fs.r)(vs),
-         Ds = void 0 === fs ? ws : (0, Fs.j)([fs, ws]);
+         Kx = (0, tx.s)(Sx),
+         hx = void 0 === Ox ? Kx : (0, tx.k)([Ox, Kx]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!Qs.ok) throw new Error(`HTTP ${Qs.status}`);
+         if (!Hx.ok) throw new Error(`HTTP ${Hx.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43-L49` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43-L49) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43-L49)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${Qs}; uploading it from the journal.`, ls), null
-       }
-     }
-     var Hs = fs(41876),
-       as = fs(41905),
-       Bs = fs(5763),
-       Os = fs(41881);
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${Hx}; uploading it from the journal.`, Jx), null
+       }
+     }
+     var ox = Ox(42202),
+       ix = Ox(42232),
+       Xx = Ox(5801),
+       Ix = Ox(42208);
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L61)

```diff
-         return console.warn(`Session replay couldn't mux late ${Ts} segment ${ws}; skipping it.`, ls), "refused"
+         return console.warn(`Session replay couldn't mux late ${rx} segment ${Kx}; skipping it.`, Jx), "refused"
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L73)

```diff
-         return "rejected" in ls ? (console.warn(`Session replay late ${Ts} segment ${ws} refused: ${ls.reason}`), ls.retryable ? "retryLater" : "refused") : (await fs.put(ls.uploadUrl, Ks, Ds, ls.ifNoneMatch), "uploaded")
+         return "rejected" in Jx ? (console.warn(`Session replay late ${rx} segment ${Kx} refused: ${Jx.reason}`), Jx.retryable ? "retryLater" : "refused") : (await Ox.put(Jx.uploadUrl, cx, hx, Jx.ifNoneMatch), "uploaded")
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L75)

```diff
-         return console.warn(`Session replay late ${Ts} segment ${ws} upload failed; trying again later.`, ls), "retryLater"
+         return console.warn(`Session replay late ${rx} segment ${Kx} upload failed; trying again later.`, Jx), "retryLater"
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L81)

```diff
-         Ds = (null !== (Ts = fs.domSegments) && void 0 !== Ts ? Ts : []).filter((ss => ss.endMs <= ws));
+         hx = (null !== (rx = Ox.domSegments) && void 0 !== rx ? rx : []).filter((xx => xx.endMs <= Kx));
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L83)

```diff
-       for (const Ks of (0, Os.g)({
+       for (const cx of (0, Ix.e)({
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L94-L98` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L94-L98) · [Before (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L94-L98)

```diff
-     var ys = fs(41945),
-       es = fs(41959),
-       ns = fs(42013),
-       Ns = fs(42051),
-       cs = fs(42029);
+     var Ax = Ox(42257),
+       fx = Ox(42272),
+       Tx = Ox(42321),
+       ax = Ox(42350),
+       Px = Ox(42329);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106)

```diff
-           format: new es.f({
+           format: new fx.j({
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L116-L117)

```diff
-           target: new ns.d
-         }), this.source = new Ns.g(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new Tx.e
+         }), this.source = new ax.k(xx), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L141)

```diff
-           endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (xx = this.addingTimestampUs) && void 0 !== xx ? xx : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L152)

```diff
-     fs(41867);
+     Ox(42198);
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L193)

```diff
-       return void 0 !== ws && (null === fs || ws.partsLanded > fs.partsLanded) ? ws : fs
+       return void 0 !== Kx && (null === Ox || Kx.partsLanded > Ox.partsLanded) ? Kx : Ox
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L233)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${vs} in time; uploading it from the journal.`, ls), Qs = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${Sx} in time; uploading it from the journal.`, Jx), Hx = null
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L242)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${Qs.recordingId}; trying again later.`, ys), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${Hx.recordingId}; trying again later.`, Ax), {
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L262)

```diff
-             return null === fs ? ss : Math.max(ss, fs + 1)
+             return null === Ox ? xx : Math.max(xx, Ox + 1)
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L274-L275` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L274-L275) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L274-L275)

```diff
-                 as = null === (ws = ss.joined) || void 0 === ws ? void 0 : ws.get(ls.segmentId),
-                 Bs = null !== Fs && void 0 !== as ? {
+                 ix = null === (Kx = xx.joined) || void 0 === Kx ? void 0 : Kx.get(Jx.segmentId),
+                 Xx = null !== tx && void 0 !== ix ? {
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L277)

```diff
-                   ...as.meta
+                   ...ix.meta
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L285)

```diff
-                 Os = null !== (Ds = null !== (Ks = null === as || void 0 === as ? void 0 : as.completeUntilUs) && void 0 !== Ks ? Ks : null === Hs || void 0 === Hs ? void 0 : Hs.completeUntilUs) && void 0 !== Ds ? Ds : null,
+                 Ix = null !== (hx = null !== (cx = null === ix || void 0 === ix ? void 0 : ix.completeUntilUs) && void 0 !== cx ? cx : null === ox || void 0 === ox ? void 0 : ox.completeUntilUs) && void 0 !== hx ? hx : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L294)

```diff
-                 }(null === Os ? Us : Us.filter((ss => ss.timestampUs >= Os))),
+                 }(null === Ix ? Dx : Dx.filter((xx => xx.timestampUs >= Ix))),
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L319)

```diff
-           }), null !== (fs = Qs.nextDomSequence) && void 0 !== fs ? fs : 0);
+           }), null !== (Ox = Hx.nextDomSequence) && void 0 !== Ox ? Ox : 0);
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L344)

```diff
-       const as = async ws => {
+       const ix = async Kx => {
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L355)

```diff
-               Ts = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.sequence) && void 0 !== Ds ? Ds : vs.nextSequence;
+               rx = null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.sequence) && void 0 !== hx ? hx : Sx.nextSequence;
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L362)

```diff
-             console.warn(`Session replay couldn't drop what it sent of ${Qs.recordingId} from its journal.`, ys)
+             console.warn(`Session replay couldn't drop what it sent of ${Hx.recordingId} from its journal.`, Ax)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L388)

```diff
-             if ("retryLater" === Ts) return await as(Ts);
+             if ("retryLater" === rx) return await ix(rx);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L403)

```diff
-         if ("retryLater" === Ts) return await as(Ts);
+         if ("retryLater" === rx) return await ix(rx);
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L423)

```diff
-         if ("retryLater" === Ts) return await as(Ts);
+         if ("retryLater" === rx) return await ix(rx);
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L443)

```diff
-         if ("retryLater" === ws) return await as(ws);
+         if ("retryLater" === Kx) return await ix(Kx);
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L467)

```diff
-       return Ts.size > 0 ? await as("retryLater") : ls() ? {
+       return rx.size > 0 ? await ix("retryLater") : Jx() ? {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L475-L476` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L475-L476) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L475-L476)

```diff
-     var Is = fs(41855),
-       ps = fs(41889);
+     var mx = Ox(42192),
+       sx = Ox(42215);
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L479-L480) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L479-L480)

```diff
-       if (!as.e.supported || void 0 === ss) return;
-       const Qs = new as.e,
+       if (!ix.b.supported || void 0 === xx) return;
+       const Hx = new ix.b,
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L482)

```diff
-         Fs = new Ds.e,
+         tx = new hx.d,
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L505)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Ts.recordingId}; forgetting it.`, fs), ws = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${rx.recordingId}; forgetting it.`, Ox), Kx = {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L517)

```diff
-               console.warn(`Session replay couldn't forget ${Ts.recordingId}'s journal.`, fs)
+               console.warn(`Session replay couldn't forget ${rx.recordingId}'s journal.`, Ox)
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L526)

```diff
-             return new ps.d((null !== (Qs = ss.endpoints) && void 0 !== Qs ? Qs : (0, ls.c)()).segmentUploadUrl, {
+             return new sx.f((null !== (Hx = xx.endpoints) && void 0 !== Hx ? Hx : (0, Jx.b)()).segmentUploadUrl, {
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L532)

```diff
-             return (0, Hs.d)((null !== (fs = ss.endpoints) && void 0 !== fs ? fs : (0, ls.c)()).manifestUrl, Qs)
+             return (0, ox.d)((null !== (Ox = xx.endpoints) && void 0 !== Ox ? Ox : (0, Jx.b)()).manifestUrl, Hx)
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L535)

```diff
-             await ss.request((0, Bs.r)(Qs), {
+             await xx.request((0, Xx.t)(Hx), {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L542)

```diff
-           packDom: ss => Fs.pack(ss).catch((() => (0, Ks.e)(ss))),
+           packDom: xx => tx.pack(xx).catch((() => (0, cx.b)(xx))),
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L547)

```diff
-             return null !== (Qs = ss.lateUploadUntilMs) && void 0 !== Qs ? Qs : ss.expiresAtMs + Ts.c
+             return null !== (Hx = xx.lateUploadUntilMs) && void 0 !== Hx ? Hx : xx.expiresAtMs + rx.b
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L553-L554) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L553-L554)

```diff
-       for (const Ts of vs) "live" !== Ts.outcome && console.info(`Session replay: ${Ts.outcome} what an earlier page load left of ${Ts.recordingId} (${Ts.videoSegments} video, ${Ts.telemetrySegments} telemetry, ${Ts.domSegments} page recording).`);
-       0 === (await Qs.listRecordings()).length && ws.k.removeItem(Bs.k)
+       for (const rx of Sx) "live" !== rx.outcome && console.info(`Session replay: ${rx.outcome} what an earlier page load left of ${rx.recordingId} (${rx.videoSegments} video, ${rx.telemetrySegments} telemetry, ${rx.domSegments} page recording).`);
+       0 === (await Hx.listRecordings()).length && Kx.g.removeItem(Xx.o)
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557)

```diff
-   42022: () => {}
+   42327: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   55477: (ss, Qs, fs) => {
+   56048: (xx, Hx, Ox) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   55459: (ss, Qs, fs) => {
+   56027: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var Ts = fs(1272),
-       ws = fs(34),
-       Ds = fs(55441);
+     var rx = Ox(1373),
+       Kx = Ox(29),
+       hx = Ox(56018);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const fs = new Ds.c({
-         store: ws.g,
+       const Ox = new hx.b({
+         store: Kx.e,
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const Qs = await fetch(`${Ts.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
+           const Hx = await fetch(`${rx.clientSideServerUrls.texturePackUrl}/${xx}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!Qs.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${Qs.status}`);
+           if (!Hx.ok) throw new Error(`fetching texture pack ${xx} answered HTTP ${Hx.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, Ds.f)(fs), fs
+       return (0, hx.c)(Ox), Ox
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   35859: (ss, Qs, fs) => {
+   36135: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6)

```diff
-       announceStoredTexturePack: () => ws.b,
+       announceStoredTexturePack: () => Kx.c,
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var Ts = fs(35865),
-       ws = fs(35872)
+     var rx = Ox(36141),
+       Kx = Ox(36148)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   35872: (ss, Qs, fs) => {
+   36148: (xx, Hx, Ox) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       b: () => ws,
-       f: () => Ds
+       c: () => Kx,
+       e: () => hx
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var Ts = fs(4712);
+     var rx = Ox(4764);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const Qs = new BroadcastChannel(Ts.l);
+         const Hx = new BroadcastChannel(rx.o);
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof Qs ? Qs : null
+       return "string" === typeof Hx ? Hx : null
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   35865: (ss, Qs, fs) => {
+   36141: (xx, Hx, Ox) => {
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40)

```diff
-       c: () => Ks,
+       d: () => cx,
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var Ts = fs(4712);
+     var rx = Ox(4764);
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const Ds = Ks(await ss.getItem(Ts.h, Qs));
+       const hx = cx(await xx.getItem(rx.i, Hx));
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const ls = await ss.getItem(Ts.i, Qs);
+       const Jx = await xx.getItem(rx.m, Hx);
```

#### 14. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([ss.removeItem(Ts.h), ss.removeItem(Ts.i)])
+         await Promise.all([xx.removeItem(rx.i), xx.removeItem(rx.m)])
```

#### 15. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof ls ? ls : null
+         source: "string" === typeof Jx ? Jx : null
```

#### 16. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, Ts.u)() ? Promise.resolve(null) : ws(ss, !1, (ss => {
+       return (0, rx.v)() ? Promise.resolve(null) : Kx(xx, !1, (xx => {
```

#### 17. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), Ts.u)
+       }), rx.v)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (qj933q.ae719458 → 2goem.1258214c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (980 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4-L43` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4-L43)

```diff
-   52443: (ss, Qs, fs) => {
-     var Ts = {
-       "./bedwars/bedwarsClient": [41333, 9],
-       "./bridgeBattle/bridgeBattleClient": [41341, 10],
-       "./buildAFactory2/buildAFactory2Client": [40497, 90, 87, 88, 265, 281, 11],
-       "./classic/classicClient": [41348, 12],
-       "./classic/smp2/smp2Client": [41356, 13],
-       "./clutch/clutchClient": [41376, 14],
-       "./containmentBreach/containmentBreachClient": [41382, 15],
-       "./cooking/cookingClient": [41478, 16],
-       "./defusal/defusalClient": [41483, 17],
-       "./frontline/frontlineClient": [41491, 90, 87, 88, 18],
-       "./goalRush/goalRushClient": [41515, 19],
-       "./greenville/greenvilleClient": [41522, 177, 229, 20],
-       "./hideseek/hideseekClient": [41560, 21],
-       "./luckyBedwars/luckyBedwarsClient": [41563, 22],
- ... (24 more removed lines; see GitHub link above)
+   38729: (xx, Hx, Ox) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L45` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6-L7) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L45)

```diff
-       d: () => Us,
+       b: () => Dx,
+       e: () => Jx,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L48-L49` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L10) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48-L49)

```diff
-       l: () => Fs,
-       n: () => ns
+       m: () => Tx
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L51-L53` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12-L14) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L51-L53)

```diff
-     var Ts = fs(649),
-       ws = fs(1932),
-       Ds = fs(5932);
+     var rx = Ox(737),
+       Kx = Ox(2098),
+       hx = Ox(5964);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L56` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L17) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56)

```diff
-         this.width = ss, this.gH = Qs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Qs)
+         this.width = xx, this.ji = Hx, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(xx * Hx)
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L63` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L24) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L63)

```diff
-         this.next = (this.next + 1) % this.gH, this.size = Math.min(this.size + 1, this.gH)
+         this.next = (this.next + 1) % this.ji, this.size = Math.min(this.size + 1, this.ji)
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L69` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L30) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69)

```diff
-           Ts = (this.next - this.size + this.gH) % this.gH;
+           rx = (this.next - this.size + this.ji) % this.ji;
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L71` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L32) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L71)

```diff
-           const Ds = (Ts + ws) % this.gH * this.width;
+           const hx = (rx + Kx) % this.ji * this.width;
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L83-L86` → after: `L44-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L44-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L44-L47) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L83-L86)

```diff
-         QH: 1,
-         oq: 2,
-         Qm: 3,
-         UM: 4
+         Wo: 1,
+         mq: 2,
+         lq: 3,
+         nN: 4
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L109` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L70) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L109)

```diff
-       as = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
+       ix = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L120` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L120)

```diff
-         this.steps = new Ks(ls, Hs), this.events = new Ks(Bs.length, Hs), this.frames = new Ks(Os.length, Hs), this.cameraSets = new Ks(Ds.i, 256), this.changes = new Ks(Ms.length, 256)
+         this.steps = new cx(Jx, ox), this.events = new cx(Xx.length, ox), this.frames = new cx(Ix.length, ox), this.cameraSets = new cx(hx.d, 256), this.changes = new cx(Nx.length, 256)
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L141` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L102) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L141)

```diff
-         ss[Qs + 6] !== Fs.UM && (null === (fs = this.rings) || void 0 === fs || fs.steps.push(ss, Qs))
+         xx[Hx + 6] !== tx.nN && (null === (Ox = this.rings) || void 0 === Ox || Ox.steps.push(xx, Hx))
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L172` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L133) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L172)

```diff
-         return [`look records (${this.startedClient}): ${as.join(",")}`, ...null !== (ss = null === fs || void 0 === fs ? void 0 : fs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${Bs.join(",")}`, ...null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.event … [truncated]
+         return [`look records (${this.startedClient}): ${ix.join(",")}`, ...null !== (xx = null === Ox || void 0 === Ox ? void 0 : Ox.steps.lines()) && void 0 !== xx ? xx : [], `mousemove events: ${Xx.join(",")}`, ...null !== (Hx = null === Ox || void 0 === Ox ? void 0 : Ox.event … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L181` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L142) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L181)

```diff
-             const Ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.rows(Ts, ws)) && void 0 !== fs ? fs : [];
+             const hx = null !== (Ox = null === xx || void 0 === xx ? void 0 : xx.rows(rx, Kx)) && void 0 !== Ox ? Ox : [];
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L189-L190` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L150-L151) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L189-L190)

```diff
-           version: Ts.d,
-           client: null !== (fs = this.startedClient) && void 0 !== fs ? fs : "not started",
+           version: rx.c,
+           client: null !== (Ox = this.startedClient) && void 0 !== Ox ? Ox : "not started",
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L201` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L162) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L201)

```diff
-           SM: null !== document.pointerLockElement,
+           fA: null !== document.pointerLockElement,
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L207` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L168) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L207)

```diff
-           lookSteps: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.steps, as),
+           lookSteps: cx(null === hx || void 0 === hx ? void 0 : hx.steps, ix),
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L216` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L177) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L216)

```diff
-         (0, ws.c)(new Blob([Qs], {
+         (0, Kx.e)(new Blob([Hx], {
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L222` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L183) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L222)

```diff
-   41108: (ss, Qs, fs) => {
+   41404: (xx, Hx, Ox) => {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L225` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L186) · [Before (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L225)

```diff
-       g: () => Fs
+       h: () => tx
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L245` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L206) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L245)

```diff
-       const as = {};
+       const ix = {};
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L247` → after: `L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L208) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L247)

```diff
-         for (const [ws, Ds] of Object.entries(Ks)) "string" !== typeof Ds && "number" !== typeof Ds || (as[ws] = Ds);
+         for (const [Kx, hx] of Object.entries(cx)) "string" !== typeof hx && "number" !== typeof hx || (ix[Kx] = hx);
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L253` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L214) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L253)

```diff
-         params: as,
+         params: ix,
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L266` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L227) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L266)

```diff
-     var ls = fs(28);
+     var Jx = Ox(21);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L275` → after: `L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L236) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L275)

```diff
-           if (ss !== Ts) Promise.all([fs.e(123), fs.e(124), fs.e(119), fs.e(121), fs.e(256)]).then((() => fs(54585))).then((fs => {
+           if (xx !== rx) Promise.all([Ox.e(123), Ox.e(124), Ox.e(119), Ox.e(121), Ox.e(256)]).then((() => Ox(55105))).then((Ox => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L281` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L242) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L281)

```diff
-             console.error(`Game message ${ss} failed`, Qs)
+             console.error(`Game message ${xx} failed`, Hx)
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L286` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L247) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L286)

```diff
-             Promise.all([fs.e(228), fs.e(628)]).then((() => fs(54580))).then((ss => {
+             Promise.all([Ox.e(228), Ox.e(628)]).then((() => Ox(55100))).then((xx => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L292` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L253) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292)

```diff
-               console.error(`Game message ${ss} failed`, Qs)
+               console.error(`Game message ${xx} failed`, Hx)
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L295-L296` → after: `L256-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L256-L257) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L295-L296)

```diff
-       else ls.k.oU("showPetUi", Qs);
-       else ls.k.oU("refetchCode")
+       else Jx.j.ao("showPetUi", Hx);
+       else Jx.j.ao("refetchCode")
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L260) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-   10266: (ss, Qs, fs) => {
+   10354: (xx, Hx, Ox) => {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L301-L304` → after: `L262-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L262-L265) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L301-L304)

```diff
-       c: () => ws,
-       g: () => Ks,
-       h: () => ls,
-       l: () => Fs
+       e: () => Kx,
+       f: () => cx,
+       i: () => Jx,
+       m: () => tx
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L306` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L267) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L306)

```diff
-     var Ts = fs(28);
+     var rx = Ox(21);
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L315` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L276) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L315)

```diff
-       ss !== Ds && (Ds = ss, Ts.k.oU(ws, ss))
+       xx !== hx && (hx = xx, rx.j.ao(Kx, xx))
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L322` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L283) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L322)

```diff
-   52438: (ss, Qs, fs) => {
+   52966: (xx, Hx, Ox) => {
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L324-L325` → after: `L285-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L285-L286) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L324-L325)

```diff
-       e: () => Ts,
-       g: () => ws
+       c: () => rx,
+       d: () => Kx
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L334` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L295) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L334)

```diff
-   35656: (ss, Qs, fs) => {
+   35900: (xx, Hx, Ox) => {
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L336-L337` → after: `L297-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L297-L298) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L336-L337)

```diff
-       b: () => ls,
-       c: () => Fs
+       c: () => Jx,
+       e: () => tx
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L339` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L300) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L339)

```diff
-     var Ts = fs(20);
+     var rx = Ox(17);
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L346` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L307) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L346)

```diff
-       return null === (ss = Ts.d.get("showDistantNametags")) || void 0 === ss || ss
+       return null === (xx = rx.b.get("showDistantNametags")) || void 0 === xx || xx
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L355` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L316) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L355)

```diff
-       }()) && void 0 !== ss ? ss : ls() ? 0 : ws
+       }()) && void 0 !== xx ? xx : Jx() ? 0 : Kx
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L358` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L319) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L358)

```diff
-   44087: (ss, Qs, fs) => {
+   44500: (xx, Hx, Ox) => {
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L360` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L321) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360)

```diff
-       blockIdOf: () => vv.e,
+       blockIdOf: () => hS.c,
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L371` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L332) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L371)

```diff
-       loadTextIcons: () => QF.e,
+       loadTextIcons: () => CJ.g,
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L374-L376` → after: `L335-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L335-L337) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L374-L376)

```diff
-       readDrawCensus: () => Bv.g,
-       setTextHost: () => QF.i,
-       setTextLocalPlayer: () => QF.k,
+       readDrawCensus: () => SS.e,
+       setTextHost: () => CJ.r,
+       setTextLocalPlayer: () => CJ.v,
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L381-L382` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L342-L343) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381-L382)

```diff
-       textChanged: () => QF.q,
-       warmText: () => sF.i,
+       textChanged: () => CJ.B,
+       warmText: () => gJ.m,
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L385-L402` → after: `L346-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L346-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L346-L363) · [Before (L385-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L385-L402)

```diff
-     fs(38595);
-     var Ts = fs(20),
-       ws = fs(38802),
-       Ds = fs(41239),
-       Ks = fs(28),
-       ls = fs(4889),
-       Fs = fs(38793),
-       vs = fs(1369),
-       Us = fs(632),
-       Hs = fs(40242),
-       as = fs(5926),
-       Bs = fs(38240),
-       Os = fs(42973);
-     const As = Os.Hb / 4,
-       Ms = Os.o.PlaySound,
-       ys = Os.o.SoundReset,
- ... (2 more removed lines; see GitHub link above)
+     Ox(38948);
+     var rx = Ox(17),
+       Kx = Ox(39166),
+       hx = Ox(41556),
+       cx = Ox(21),
+       Jx = Ox(4943),
+       tx = Ox(39159),
+       Sx = Ox(1499),
+       Dx = Ox(722),
+       ox = Ox(40557),
+       ix = Ox(5956),
+       Xx = Ox(38560),
+       Ix = Ox(43324);
+     const jx = Ix.Jb / 4,
+       Nx = Ix.k.PlaySound,
+       Ax = Ix.k.SoundReset,
+ ... (2 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L406` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L367) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L406)

```diff
-         this.core = ss, this.memory = Qs, this.audio = fs, this.serverIds = new Int32Array(256).fill(Os.Qc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = xx, this.memory = Hx, this.audio = Ox, this.serverIds = new Int32Array(256).fill(Ix.bd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L411` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L372) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L411)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.ZKs(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.acx(), this.ensureViews()), this.scratchPtr
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L424` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L385) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L424)

```diff
-         return Os.s.localId(this.apiView, 0)
+         return Ix.r.localId(this.apiView, 0)
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L427` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L388) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L427)

```diff
-         return Os.s.localDeaths(this.apiView, 0)
+         return Ix.r.localDeaths(this.apiView, 0)
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L431-L435` → after: `L392-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L392-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L392-L396) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L431-L435)

```diff
-           Qs = Os.s.entRenderPtr(ss, 0),
-           fs = Os.s.entVisPtr(ss, 0),
-           Ts = Os.s.entCapacity(ss, 0);
-         if (Qs !== this.renderPtr || fs !== this.visPtr || Ts !== this.gH || this.renderBuffer !== this.buffer) {
-           this.renderPtr = Qs, this.visPtr = fs, this.gH = Ts, this.renderBuffer = this.buffer;
+           Hx = Ix.r.entRenderPtr(xx, 0),
+           Ox = Ix.r.entVisPtr(xx, 0),
+           rx = Ix.r.entCapacity(xx, 0);
+         if (Hx !== this.renderPtr || Ox !== this.visPtr || rx !== this.ji || this.renderBuffer !== this.buffer) {
+           this.renderPtr = Hx, this.visPtr = Ox, this.ji = rx, this.renderBuffer = this.buffer;
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L438` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L399) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L438)

```diff
-           this.renderCapacity = ss && ws ? Ts : 0, this.render = ss && ws ? ss : new Float32Array(0), this.vis = ss && ws ? ws : new Uint8Array(0)
+           this.renderCapacity = xx && Kx ? rx : 0, this.render = xx && Kx ? xx : new Float32Array(0), this.vis = xx && Kx ? Kx : new Uint8Array(0)
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L443` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L404) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L443)

```diff
-           return (0, Bs.t)(ss, this.memory().buffer, Qs, fs, Ts)
+           return (0, Xx.s)(xx, this.memory().buffer, Hx, Ox, rx)
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L450` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L411) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450)

```diff
-           return (0, Bs.g)(this.memory().buffer, ss, Qs, fs, Ts)
+           return (0, Xx.f)(this.memory().buffer, xx, Hx, Ox, rx)
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L458` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L419) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458)

```diff
-         return (null === Ts || void 0 === Ts ? void 0 : Ts.buffer) === this.memory().buffer && Ts.byteOffset === fs && Ts.byteLength >= ss ? Ts : (this.scratchView = this.memoryData(fs, ss, 8, Qs), this.scratchView)
+         return (null === rx || void 0 === rx ? void 0 : rx.buffer) === this.memory().buffer && rx.byteOffset === Ox && rx.byteLength >= xx ? rx : (this.scratchView = this.memoryData(Ox, xx, 8, Hx), this.scratchView)
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L461` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L422) · [Before (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L461)

```diff
-         this.keepCorruption(new Bs.d(ss))
+         this.keepCorruption(new Xx.b(xx))
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L464` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L425) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L464)

```diff
-         if (!(ss instanceof Bs.d)) throw ss;
+         if (!(xx instanceof Xx.b)) throw xx;
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L482-L483` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L443-L444) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L482-L483)

```diff
-             ws = vs + as.O;
-           if (fs === Os.o.EntitySpawned) {
+             Kx = Sx + ix.O;
+           if (Ox === Ix.k.EntitySpawned) {
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L485-L489` → after: `L446-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L446-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L446-L450) · [Before (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L485-L489)

```diff
-             if (Ts !== Os.Mb.BYTES) throw hs(fs, vs, Ts);
-             const ss = Os.Mb.serverId(Ds, ws);
-             this.spawned(ss, Os.Mb.index(Ds, ws), Os.Mb.kind(Ds, ws)), null === (Ks = Qs.entityAdded) || void 0 === Ks || Ks.call(Qs, ss)
-           } else if ((fs === Os.o.ChunkSlot || fs === Os.o.EntityInfoChanged) && !(0, Os.ce)(fs, Ds, ws, Ts, Qs)) throw hs(fs, vs, Ts);
-           vs = ws + (0, as.Ne)(Ts)
+             if (rx !== Ix.Pb.BYTES) throw Fx(Ox, Sx, rx);
+             const xx = Ix.Pb.serverId(hx, Kx);
+             this.spawned(xx, Ix.Pb.index(hx, Kx), Ix.Pb.kind(hx, Kx)), null === (cx = Hx.entityAdded) || void 0 === cx || cx.call(Hx, xx)
+           } else if ((Ox === Ix.k.ChunkSlot || Ox === Ix.k.EntityInfoChanged) && !(0, Ix.ne)(Ox, hx, Kx, rx, Hx)) throw Fx(Ox, Sx, rx);
+           Sx = Kx + (0, ix.le)(rx)
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L495` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L456) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L495)

```diff
-           throw Fs instanceof Bs.d && (this.corruption ??= Fs), Fs
+           throw tx instanceof Xx.b && (this.corruption ??= tx), tx
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L504-L506` → after: `L465-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L465-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L465-L467) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L504-L506)

```diff
-             Ds = ws + as.O;
-           if ((65535 & ss) === Os.o.EntityDespawned && ss >>> 16 === Os.Mb.BYTES) {
-             const ss = Os.Mb.serverId(fs, Ds);
+             hx = Kx + ix.O;
+           if ((65535 & xx) === Ix.k.EntityDespawned && xx >>> 16 === Ix.Pb.BYTES) {
+             const xx = Ix.Pb.serverId(Ox, hx);
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L508` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L469) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L508)

```diff
-             if (this.despawned(ss, Os.Mb.index(fs, Ds))) null === (Ts = Qs.entityRemoved) || void 0 === Ts || Ts.call(Qs, ss)
+             if (this.despawned(xx, Ix.Pb.index(Ox, hx))) null === (rx = Hx.entityRemoved) || void 0 === rx || rx.call(Hx, xx)
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L510` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L471) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510)

```diff
-           ws = Ds + (0, as.Ne)(ss >>> 16)
+           Kx = hx + (0, ix.le)(xx >>> 16)
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L526` → after: `L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L487) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L526)

```diff
-             Ls = Cs + as.O;
+             dx = Wx + ix.O;
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L529` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L490) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L529)

```diff
-           else if (Ts === as.R.LocalPlayerBound) {
+           else if (rx === ix.R.LocalPlayerBound) {
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L531` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L492) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L531)

```diff
-             if (Zs !== as.Hb) throw hs(Ts, Cs, Zs);
+             if (ux !== ix.Bb) throw Fx(rx, Wx, ux);
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L494) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-           } else if (Ts === as.R.LocalHurt) {
+           } else if (rx === ix.R.LocalHurt) {
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L535` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L496) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535)

```diff
-             if (Zs !== as.Gb) throw hs(Ts, Cs, Zs);
+             if (ux !== ix.yb) throw Fx(rx, Wx, ux);
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L537` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L498) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L537)

```diff
-           } else if (Ts === as.R.AttackHit) {
+           } else if (rx === ix.R.AttackHit) {
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L539` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L500) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539)

```diff
-             if (Zs !== as.b) throw hs(Ts, Cs, Zs);
+             if (ux !== ix.d) throw Fx(rx, Wx, ux);
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L544-L545` → after: `L505-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L505-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L505-L506) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L544-L545)

```diff
-             null === (Us = Qs.attackHit) || void 0 === Us || Us.call(Qs, ss, fs, ws, 0 !== (Ds & as.i.Crit), 0 !== (Ds & as.i.HitSelf))
-           } else if (Ts === as.R.PhysicsType) {
+             null === (Dx = Hx.attackHit) || void 0 === Dx || Dx.call(Hx, xx, Ox, Kx, 0 !== (hx & ix.g.Crit), 0 !== (hx & ix.g.HitSelf))
+           } else if (rx === ix.R.PhysicsType) {
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L547` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L508) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L547)

```diff
-             if (Zs !== as.kc) throw hs(Ts, Cs, Zs);
+             if (ux !== ix.Xb) throw Fx(rx, Wx, ux);
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L549` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L549)

```diff
-           } else if (Ts === as.R.VehicleEffect) {
+           } else if (rx === ix.R.VehicleEffect) {
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L554` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L515) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554)

```diff
-           } else if (Ts === as.R.ZoomChanged) {
+           } else if (rx === ix.R.ZoomChanged) {
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L556` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L556)

```diff
-             if (Zs !== as.re) throw hs(Ts, Cs, Zs);
+             if (ux !== ix.Ld) throw Fx(rx, Wx, ux);
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L519) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558)

```diff
-           } else if (Ts === as.R.ZoomDisabled) {
+           } else if (rx === ix.R.ZoomDisabled) {
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L562` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L523) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562)

```diff
-           } else if (Ts === as.R.BhopDisabled) {
+           } else if (rx === ix.R.BhopDisabled) {
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L566` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L527) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L566)

```diff
-           } else if (Ts === as.R.GameCamera) {
+           } else if (rx === ix.R.GameCamera) {
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L569` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L530) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L569)

```diff
-           } else if (Ts === Os.o.ChunkSlot || Ts === Os.o.EntityInfoChanged);
+           } else if (rx === Ix.k.ChunkSlot || rx === Ix.k.EntityInfoChanged);
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L577-L578` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L538-L539) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L577-L578)

```diff
-           } else if (Ts >= Os.jd && Ts <= Os.kd && Ts !== as.R.EnvLighting) {
-             if (!(0, Os.ce)(Ts, Ks, Ls, Zs, Qs)) throw hs(Ts, Cs, Zs);
+           } else if (rx >= Ix.rd && rx <= Ix.sd && rx !== ix.R.EnvLighting) {
+             if (!(0, Ix.ne)(rx, cx, dx, ux, Hx)) throw Fx(rx, Wx, ux);
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L585` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L546) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L585)

```diff
-           Cs = Ls + (0, as.Ne)(Zs)
+           Wx = dx + (0, ix.le)(ux)
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L592` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L553) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592)

```diff
-         const Qs = Os.s.audioViewPtr(this.apiView, 0),
+         const Hx = Ix.r.audioViewPtr(this.apiView, 0),
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L595` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L556) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L595)

```diff
-         (null === (ss = Ts) || void 0 === ss ? void 0 : ss.buffer) === fs && Ts.byteOffset === Qs || (Ts = (0, Bs.g)(fs, Qs, Os.w.BYTES, 8, "the audio view"), this.audioView = Ts), Ts && this.audio.applyListener(Ts)
+         (null === (xx = rx) || void 0 === xx ? void 0 : xx.buffer) === Ox && rx.byteOffset === Hx || (rx = (0, Xx.f)(Ox, Hx, Ix.v.BYTES, 8, "the audio view"), this.audioView = rx), rx && this.audio.applyListener(rx)
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L559) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598)

```diff
-         return this.indexById.get("number" === typeof ss ? ss : +ss)
+         return this.indexById.get("number" === typeof xx ? xx : +xx)
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L601` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L601)

```diff
-         return ss !== Os.Qc && ss === Os.s.localId(this.apiView, 0)
+         return xx !== Ix.bd && xx === Ix.r.localId(this.apiView, 0)
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L605` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L566) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L605)

```diff
-         return this.readPosition("number" === typeof ss ? ss : +ss, Qs) ? Qs : null
+         return this.readPosition("number" === typeof xx ? xx : +xx, Hx) ? Hx : null
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L610` → after: `L571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L571) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610)

```diff
-           for (let ss = 0; ss < 3; ss++) Qs[ss] = Os.s.localPos(fs, 0, ss);
+           for (let xx = 0; xx < 3; xx++) Hx[xx] = Ix.r.localPos(Ox, 0, xx);
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L620` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L581) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L620)

```diff
-         for (let Ds = 0; Ds < 3; Ds++) Qs[Ds] = this.render[ws + Ds] + Os.s.origin(fs, 0, Ds);
+         for (let hx = 0; hx < 3; hx++) Hx[hx] = this.render[Kx + hx] + Ix.r.origin(Ox, 0, hx);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L631` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L631)

```diff
-         return 0 === fs ? null : 0 !== (fs & Os.ae.Alive)
+         return 0 === Ox ? null : 0 !== (Ox & Ix.le.Alive)
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L635` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L596) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L635)

```diff
-         return void 0 === Qs ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : Gs(this.kinds[Qs])
+         return void 0 === Hx ? this.isLocal("number" === typeof xx ? xx : +xx) ? "Player" : null : zx(this.kinds[Hx])
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L638` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L599) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L638)

```diff
-         if (Qs >= 1048576) throw new Bs.d(`entity ${ss} spawned at index ${Qs}`);
+         if (Hx >= 1048576) throw new Xx.b(`entity ${xx} spawned at index ${Hx}`);
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L643` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L604) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643)

```diff
-         return this.indexById.get(ss) === Qs && (this.indexById.delete(ss), fs = !0), Qs < this.serverIds.length && this.serverIds[Qs] === ss && (this.serverIds[Qs] = Os.Qc, this.kinds[Qs] = 0, this.idStr[Qs] = null), fs
+         return this.indexById.get(xx) === Hx && (this.indexById.delete(xx), Ox = !0), Hx < this.serverIds.length && this.serverIds[Hx] === xx && (this.serverIds[Hx] = Ix.bd, this.kinds[Hx] = 0, this.idStr[Hx] = null), Ox
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L650` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L611) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L650)

```diff
-         const Ts = new Int32Array(fs).fill(Os.Qc);
+         const rx = new Int32Array(Ox).fill(Ix.bd);
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L662` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L623) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L662)

```diff
-         this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.hDs()), this.view = new DataView(ss, this.viewPtr, Os.s.BYTES), this.rereadDirectory()
+         this.buffer = xx, this.viewPtr < 0 && (this.viewPtr = this.core.ahx()), this.view = new DataView(xx, this.viewPtr, Ix.r.BYTES), this.rereadDirectory()
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L667` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L628) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L667)

```diff
-       return ss >>> Os.c === Os.p.Item
+       return xx >>> Ix.c === Ix.o.Item
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L672` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L633) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L672)

```diff
-       const Ts = ss & Os.f;
+       const rx = xx & Ix.d;
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L674-L678` → after: `L635-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L635-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L635-L639) · [Before (L674-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L674-L678)

```diff
-         case Os.p.Lifeform:
-           return null !== (Qs = Us.j[Ts]) && void 0 !== Qs ? Qs : null;
-         case Os.p.Throwable:
-           return null !== (fs = Hs.p[Ts]) && void 0 !== fs ? fs : null;
-         case Os.p.Mesh:
+         case Ix.o.Lifeform:
+           return null !== (Hx = Dx.p[rx]) && void 0 !== Hx ? Hx : null;
+         case Ix.o.Throwable:
+           return null !== (Ox = ox.k[rx]) && void 0 !== Ox ? Ox : null;
+         case Ix.o.Mesh:
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L680` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L641) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L680)

```diff
-         case Os.p.Audio:
+         case Ix.o.Audio:
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L682` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682)

```diff
-         case Os.p.Item:
+         case Ix.o.Item:
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L691` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L652) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L691)

```diff
-       if (fs < as.Qd.HEAD_BYTES) return null;
+       if (Ox < ix.nd.HEAD_BYTES) return null;
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L695-L696` → after: `L656-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L656-L657) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L695-L696)

```diff
-         Ks = as.Qd.HEAD_BYTES + (0, as.Ne)(ws);
-       if (Ts !== as.Qd.UPDATE && Ts !== as.Qd.REMOVE || ws > fs || Ks + Ds > fs) return null;
+         cx = ix.nd.HEAD_BYTES + (0, ix.le)(Kx);
+       if (rx !== ix.nd.UPDATE && rx !== ix.nd.REMOVE || Kx > Ox || cx + hx > Ox) return null;
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L703` → after: `L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L664) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L703)

```diff
-         name: ls(as.Qd.HEAD_BYTES, ws),
+         name: Jx(ix.nd.HEAD_BYTES, Kx),
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L709-L725` → after: `L670-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L670-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L670-L686) · [Before (L709-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L709-L725)

```diff
-       return new Bs.d(`event ${ss} at ${Qs} of ${fs} bytes`)
-     }
-     var Zs = fs(7623),
-       Ls = fs(351),
-       ds = fs(1303),
-       ts = fs(41237),
-       rs = fs(41108),
-       us = fs(2160),
-       Is = fs(43249),
-       ps = fs(2110),
-       xs = fs(38725),
-       qs = fs(41273),
-       ms = fs(41260),
-       is = fs(41246),
-       Vs = fs(43005),
-       Es = fs(3487),
- ... (1 more removed lines; see GitHub link above)
+       return new Xx.b(`event ${xx} at ${Hx} of ${Ox} bytes`)
+     }
+     var ux = Ox(7781),
+       dx = Ox(409),
+       Gx = Ox(1399),
+       bx = Ox(41549),
+       Mx = Ox(41404),
+       Qx = Ox(2326),
+       mx = Ox(43614),
+       sx = Ox(2282),
+       nx = Ox(39091),
+       lx = Ox(41596),
+       ex = Ox(41575),
+       px = Ox(41570),
+       Ex = Ox(43357),
+       Rx = Ox(3602),
+ ... (1 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L728` → after: `L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L689) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L728)

```diff
-       if (!(0, zs.e)(ss)) return null;
+       if (!(0, Ux.d)(xx)) return null;
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L730` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L691) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L730)

```diff
-       return (0 | Qs) === Qs ? Qs : null
+       return (0 | Hx) === Hx ? Hx : null
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L734` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L695) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L734)

```diff
-         this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, is.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.MD = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
+         this.api = xx, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, px.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.ih = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L737-L739` → after: `L698-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L698-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L698-L700) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737-L739)

```diff
-         this.defaultPoseRead = !1, this.MD = null;
-         const ss = this.api.queries.directorView() >= Os.yb.BYTES ? this.api.scratchData(Os.yb.BYTES, "the director's view") : null;
-         null !== ss && (this.defaultFov = (0, ps.s)(Os.yb.fov(ss, 0)), this.baseFov = (0, ps.s)(Os.yb.baseFov(ss, 0)), this.aspect = Os.yb.aspect(ss, 0), this.bodyHeading = Os.yb.bodyHeading(ss, 0))
+         this.defaultPoseRead = !1, this.ih = null;
+         const xx = this.api.queries.directorView() >= Ix.zb.BYTES ? this.api.scratchData(Ix.zb.BYTES, "the director's view") : null;
+         null !== xx && (this.defaultFov = (0, sx.A)(Ix.zb.fov(xx, 0)), this.baseFov = (0, sx.A)(Ix.zb.baseFov(xx, 0)), this.aspect = Ix.zb.aspect(xx, 0), this.bodyHeading = Ix.zb.bodyHeading(xx, 0))
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L748` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L709) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L748)

```diff
-         const ss = Os.s.localId(this.api.apiView, 0);
+         const xx = Ix.r.localId(this.api.apiView, 0);
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L760-L761` → after: `L721-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L721-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L721-L722) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L760-L761)

```diff
-         const fs = Os.s.localId(this.api.apiView, 0);
-         return Qs === fs && fs !== Os.Qc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
+         const Ox = Ix.r.localId(this.api.apiView, 0);
+         return Hx === Ox && Ox !== Ix.bd ? this.viewHeading : this.readEntity(xx) ? this.entityHeading : null
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L771` → after: `L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L732) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L771)

```diff
-         return Ts < fs - 1e-6 ? Ts : null
+         return rx < Ox - 1e-6 ? rx : null
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L778` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L739) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778)

```diff
-         const Qs = this.api.queries.directorDefaultPose() >= Os.qb.BYTES ? this.api.scratchData(Os.qb.BYTES, "the director's default pose") : null;
+         const Hx = this.api.queries.directorDefaultPose() >= Ix.ob.BYTES ? this.api.scratchData(Ix.ob.BYTES, "the director's default pose") : null;
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L780-L781` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L741-L742) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L780-L781)

```diff
-         for (let fs = 0; fs < 3; fs++) ss.position[fs] = Os.qb.eye(Qs, 0, fs);
-         return ss.heading = Os.qb.heading(Qs, 0), ss.pitch = Os.qb.pitch(Qs, 0), ss
+         for (let Ox = 0; Ox < 3; Ox++) xx.position[Ox] = Ix.ob.eye(Hx, 0, Ox);
+         return xx.heading = Ix.ob.heading(Hx, 0), xx.pitch = Ix.ob.pitch(Hx, 0), xx
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L795-L796` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L756-L757) · [Before (L795-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L795-L796)

```diff
-         if (Qs === this.MD) return this.entityLive;
-         this.MD = Qs;
+         if (Hx === this.ih) return this.entityLive;
+         this.ih = Hx;
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L820-L822` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L781-L783) · [Before (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L820-L822)

```diff
-         this.options = ss, this.tH = void 0, this.director = void 0, this.latest = bs, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           Qq: 0,
-           wq: 0
+         this.options = xx, this.Ki = void 0, this.director = void 0, this.latest = Vx, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           vU: 0,
+           hq: 0
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L831` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L792) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L831)

```diff
-         }, this.lastAnswer = Os.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.SA = new Int32Array(3 * Os.Id), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Os.Id), this.tH = new gs(ss.api), this.director = new ms.c(this … [truncated]
+         }, this.lastAnswer = Ix.lb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.WN = new Int32Array(3 * Ix.Rd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Ix.Rd), this.Ki = new Lx(xx.api), this.director = new ex.e(this … [truncated]
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L843` → after: `L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L804) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L843)

```diff
-         const Fs = this.answeredPose && 0 === (Ts & Os.ub.Held);
+         const tx = this.answeredPose && 0 === (rx & Ix.vb.Held);
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L849` → after: `L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L810) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L849)

```diff
-           vs = !this.threw && this.answeredPose && !Fs ? this.sendLastPose() : Os.ob.None, this.threw = !0
+           Sx = !this.threw && this.answeredPose && !tx ? this.sendLastPose() : Ix.lb.None, this.threw = !0
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L851` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L812) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L851)

```diff
-         return this.answeredPose = vs !== Os.ob.None, this.holding = this.answeredPose && !Fs, null === (Ks = (ls = this.options).showFacing) || void 0 === Ks || Ks.call(ls, this.holding ? this.facing : null), vs
+         return this.answeredPose = Sx !== Ix.lb.None, this.holding = this.answeredPose && !tx, null === (cx = (Jx = this.options).showFacing) || void 0 === cx || cx.call(Jx, this.holding ? this.facing : null), Sx
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L859` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L820) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859)

```diff
-           tH: Ks
+           Ki: cx
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L862` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L823) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L862)

```diff
-         if (0 !== (Ts & Os.ub.Held) || Ks.setViewHeading((0, xs.z)(Ks.bodyHeading)), void 0 !== this.pending) {
+         if (0 !== (rx & Ix.vb.Held) || cx.setViewHeading((0, nx.z)(cx.bodyHeading)), void 0 !== this.pending) {
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L868` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L829) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L868)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !ls) return Os.ob.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Jx) return Ix.lb.None;
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L870` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L831) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L870)

```diff
-         return (0, is.g)(ls.position, Fs.position), Fs.heading = (0, xs.z)(ls.heading), Fs.pitch = (0, xs.h)(ls.pitch), Fs.fovRadians = (0, ps.f)(ls.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return (0, px.i)(Jx.position, tx.position), tx.heading = (0, nx.z)(Jx.heading), tx.pitch = (0, nx.i)(Jx.pitch), tx.fovRadians = (0, sx.n)(Jx.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L873` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L834) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L873)

```diff
-         if ("default" === this.director.getSettings().mode) return Os.ob.Pose;
+         if ("default" === this.director.getSettings().mode) return Ix.lb.Pose;
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L876` → after: `L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L837) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L876)

```diff
-             return Os.ob.FaceCamera;
+             return Ix.lb.FaceCamera;
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L878` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L839) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L878)

```diff
-             return Os.ob.FaceCursor;
+             return Ix.lb.FaceCursor;
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L880` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L841) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L880)

```diff
-             return Os.ob.FaceMovement
+             return Ix.lb.FaceMovement
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L890` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L851) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L890)

```diff
-         return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], Qs, fs, Ts) ? Os.ob.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(xx[0], xx[1], xx[2], Hx, Ox, rx) ? Ix.lb.None : this.lastAnswer
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L904` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L865) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L904)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ms.c(this.tH), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ex.e(this.Ki), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (xx … [truncated]
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L910` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L871) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L910)

```diff
-         const Qs = (0, qs.c)(ss);
+         const Hx = (0, lx.i)(xx);
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L915-L916` → after: `L876-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L876-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L876-L877) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L915-L916)

```diff
-           Ks = 0 !== (fs & Os.ub.LookPointed);
-         if (null === this.mouseTurns && !Ks) return Ds.Qq = 0, Ds.wq = 0, void(Ds.pointedAt = void 0);
+           cx = 0 !== (Ox & Ix.vb.LookPointed);
+         if (null === this.mouseTurns && !cx) return hx.vU = 0, hx.hq = 0, void(hx.pointedAt = void 0);
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L920` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L881) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L920)

```diff
-           tH: Fs
+           Ki: tx
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L922` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L883) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L922)

```diff
-         Fs.setViewHeading((0, qs.b)(Fs.getViewHeading(), ss, Qs, ls, "look" === this.mouseTurns, Ds))
+         tx.setViewHeading((0, lx.e)(tx.getViewHeading(), xx, Hx, Jx, "look" === this.mouseTurns, hx))
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L926` → after: `L887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L887) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L926)

```diff
-           fs = Math.min(ss.length, Os.Id);
+           Ox = Math.min(xx.length, Ix.Rd);
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L928` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L889) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L928)

```diff
-           for (let fs = 0; fs < 3; fs++) Qs[3 * Ts + fs] = Math.floor(ss[Ts][fs] / Os.F);
+           for (let Ox = 0; Ox < 3; Ox++) Hx[3 * rx + Ox] = Math.floor(xx[rx][Ox] / Ix.E);
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L933` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L894) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L933)

```diff
-           SA: Qs,
+           WN: Hx,
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L942` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L903) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L942)

```diff
-         null !== ss && (0, Os.uf)(ss, 0, this.SA, this.centresLen) && (this.centresUnsent = !1)
+         null !== xx && (0, Ix.If)(xx, 0, this.WN, this.centresLen) && (this.centresUnsent = !1)
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L907) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-         return null !== (ss = null === (Qs = (fs = this.options).screen) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : Ws
+         return null !== (xx = null === (Hx = (Ox = this.options).screen) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : wx
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L950` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L911) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L950)

```diff
-         return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : Xs)()
+         return (null !== (xx = this.options.isPageHidden) && void 0 !== xx ? xx : Bx)()
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L954` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L915) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L954)

```diff
-         return null !== (ss = null === (Qs = (fs = this.options).now) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : performance.now()
+         return null !== (xx = null === (Hx = (Ox = this.options).now) || void 0 === Hx ? void 0 : Hx.call(Ox)) && void 0 !== xx ? xx : performance.now()
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L957-L961` → after: `L918-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L918-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L918-L922) · [Before (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L957-L961)

```diff
-     var Ps = fs(41192),
-       os = fs(38249);
-     const Ss = Os.F * Os.F * Os.F,
-       sQ = Math.log2(Os.F),
-       QQ = Os.F - 1,
+     var gx = Ox(41493),
+       Cx = Ox(38575);
+     const kx = Ix.E * Ix.E * Ix.E,
+       yx = Math.log2(Ix.E),
+       vx = Ix.E - 1,
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L963` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L924) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L963)

```diff
-       TQ = Os.T.BYTES / 4,
+       HH = Ix.N.BYTES / 4,
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L967` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L928) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L967)

```diff
-       return ss * Os.F * Os.F + Qs * Os.F + fs
+       return xx * Ix.E * Ix.E + Hx * Ix.E + Ox
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L987` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L948) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L987)

```diff
-         this.table = ss, this.slot = Qs, this.generation = fs, this.epoch = Ts, this.Wa = new KQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wQ, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = xx, this.slot = Hx, this.generation = Ox, this.epoch = rx, this.aX = new KH(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = OH, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L994` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L955) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L994)

```diff
-           Qs = this.layers ??= new Uint16Array(Os.F);
+           Hx = this.layers ??= new Uint16Array(Ix.E);
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1051-L1052` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1012-L1013) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1051-L1052)

```diff
-       const fs = ss[Qs * Os.F];
-       for (let Ts = 0; Ts < Os.F; Ts++) {
+       const Ox = xx[Hx * Ix.E];
+       for (let rx = 0; rx < Ix.E; rx++) {
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1054` → after: `L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1015) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1054)

```diff
-         for (let Qs = 0; Qs < Os.F; Qs++)
+         for (let Hx = 0; Hx < Ix.E; Hx++)
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1069-L1071` → after: `L1030-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1030-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1030-L1032) · [Before (L1069-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1069-L1071)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Ds === Os.U.ResetAll) return this.chunks.clear(), void this.epoch++;
-         if (Ds !== Os.U.Stored && Ds !== Os.U.Unloaded) throw new Bs.d(`ChunkSlot flags ${Ds}`);
-         const Ks = (0, os.e)(ss, Qs, fs);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, hx === Ix.Q.ResetAll) return this.chunks.clear(), void this.epoch++;
+         if (hx !== Ix.Q.Stored && hx !== Ix.Q.Unloaded) throw new Xx.b(`ChunkSlot flags ${hx}`);
+         const cx = (0, Cx.b)(xx, Hx, Ox);
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1073` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1034) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1073)

```diff
-         if (Ds === Os.U.Unloaded) return void this.chunks.delete(Ks);
+         if (hx === Ix.Q.Unloaded) return void this.chunks.delete(cx);
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1083-L1084` → after: `L1044-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1044-L1045) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1083-L1084)

```diff
-           Qs = Os.s.chunkSlotsPtr(ss, 0),
-           fs = Os.s.chunkSlotsLen(ss, 0);
+           Hx = Ix.r.chunkSlotsPtr(xx, 0),
+           Ox = Ix.r.chunkSlotsLen(xx, 0);
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1089-L1090` → after: `L1050-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1050-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1050-L1051) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1089-L1090)

```diff
-           Qs = Os.s.walkThroughPtr(ss, 0),
-           fs = Os.s.walkThroughLen(ss, 0);
+           Hx = Ix.r.walkThroughPtr(xx, 0),
+           Ox = Ix.r.walkThroughLen(xx, 0);
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1103` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1064) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1103)

```diff
-         ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (Qs = (0, Bs.t)(Uint32Array, ss, this.slotsPtr, this.slotsLen * TQ, "the chunk directory")) && void 0 !== Qs ? Qs : UQ);
+         xx !== this.slotsBuffer && (this.slotsBuffer = xx, this.slots = null !== (Hx = (0, Xx.s)(Uint32Array, xx, this.slotsPtr, this.slotsLen * HH, "the chunk directory")) && void 0 !== Hx ? Hx : tH);
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1109` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1070) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109)

```diff
-           return null !== (fs = (0, Bs.t)(Uint16Array, ss, Qs, Ss, "a chunk's voxels")) && void 0 !== fs ? fs : wQ
+           return null !== (Ox = (0, Xx.s)(Uint16Array, xx, Hx, kx, "a chunk's voxels")) && void 0 !== Ox ? Ox : OH
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1111` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1072) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1111)

```diff
-           if (!(Ts instanceof Bs.d)) throw Ts;
+           if (!(rx instanceof Xx.b)) throw rx;
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1117` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1078) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1117)

```diff
-         return null !== (Ts = this.chunks.get((0, os.e)(ss, Qs, fs))) && void 0 !== Ts ? Ts : null
+         return null !== (rx = this.chunks.get((0, Cx.b)(xx, Hx, Ox))) && void 0 !== rx ? rx : null
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1130` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1091) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1130)

```diff
-         return null !== (Ts = ls.written(Fs)) && void 0 !== Ts ? Ts : ls.voxelData()[Fs]
+         return null !== (rx = Jx.written(tx)) && void 0 !== rx ? rx : Jx.voxelData()[tx]
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1139` → after: `L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1100) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1139)

```diff
-         return null !== (Ts = null === (ws = this.chunks.get((0, os.e)(ss, Qs, fs))) || void 0 === ws ? void 0 : ws.WO) && void 0 !== Ts ? Ts : null
+         return null !== (rx = null === (Kx = this.chunks.get((0, Cx.b)(xx, Hx, Ox))) || void 0 === Kx ? void 0 : Kx.aj) && void 0 !== rx ? rx : null
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1142` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1103) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1142)

```diff
-         const Fs = Os.F;
+         const tx = Ix.E;
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1146` → after: `L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1107) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146)

```diff
-             as = Math.min(ws - Hs, Fs);
+             ix = Math.min(Kx - ox, tx);
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1151` → after: `L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1112) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1151)

```diff
-               const As = this.chunks.get((0, os.e)(ws, Us, Ts));
+               const jx = this.chunks.get((0, Cx.b)(Kx, Dx, rx));
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1156` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1117) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1156)

```diff
-                 ns = As.EB,
+                 Tx = jx.II,
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1158` → after: `L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1119) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1158)

```diff
-               for (let fs = Math.max(Qs - Hs, 0); fs < as; fs++) {
+               for (let Ox = Math.max(Hx - ox, 0); Ox < ix; Ox++) {
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1177` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1138) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1177)

```diff
-         (0, Ps.d)(((ss, Qs, fs) => {
+         (0, gx.b)(((xx, Hx, Ox) => {
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1179` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1140) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1179)

```diff
-           return null !== (Ts = this.chunks.get((0, os.e)(ss, Qs, fs))) && void 0 !== Ts ? Ts : null
+           return null !== (rx = this.chunks.get((0, Cx.b)(xx, Hx, Ox))) && void 0 !== rx ? rx : null
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1198` → after: `L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1159) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1198)

```diff
-         ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (Qs = (0, Bs.t)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Qs ? Qs : UQ);
+         xx !== this.walkBuffer && (this.walkBuffer = xx, this.walk = null !== (Hx = (0, Xx.s)(Uint32Array, xx, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Hx ? Hx : tH);
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1203` → after: `L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1164) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1203)

```diff
-         const Ts = (0, os.e)(ss >> sQ, Qs >> sQ, fs >> sQ);
+         const rx = (0, Cx.b)(xx >> yx, Hx >> yx, Ox >> yx);
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1207-L1214` → after: `L1168-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1168-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1168-L1175) · [Before (L1207-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1207-L1214)

```diff
-     var BQ = fs(40526),
-       OQ = fs(39818),
-       AQ = fs(40230),
-       MQ = fs(38489),
-       yQ = fs(38704),
-       eQ = fs(35667),
-       nQ = fs(41196),
-       NQ = fs(192);
+     var oH = Ox(40861),
+       iH = Ox(40164),
+       XH = Ox(40548),
+       IH = Ox(38831),
+       jH = Ox(39067),
+       NH = Ox(35912),
+       AH = Ox(41500),
+       fH = Ox(212);
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1730-L1736` → after: `L1691-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1691-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1691-L1697) · [Before (L1730-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1730-L1736)

```diff
-     var LQ = fs(38442),
-       dQ = fs(38461),
-       tQ = fs(4071),
-       JQ = fs(38487),
-       rQ = fs(41038),
-       uQ = fs(38458),
-       IQ = fs(245);
+     var uH = Ox(38781),
+       dH = Ox(38802),
+       GH = Ox(4160),
+       bH = Ox(38825),
+       MH = Ox(41346),
+       QH = Ox(38795),
+       mH = Ox(279);
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1739` → after: `L1700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1700) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1739)

```diff
-         let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IQ.c;
+         let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mH.b;
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1782` → after: `L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1743) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1782)

```diff
-     var xQ = fs(43135);
+     var nH = Ox(43485);
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1804` → after: `L1765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1765) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1804)

```diff
-       return 1 === fs ? Qs : Qs + Math.floor(Ts() * fs)
+       return 1 === Ox ? Hx : Hx + Math.floor(rx() * Ox)
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1837` → after: `L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1798) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1837)

```diff
-       YQ = NQ.i.Dy * NQ.i.playerEyeToHeightRatio,
+       qH = fH.i.WA * fH.i.playerEyeToHeightRatio,
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1876-L1877` → after: `L1837-L1838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1837-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1837-L1838) · [Before (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1876-L1877)

```diff
-             const vs = 0 !== (ws & Os.Vd.Loop);
-             (0, tQ.o)("audio") && jQ[Ts].startsWith("water") && (0, tQ.j)("audio", `water: play ${jQ[Ts]} volume ${Ks.toFixed(2)}${vs?" loop":""}${ws&Os.Vd.TwoD?"":" spatial (not the local player's)"}`), ws & Os.Vd.TwoD ? this.start(Ts, !1, Ks, Ds, ls, vs, iQ(Ts)) : this.startSpa … [truncated]
+             const Sx = 0 !== (Kx & Ix.be.Loop);
+             (0, GH.o)("audio") && PH[rx].startsWith("water") && (0, GH.j)("audio", `water: play ${PH[rx]} volume ${cx.toFixed(2)}${Sx?" loop":""}${Kx&Ix.be.TwoD?"":" spatial (not the local player's)"}`), Kx & Ix.be.TwoD ? this.start(rx, !1, cx, hx, Jx, Sx, pH(rx)) : this.startSpa … [truncated]
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1893` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1854) · [Before (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1893)

```diff
-             void 0 !== ws && this.fade(ws, Qs, fs, 0 !== (Ts & Os.Sd.StopAfter))
+             void 0 !== Kx && this.fade(Kx, Hx, Ox, 0 !== (rx & Ix.Zd.StopAfter))
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1935` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1896) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1935)

```diff
-               of Qs) this.howls.delete(ss), "loaded" === fs.state() ? (0, LQ.f)(fs) : fs.unload()
+               of Hx) this.howls.delete(xx), "loaded" === Ox.state() ? (0, uH.d)(Ox) : Ox.unload()
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1939` → after: `L1900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1900) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1939)

```diff
-         if (ss < Os.o.PlaySound || ss > Os.o.SoundReset) return !1;
+         if (xx < Ix.k.PlaySound || xx > Ix.k.SoundReset) return !1;
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1941` → after: `L1902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1902) · [Before (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1941)

```diff
-           return (0, Os.ce)(ss, Qs, fs, Ts, this.handlers)
+           return (0, Ix.ne)(xx, Hx, Ox, rx, this.handlers)
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1947` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1908) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1947)

```diff
-         const Qs = 0 !== Os.w.underwater(ss, 0);
+         const Hx = 0 !== Ix.v.underwater(xx, 0);
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1949` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1910) · [Before (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1949)

```diff
-         const fs = 0 !== Os.w.waterNear(ss, 0);
+         const Ox = 0 !== Ix.v.waterNear(xx, 0);
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1951` → after: `L1912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1912) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1951)

```diff
-           for (const ss of VQ([rQ.b])) {
+           for (const xx of EH([MH.d])) {
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1959` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1920) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1959)

```diff
-         for (let Ks = 0; Ks < 3; Ks++) Ts[2 - Ks] = Os.w.listener(ss, 0, Ks), Ts[5 - Ks] = Os.w.forward(ss, 0, Ks), Ts[8 - Ks] = Os.w.up(ss, 0, Ks);
+         for (let cx = 0; cx < 3; cx++) rx[2 - cx] = Ix.v.listener(xx, 0, cx), rx[5 - cx] = Ix.v.forward(xx, 0, cx), rx[8 - cx] = Ix.v.up(xx, 0, cx);
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1973` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1934) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1973)

```diff
-         if (null === ls) return xQ.d;
+         if (null === Jx) return nH.c;
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1975` → after: `L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1936) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1975)

```diff
-           vs = ls[1] > 1 ? ls : null;
+           Sx = Jx[1] > 1 ? Jx : null;
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1985-L1986` → after: `L1946-L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1946-L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1946-L1947) · [Before (L1985-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1985-L1986)

```diff
-           as = fs[2];
-         if (!Number.isFinite(Us) || !Number.isFinite(Hs) || !Number.isFinite(as)) return xQ.d;
+           ix = Ox[2];
+         if (!Number.isFinite(Dx) || !Number.isFinite(ox) || !Number.isFinite(ix)) return nH.c;
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1991-L1995` → after: `L1952-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1952-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1952-L1956) · [Before (L1991-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1991-L1995)

```diff
-             fs = as - Ts[2];
-           if (Bs = ss * ss + Qs * Qs + fs * fs, Bs > ws * ws) return xQ.d
-         } else Bs = this.earDistSq(Us, Hs, as);
-         const Os = this.startSpatial(Fs, Qs, 0, 1, Ks, Us, Hs, as, Ds, Bs, vs);
-         return Os ? this.gameSound(Os.howl, Os.id, !0) : xQ.d
+             Ox = ix - rx[2];
+           if (Xx = xx * xx + Hx * Hx + Ox * Ox, Xx > Kx * Kx) return nH.c
+         } else Xx = this.earDistSq(Dx, ox, ix);
+         const Ix = this.startSpatial(tx, Hx, 0, 1, cx, Dx, ox, ix, hx, Xx, Sx);
+         return Ix ? this.gameSound(Ix.howl, Ix.id, !0) : nH.c
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2025` → after: `L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1986) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025)

```diff
-             const ls = this.level > 0 ? fs / this.level : fs > 0 && null !== (Ds = null === (Ks = this.live.get(Qs)) || void 0 === Ks ? void 0 : Ks.rel) && void 0 !== Ds ? Ds : 0;
+             const Jx = this.level > 0 ? Ox / this.level : Ox > 0 && null !== (hx = null === (cx = this.live.get(Hx)) || void 0 === cx ? void 0 : cx.rel) && void 0 !== hx ? hx : 0;
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2031` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1992) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031)

```diff
-               return ss > 0 && ss < 1 / 0 ? ss : 1
+               return xx > 0 && xx < 1 / 0 ? xx : 1
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2036` → after: `L1997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1997) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2036)

```diff
-             return (null !== (ss = null === (fs = this.live.get(Qs)) || void 0 === fs ? void 0 : fs.rel) && void 0 !== ss ? ss : 0) * this.level
+             return (null !== (xx = null === (Ox = this.live.get(Hx)) || void 0 === Ox ? void 0 : Ox.rel) && void 0 !== xx ? xx : 0) * this.level
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2040` → after: `L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2001) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2040)

```diff
-             return null !== (ss = null === (fs = this.live.get(Qs)) || void 0 === fs ? void 0 : fs.rel) && void 0 !== ss ? ss : 0
+             return null !== (xx = null === (Ox = this.live.get(Hx)) || void 0 === Ox ? void 0 : Ox.rel) && void 0 !== xx ? xx : 0
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2047` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2008) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2047)

```diff
-                 refDistance: MQ.e
+                 refDistance: IH.d
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2062` → after: `L2023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2023) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2062)

```diff
-         let as = null;
+         let ix = null;
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2065-L2067` → after: `L2026-L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2026-L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2026-L2028) · [Before (L2065-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2065-L2067)

```diff
-           const fs = CQ[ss] === bQ ? null : (0, uQ.f)(jQ[ss]),
-             Ts = (0, uQ.c)(WQ(Qs), Math.sqrt(vs), Fs);
-           if (as = new XQ(fs, Ts, this.now(), Hs, this.voiceHost), !this.voices.admit(as)) return null
+           const Ox = zH[xx] === VH ? null : (0, QH.g)(PH[xx]),
+             rx = (0, QH.e)(wH(Hx), Math.sqrt(Sx), tx);
+           if (ix = new BH(Ox, rx, this.now(), ox, this.voiceHost), !this.voices.admit(ix)) return null
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2070` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2070)

```diff
-         return as && (as.id = Bs.id, as.direct = "loaded" === Hs.state() && !Hs._playLock), Hs.pannerAttr({
+         return ix && (ix.id = Xx.id, ix.direct = "loaded" === ox.state() && !ox._playLock), ox.pannerAttr({
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2075` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2036) · [Before (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2075)

```diff
-         }, Bs.id), Hs.pos(ls, Ks, Ds, Bs.id), !ws && this.posed && (0, JQ.k)() && (0, JQ.g)(cQ[CQ[ss]], jQ[ss], Ds - this.pose[2], ls - this.pose[0]), Bs
+         }, Xx.id), ox.pos(Jx, cx, hx, Xx.id), !Kx && this.posed && (0, bH.i)() && (0, bH.g)(TH[zH[xx]], PH[xx], hx - this.pose[2], Jx - this.pose[0]), Xx
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2181-L2182` → after: `L2142-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2142-L2143) · [Before (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2181-L2182)

```diff
-     var SQ = fs(42990),
-       sf = fs(41199);
+     var kH = Ox(43340),
+       yH = Ox(41508);
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2185` → after: `L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2146) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2185)

```diff
-         this.key = ss, this.model = Qs, this.host = Ts, this.gH = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Nls = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, … [truncated]
+         this.key = xx, this.model = Hx, this.host = rx, this.ji = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.jJx = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, … [truncated]
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2191` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2152) · [Before (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191)

```diff
-         !this.nO && ss >= 0 && ss < this.gH && ss < Os.kc.Max && this.qO(ss, ss + 1)
+         !this.wI && xx >= 0 && xx < this.ji && xx < Ix.qc.Max && this.oj(xx, xx + 1)
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2194-L2195` → after: `L2155-L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2155-L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2155-L2156) · [Before (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2194-L2195)

```diff
-         if (this.nO) return;
-         (ss = Math.min(Math.max(Math.floor(ss), 0), this.gH, Os.kc.Max)) > this.count && this.qO(this.count, ss), this.count = ss;
+         if (this.wI) return;
+         (xx = Math.min(Math.max(Math.floor(xx), 0), this.ji, Ix.qc.Max)) > this.count && this.oj(this.count, xx), this.count = xx;
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2200` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2161) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200)

```diff
-         } = this, ws = this.Nls !== ss, Ds = fs[0] !== Qs[0] || fs[1] !== Qs[1] || fs[2] !== Qs[2];
+         } = this, Kx = this.jJx !== xx, hx = Ox[0] !== Hx[0] || Ox[1] !== Hx[1] || Ox[2] !== Hx[2];
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2211-L2213` → after: `L2172-L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2172-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2172-L2174) · [Before (L2211-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2211-L2213)

```diff
-             Qs = ss * BQ.c,
-             fs = Us * Os.kc.Bytes,
-             ws = 0 !== Fs[Qs + BQ.d] ? Os.kc.Hidden : 0;
+             Hx = xx * oH.e,
+             Ox = Dx * Ix.qc.Bytes,
+             Kx = 0 !== tx[Hx + oH.f] ? Ix.qc.Hidden : 0;
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2216` → after: `L2177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2177) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216)

```diff
-         if ((0, Os.De)(Ks, 0, this.key, ss, Qs, ls, this.tailOf(ls))) {
+         if ((0, Ix.Ne)(cx, 0, this.key, xx, Hx, Jx, this.tailOf(Jx))) {
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2218` → after: `L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2179) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2218)

```diff
-           Ts.length = 0, this.Nls = ss, fs[0] = Qs[0], fs[1] = Qs[1], fs[2] = Qs[2]
+           rx.length = 0, this.jJx = xx, Ox[0] = Hx[0], Ox[1] = Hx[1], Ox[2] = Hx[2]
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2222` → after: `L2183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2183) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2222)

```diff
-         (ss = Math.ceil(ss)) <= this.gH || this.nO || (this.records = (0, sf.d)(this.records, new Float32Array(ss * BQ.c)), this.isDirty = (0, sf.d)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * Os.kc.Bytes), this.tailView = new DataView(this.tail.buffer), th … [truncated]
+         (xx = Math.ceil(xx)) <= this.ji || this.wI || (this.records = (0, yH.e)(this.records, new Float32Array(xx * oH.e)), this.isDirty = (0, yH.e)(this.isDirty, new Uint8Array(xx)), this.tail = new Uint8Array(xx * Ix.qc.Bytes), this.tailView = new DataView(this.tail.buffer), th … [truncated]
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2225` → after: `L2186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2186) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2225)

```diff
-         this.nO || (this.nO = !0, this.host.nO(this, this.made ? this.key : null))
+         this.wI || (this.wI = !0, this.host.wI(this, this.made ? this.key : null))
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2234` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2195) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2234)

```diff
-           this.made = (0, Os.Ke)(ss, 0, this.key, Qs, fs, Ts)
+           this.made = (0, Ix.Qe)(xx, 0, this.key, Hx, Ox, rx)
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2239` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2239)

```diff
-         const Qs = ss * Os.kc.Bytes;
+         const Hx = xx * Ix.qc.Bytes;
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2250-L2251` → after: `L2211-L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2211-L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2211-L2212) · [Before (L2250-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2250-L2251)

```diff
-     var ff = fs(636),
-       Tf = fs(44096);
+     var xO = Ox(724),
+       HO = Ox(44509);
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2270` → after: `L2231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2231) · [Before (L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2270)

```diff
-           lifeform: Us.j.indexOf(ss)
+           lifeform: Dx.p.indexOf(xx)
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2296` → after: `L2257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2257) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296)

```diff
-         this.key = ss, this.source = Qs, this.scale = fs, this.host = Ts, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Df, this.perch = null, this.owed = 1, this.nO = !1, this.sync()
+         this.key = xx, this.source = Hx, this.scale = Ox, this.host = rx, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = rO, this.perch = null, this.owed = 1, this.wI = !1, this.sync()
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2299` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2260) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2299)

```diff
-         this.nO || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = Qs, this.owed |= 2, this.sync())
+         this.wI || (this.feet[0] = xx[0], this.feet[1] = xx[1], this.feet[2] = xx[2], this.yaw = Hx, this.owed |= 2, this.sync())
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2302` → after: `L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2263) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302)

```diff
-         this.nO || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
+         this.wI || xx === this.visible || (this.visible = xx, this.owed |= 4, this.sync())
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2305` → after: `L2266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2266) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305)

```diff
-         this.nO || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? Df : wf.encode(ss), this.owed |= 16, this.sync())
+         this.wI || xx === this.clip || (this.clip = xx, this.clipBytes = null === xx ? rO : OO.encode(xx), this.owed |= 16, this.sync())
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2308` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2269) · [Before (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2308)

```diff
-         this.nO || (this.perch = ss, this.owed |= 32, this.sync())
+         this.wI || (this.perch = xx, this.owed |= 32, this.sync())
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2311` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2272) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311)

```diff
-         this.nO || (this.nO = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.wI || (this.wI = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2315` → after: `L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2276) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2315)

```diff
-         return this.write(ss) ? (this.host.settled(this, this.nO), !0) : (this.host.owes(this), !1)
+         return this.write(xx) ? (this.host.settled(this, this.wI), !0) : (this.host.owes(this), !1)
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2320` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2281) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320)

```diff
-           if (!("lifeform" in this.source ? (0, Os.Pe)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, Os.me)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, Ix.Ze)(xx, 0, this.key, this.source.lifeform, this.scale) : (0, Ix.ye)(xx, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2326` → after: `L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2287) · [Before (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2326)

```diff
-         } = this, Ts = (2 & Qs ? Os.Jc.Pose : 0) | (4 & Qs ? Os.Jc.Visible : 0) | (16 & Qs ? Os.Jc.Clip : 0) | (32 & Qs ? Os.Jc.Perch : 0);
+         } = this, rx = (2 & Hx ? Ix.Yc.Pose : 0) | (4 & Hx ? Ix.Yc.Visible : 0) | (16 & Hx ? Ix.Yc.Clip : 0) | (32 & Hx ? Ix.Yc.Perch : 0);
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2329` → after: `L2290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2290) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2329)

```diff
-           if (!(0, Os.Oe)(ss, 0, this.key, Ts, this.visible ? 1 : 0, fs ? 1 : 0, this.feet, this.yaw, fs ? this.host.serverId(fs.MD) : 0, null !== (ws = null === fs || void 0 === fs ? void 0 : fs.offset) && void 0 !== ws ? ws : Kf, null !== (Ds = null === fs || void 0 === fs ? vo … [truncated]
+           if (!(0, Ix.We)(xx, 0, this.key, rx, this.visible ? 1 : 0, Ox ? 1 : 0, this.feet, this.yaw, Ox ? this.host.serverId(Ox.ih) : 0, null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.offset) && void 0 !== Kx ? Kx : KO, null !== (hx = null === Ox || void 0 === Ox ? vo … [truncated]
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2333` → after: `L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2294) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333)

```diff
-           if (!(0, Os.Le)(ss, 0, this.key)) return !1;
+           if (!(0, Ix.Se)(xx, 0, this.key)) return !1;
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2339` → after: `L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2300) · [Before (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339)

```diff
-     var vf = fs(43232);
+     var JO = Ox(43598);
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2342` → after: `L2303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2303) · [Before (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2342)

```diff
-       return (0, vf.b)(), (0, Os.xf)(ss, Qs, fs, Ts)
+       return (0, JO.b)(), (0, Ix.Mf)(xx, Hx, Ox, rx)
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2344-L2345` → after: `L2305-L2306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2305-L2306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305-L2306) · [Before (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2344-L2345)

```diff
-     var Hf = fs(42981),
-       af = fs(43242);
+     var SO = Ox(43330),
+       DO = Ox(43610);
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2358` → after: `L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2319) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2358)

```diff
-     const jf = OQ.f;
+     const aO = iH.e;
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2361-L2362` → after: `L2322-L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2322-L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2322-L2323) · [Before (L2361-L2362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2361-L2362)

```diff
-       const Qs = OQ.b[ss],
-         fs = Qs && OQ.f[Qs.mainMultiblock];
+       const Hx = iH.d[xx],
+         Ox = Hx && iH.e[Hx.mainMultiblock];
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2372` → after: `L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333) · [Before (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2372)

```diff
-       if (null === ss || void 0 === ss) return Os.Qc;
+       if (null === xx || void 0 === xx) return Ix.bd;
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2374` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2335) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2374)

```diff
-       return Number.isInteger(Qs) && Qs >= -2147483648 && Qs <= 2147483647 && String(Qs) === String(ss) ? Qs : Os.Qc
+       return Number.isInteger(Hx) && Hx >= -2147483648 && Hx <= 2147483647 && String(Hx) === String(xx) ? Hx : Ix.bd
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2378` → after: `L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2378)

```diff
-       return (0, Os.Gf)(ss, 0, Qs, null !== fs && void 0 !== fs ? fs : Number.NaN)
+       return (0, Ix.Xf)(xx, 0, Hx, null !== Ox && void 0 !== Ox ? Ox : Number.NaN)
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2386` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2347) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2386)

```diff
-           nO: (ss, Qs) => {
+           wI: (xx, Hx) => {
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2395` → after: `L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2356) · [Before (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2395)

```diff
-         if (!this.isLocal(ss)) throw new Error(`Attempted to ${Qs} for a player that is not the local player`)
+         if (!this.isLocal(xx)) throw new Error(`Attempted to ${Hx} for a player that is not the local player`)
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2398-L2399` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2359-L2360) · [Before (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2398-L2399)

```diff
-         const Qs = this.api.oN(ss);
-         if (!Qs) throw new Error(`Entity ${ss} has no replicated position`);
+         const Hx = this.api.fW(xx);
+         if (!Hx) throw new Error(`Entity ${xx} has no replicated position`);
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2417` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2378) · [Before (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2417)

```diff
-         this.assertLocal(ss, "open shop"), Ks.k.oU("showShopFromServer", {
+         this.assertLocal(xx, "open shop"), cx.j.ao("showShopFromServer", {
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2419` → after: `L2380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2380) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2419)

```diff
-           TK: fs
+           xc: Ox
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2428` → after: `L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2389) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2428)

```diff
-         Ks.k.oU("chat", {
+         cx.j.ao("chat", {
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2437` → after: `L2398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2398) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2437)

```diff
-         return Qs === Os.Qc ? void 0 : (0, SQ.j)(this.api, Qs)
+         return Hx === Ix.bd ? void 0 : (0, kH.f)(this.api, Hx)
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2441` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2402) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2441)

```diff
-         return fs !== Os.Qc && (0, SQ.h)(this.api, fs, Qs)
+         return Ox !== Ix.bd && (0, kH.d)(this.api, Ox, Hx)
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2450` → after: `L2411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2411) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2450)

```diff
-         if (!this.chunks.dataCleared(ss, Qs, fs)) return (0, SQ.e)(this.api, ss, Qs, fs)
+         if (!this.chunks.dataCleared(xx, Hx, Ox)) return (0, kH.b)(this.api, xx, Hx, Ox)
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2457-L2458` → after: `L2418-L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2418-L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2418-L2419) · [Before (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2457-L2458)

```diff
-         if (!Object.hasOwn(Os.fd, fs)) throw new Error(`Unknown other-entity setting ${fs}`);
-         const ws = Os.fd[fs],
+         if (!Object.hasOwn(Ix.pd, Ox)) throw new Error(`Unknown other-entity setting ${Ox}`);
+         const Kx = Ix.pd[Ox],
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2460-L2462` → after: `L2421-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2421-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2421-L2423) · [Before (L2460-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2460-L2462)

```diff
-         if (Ds === Os.Qc || !this.deps.beforeWrite()) return;
-         const Ks = (0, Vs.c)(Ts);
-         if (Ks.length > 16384) throw new Error(`The other-entity setting ${fs}'s value is over 16384 bytes`);
+         if (hx === Ix.bd || !this.deps.beforeWrite()) return;
+         const cx = (0, Ex.f)(rx);
+         if (cx.length > 16384) throw new Error(`The other-entity setting ${Ox}'s value is over 16384 bytes`);
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2477` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2438) · [Before (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2477)

```diff
-         return this.isLocal(ss) && 0 === (Os.s.playerFlags(fs, 0) & Os.yd.FreeCam) ? Os.s.heading(fs, 0) : null
+         return this.isLocal(xx) && 0 === (Ix.r.playerFlags(Ox, 0) & Ix.Id.FreeCam) ? Ix.r.heading(Ox, 0) : null
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2482` → after: `L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2443) · [Before (L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2482)

```diff
-         return fs > 0 ? fs : null
+         return Ox > 0 ? Ox : null
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2486` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2447) · [Before (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2486)

```diff
-         return Qs === Os.Qc || this.api.queries.directorEntity(Qs) < Os.sb.BYTES ? null : this.api.scratchData(Os.sb.BYTES, "the drawn DirectorEntity")
+         return Hx === Ix.bd || this.api.queries.directorEntity(Hx) < Ix.sb.BYTES ? null : this.api.scratchData(Ix.sb.BYTES, "the drawn DirectorEntity")
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2490` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2451) · [Before (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2490)

```diff
-         return Qs !== Os.Qc && 1 === this.api.queries.entityDrawn(Qs)
+         return Hx !== Ix.bd && 1 === this.api.queries.entityDrawn(Hx)
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2497` → after: `L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2458) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2497)

```diff
-         return null !== (Qs = (0, af.i)(ss)) && void 0 !== Qs ? Qs : null
+         return null !== (Hx = (0, DO.j)(xx)) && void 0 !== Hx ? Hx : null
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2500-L2503` → after: `L2461-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2461-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2461-L2464) · [Before (L2500-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2500-L2503)

```diff
-         const ss = Os.s.playerFlags(this.api.apiView, 0);
-         return 0 === (ss & Os.yd.Replay) && this.api.readDrawnPosition(this.api.localId, Af) ? {
-           onGround: 0 !== (ss & Os.yd.OnGround),
-           jumpHeld: 0 !== (ss & Os.yd.JumpHeld)
+         const xx = Ix.r.playerFlags(this.api.apiView, 0);
+         return 0 === (xx & Ix.Id.Replay) && this.api.readDrawnPosition(this.api.localId, XO) ? {
+           onGround: 0 !== (xx & Ix.Id.OnGround),
+           jumpHeld: 0 !== (xx & Ix.Id.JumpHeld)
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2507` → after: `L2468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2468) · [Before (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2507)

```diff
-         return (0, AQ.u)(this.deps.localPhysicsType())
+         return (0, XH.y)(this.deps.localPhysicsType())
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2509-L2510` → after: `L2470-L2471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2470-L2471) · [Before (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2509-L2510)

```diff
-       WTs(ss) {
-         return this.isLocal(ss) ? this.items.Vl() : null
+       Vrx(xx) {
+         return this.isLocal(xx) ? this.items.UJ() : null
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2520` → after: `L2481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481) · [Before (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2520)

```diff
-         return !1 === this.api.isAlive(this.api.localId) ? null : this.items.Vl()
+         return !1 === this.api.isAlive(this.api.localId) ? null : this.items.UJ()
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2524` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2485) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2524)

```diff
-         const fs = (0, yQ.d)(Ts.d.get("crosshairGameView"), Ts.d.get("crosshairShownOverride"));
+         const Ox = (0, jH.e)(rx.b.get("crosshairGameView"), rx.b.get("crosshairShownOverride"));
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2529-L2531` → after: `L2490-L2492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2490-L2492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2490-L2492) · [Before (L2529-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2529-L2531)

```diff
-           ls = 0 === (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.ZoomFirstPerson),
-           Fs = null !== (Qs = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Qs ? Qs : null;
-         return (0, yQ.i)({
+           Jx = 0 === (Ix.r.playerFlags(this.api.apiView, 0) & Ix.Id.ZoomFirstPerson),
+           tx = null !== (Hx = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Hx ? Hx : null;
+         return (0, jH.j)({
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2534` → after: `L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2495) · [Before (L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2534)

```diff
-         }, ls, (0, eQ.b)(), Fs)
+         }, Jx, (0, NH.e)(), tx)
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2537` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2498) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2537)

```diff
-         Ts.d.set({
+         rx.b.set({
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2554` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2515) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2554)

```diff
-         if (this.isLocal(ss)) return 0 !== (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.Crouching);
+         if (this.isLocal(xx)) return 0 !== (Ix.r.playerFlags(this.api.apiView, 0) & Ix.Id.Crouching);
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2556` → after: `L2517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2517) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2556)

```diff
-         return Qs !== Os.Qc && 1 === this.api.queries.entityCrouching(Qs)
+         return Hx !== Ix.bd && 1 === this.api.queries.entityCrouching(Hx)
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2562` → after: `L2523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2523) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2562)

```diff
-         return 0 !== (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.AttemptingBreak)
+         return 0 !== (Ix.r.playerFlags(this.api.apiView, 0) & Ix.Id.AttemptingBreak)
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2565` → after: `L2526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2526) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2565)

```diff
-         return this.live.Cfs()
+         return this.live.WOx()
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2569` → after: `L2530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2530) · [Before (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569)

```diff
-         for (let Qs = 0; Qs < 3; Qs++) yf.origin[Qs] = Os.s.Vfs(ss, 0, Qs), yf.direction[Qs] = Os.s.actionDir(ss, 0, Qs);
+         for (let Hx = 0; Hx < 3; Hx++) jO.origin[Hx] = Ix.r.ROx(xx, 0, Hx), jO.direction[Hx] = Ix.r.actionDir(xx, 0, Hx);
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2585-L2586` → after: `L2546-L2547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2546-L2547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2546-L2547) · [Before (L2585-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2585-L2586)

```diff
-       BTs(ss, Qs, fs, Ts, ws) {
-         return 1 === this.api.queries.terrainBlocked(Ts, ss, Qs, fs, kf(null !== ws && void 0 !== ws ? ws : null))
+       orx(xx, Hx, Ox, rx, Kx) {
+         return 1 === this.api.queries.terrainBlocked(rx, xx, Hx, Ox, zO(null !== Kx && void 0 !== Kx ? Kx : null))
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2601` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2562) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2601)

```diff
-         return this.chunks.hl(ss, Qs, fs)
+         return this.chunks.uJ(xx, Hx, Ox)
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2607` → after: `L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2568) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2607)

```diff
-         return 1 === Ts ? Ks : Ks.rate(Ts)
+         return 1 === rx ? cx : cx.rate(rx)
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2616-L2619` → after: `L2577-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2577-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2577-L2580) · [Before (L2616-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2616-L2619)

```diff
-         if (!Ks) return xQ.d;
-         const ls = null === fs || void 0 === fs ? void 0 : fs.bs,
-           Fs = null !== (ws = null === fs || void 0 === fs ? void 0 : fs.maxHearDist) && void 0 !== ws ? ws : MQ.d,
-           vs = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.refDistance) && void 0 !== Ds ? Ds : MQ.e;
+         if (!cx) return nH.c;
+         const Jx = null === Ox || void 0 === Ox ? void 0 : Ox.wx,
+           tx = null !== (Kx = null === Ox || void 0 === Ox ? void 0 : Ox.maxHearDist) && void 0 !== Kx ? Kx : IH.c,
+           Sx = null !== (hx = null === Ox || void 0 === Ox ? void 0 : Ox.refDistance) && void 0 !== hx ? hx : IH.d;
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2625` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2586) · [Before (L2625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2625)

```diff
-             if (!this.api.readPosition(ss, Bf)) return xQ.d;
+             if (!this.api.readPosition(xx, oO)) return nH.c;
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2635-L2636` → after: `L2596-L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2596-L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2596-L2597) · [Before (L2635-L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2635-L2636)

```diff
-           if (0 === Os.s.viewProj(ss, 0, 3) && 0 === Os.s.viewProj(ss, 0, 7) && 0 === Os.s.viewProj(ss, 0, 11)) return null;
-           for (let Qs = 0; Qs < 3; Qs++) Of[Qs] = Os.s.eye(ss, 0, Qs)
+           if (0 === Ix.r.viewProj(xx, 0, 3) && 0 === Ix.r.viewProj(xx, 0, 7) && 0 === Ix.r.viewProj(xx, 0, 11)) return null;
+           for (let Hx = 0; Hx < 3; Hx++) iO[Hx] = Ix.r.eye(xx, 0, Hx)
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2638` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2599) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2638)

```diff
-         return Number.isFinite(Of[0] + Of[1] + Of[2]) ? Of : null
+         return Number.isFinite(iO[0] + iO[1] + iO[2]) ? iO : null
```

#### 263. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2641` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2602) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2641)

```diff
-         if (!Number.isInteger(Ts) || Ts < 0 || Ts > 65535) throw new Error(`Invalid block id ${Ts}`);
+         if (!Number.isInteger(rx) || rx < 0 || rx > 65535) throw new Error(`Invalid block id ${rx}`);
```

#### 264. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2647` → after: `L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2608) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2647)

```diff
-         if (1 === this.api.queries.xM(ws, Ds, Ks, Ts)) {
+         if (1 === this.api.queries.rA(Kx, hx, cx, rx)) {
```

#### 265. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2676` → after: `L2637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2637) · [Before (L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2676)

```diff
-                 look: Os.Xb.FlatOnTop,
+                 look: Ix.$b.FlatOnTop,
```

#### 266. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2679` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2640) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2679)

```diff
-                 look: Os.Xb.FlatOpaque,
+                 look: Ix.$b.FlatOpaque,
```

#### 267. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2682` → after: `L2643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2643) · [Before (L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2682)

```diff
-                 look: Os.Xb.Flat,
+                 look: Ix.$b.Flat,
```

#### 268. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2687` → after: `L2648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2648) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2687)

```diff
-                 look: Os.Xb.Chevrons, colour: [...(0, nQ.d)(ss.colour), ss.alpha]
+                 look: Ix.$b.Chevrons, colour: [...(0, AH.b)(xx.colour), xx.alpha]
```

#### 269. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2691` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2652) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2691)

```diff
-                 look: Os.Xb.FurnaceFire, colour: [1, 1, 1, 1]
+                 look: Ix.$b.FurnaceFire, colour: [1, 1, 1, 1]
```

#### 270. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2703` → after: `L2664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2664) · [Before (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2703)

```diff
-             const Qs = null !== (ls = ss.uvs) && void 0 !== ls ? ls : [];
+             const Hx = null !== (Jx = xx.uvs) && void 0 !== Jx ? Jx : [];
```

#### 271. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2706` → after: `L2667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2667) · [Before (L2706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2706)

```diff
-               Ks.setFloat32(4 * (3 * fs + ss), null !== (Fs = Qs[ss]) && void 0 !== Fs ? Fs : 0, !0)
+               cx.setFloat32(4 * (3 * Ox + xx), null !== (tx = Hx[xx]) && void 0 !== tx ? tx : 0, !0)
```

#### 272. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2711-L2712` → after: `L2672-L2673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2672-L2673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2672-L2673) · [Before (L2711-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2711-L2712)

```diff
-         }(ss, (0, BQ.g)(Qs));
-         return (0, Os.ue)(ws, 0, Ts, Ds, Ks, fs, ls, ss.indices.length, Fs) && this.liveMeshes.add(Ts), Ts
+         }(xx, (0, oH.i)(Hx));
+         return (0, Ix.Ge)(Kx, 0, rx, hx, cx, Ox, Jx, xx.indices.length, tx) && this.liveMeshes.add(rx), rx
```

#### 273. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2719-L2721` → after: `L2680-L2682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2680-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2680-L2682) · [Before (L2719-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2719-L2721)

```diff
-         Qs.anchor && (ws |= Os.Yb.Anchor, ef[0] = Qs.anchor[0], ef[1] = Qs.anchor[1], ef[2] = Qs.anchor[2]), void 0 !== Qs.visible && (ws |= Os.Yb.Visible), Qs.uvOffset && (ws |= Os.Yb.UvOffset, nf[0] = Qs.uvOffset[0], nf[1] = Qs.uvOffset[1]);
-         const Ds = null !== (fs = Qs.visibility) && void 0 !== fs ? fs : 1;
-         void 0 !== Qs.visibility && (ws |= Os.Yb.Visibility), Qs.scale && (ws |= Os.Yb.Scale, Nf[0] = Qs.scale[0], Nf[1] = Qs.scale[1], Nf[2] = Qs.scale[2]), 0 !== ws && (0, Os.ze)(Ts, 0, ss, ws, Qs.visible ? 1 : 0, ef, nf, Ds, Nf)
+         Hx.anchor && (Kx |= Ix.ac.Anchor, NO[0] = Hx.anchor[0], NO[1] = Hx.anchor[1], NO[2] = Hx.anchor[2]), void 0 !== Hx.visible && (Kx |= Ix.ac.Visible), Hx.uvOffset && (Kx |= Ix.ac.UvOffset, AO[0] = Hx.uvOffset[0], AO[1] = Hx.uvOffset[1]);
+         const hx = null !== (Ox = Hx.visibility) && void 0 !== Ox ? Ox : 1;
+         void 0 !== Hx.visibility && (Kx |= Ix.ac.Visibility), Hx.scale && (Kx |= Ix.ac.Scale, fO[0] = Hx.scale[0], fO[1] = Hx.scale[1], fO[2] = Hx.scale[2]), 0 !== Kx && (0, Ix.Ie)(rx, 0, xx, Kx, Hx.visible ? 1 : 0, NO, AO, hx, fO)
```

#### 274. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2725` → after: `L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2686) · [Before (L2725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2725)

```diff
-         Qs && !(0, Os.ve)(Qs, 0, ss) || this.liveMeshes.delete(ss)
+         Hx && !(0, Ix.He)(Hx, 0, xx) || this.liveMeshes.delete(xx)
```

#### 275. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2780` → after: `L2741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2741) · [Before (L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2780)

```diff
-         const Qs = `${ss.colour} ${ss.alpha}`;
+         const Hx = `${xx.colour} ${xx.alpha}`;
```

#### 276. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2789` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2750) · [Before (L2789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2789)

```diff
-               as = Fs[1] - fs + .04,
+               ix = tx[1] - Ox + .04,
```

#### 277. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2794` → after: `L2755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2755) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2794)

```diff
-             ws.push(Hs - .5 * vs + Os, as, Bs - .5 * Us + As), ws.push(Hs - .5 * vs - Os, as, Bs - .5 * Us - As), ws.push(Hs + .5 * vs + Os, as, Bs + .5 * Us + As), ws.push(Hs + .5 * vs - Os, as, Bs + .5 * Us - As), Ds.push(0, Ms, 1, Ms, 0, ys, 1, ys), Ks.push(es, es + 1, es + 2, … [truncated]
+             Kx.push(ox - .5 * Sx + Ix, ix, Xx - .5 * Dx + jx), Kx.push(ox - .5 * Sx - Ix, ix, Xx - .5 * Dx - jx), Kx.push(ox + .5 * Sx + Ix, ix, Xx + .5 * Dx + jx), Kx.push(ox + .5 * Sx - Ix, ix, Xx + .5 * Dx - jx), hx.push(0, Nx, 1, Nx, 0, Ax, 1, Ax), cx.push(fx, fx + 1, fx + 2, … [truncated]
```

#### 278. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2822` → after: `L2783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2783) · [Before (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2822)

```diff
-         for (; fs < ss.length && (0, Os.Ge)(Qs, 0, ss[fs]);) fs++;
+         for (; Ox < xx.length && (0, Ix.Oe)(Hx, 0, xx[Ox]);) Ox++;
```

#### 279. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2826` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2787) · [Before (L2826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2826)

```diff
-           (Ts ? (0, Os.Kf)(Qs, 0, Ts.width, Ts.alpha, 1, Ts.endAtSolidFace ? 1 : 0) : (0, Os.Kf)(Qs, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
+           (rx ? (0, Ix.Yf)(Hx, 0, rx.width, rx.alpha, 1, rx.endAtSolidFace ? 1 : 0) : (0, Ix.Yf)(Hx, 0, 0, 0, 0, 0)) && (this.pendingStyle = void 0)
```

#### 280. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2829` → after: `L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2790) · [Before (L2829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2829)

```diff
-         void 0 !== ws && (0, Os.Df)(Qs, 0, null !== ws && void 0 !== ws ? ws : 0, null === ws ? 1 : 0) && (this.pendingFar = void 0);
+         void 0 !== Kx && (0, Ix.Uf)(Hx, 0, null !== Kx && void 0 !== Kx ? Kx : 0, null === Kx ? 1 : 0) && (this.pendingFar = void 0);
```

#### 281. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2831` → after: `L2792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2792) · [Before (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2831)

```diff
-         void 0 !== Ds && (0, Os.he)(Qs, 0, Ds.direction, Ds.ms) && (this.pendingTurn = void 0)
+         void 0 !== hx && (0, Ix.qe)(Hx, 0, hx.direction, hx.ms) && (this.pendingTurn = void 0)
```

#### 282. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2836` → after: `L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2797) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2836)

```diff
-         fs && Ts !== Os.Qc && (0, Os.Qf)(fs, 0, Ts, Qs)
+         Ox && rx !== Ix.bd && (0, Ix.cg)(Ox, 0, rx, Hx)
```

#### 283. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2841` → after: `L2802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2802) · [Before (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2841)

```diff
-         fs && Ts !== Os.Qc && hf(fs, Ts, Qs)
+         Ox && rx !== Ix.bd && WO(Ox, rx, Hx)
```

#### 284. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2857` → after: `L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2818) · [Before (L2857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2857)

```diff
-         return Qs !== Os.Qc && 1 === this.api.queries.entityInteractable(Qs)
+         return Hx !== Ix.bd && 1 === this.api.queries.entityInteractable(Hx)
```

#### 285. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2870` → after: `L2831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2831) · [Before (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2870)

```diff
-           return null !== ss && void 0 !== ss ? ss : null
+           return null !== xx && void 0 !== xx ? xx : null
```

#### 286. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2877` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2838) · [Before (L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2877)

```diff
-         return Mf[0] = Os.s.eye(ss, 0, 0), Mf[1] = Os.s.eye(ss, 0, 1), Mf[2] = Os.s.eye(ss, 0, 2), Mf
+         return IO[0] = Ix.r.eye(xx, 0, 0), IO[1] = Ix.r.eye(xx, 0, 1), IO[2] = Ix.r.eye(xx, 0, 2), IO
```

#### 287. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2880` → after: `L2841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2841) · [Before (L2880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2880)

```diff
-         return Os.s.cameraFar(this.api.apiView, 0)
+         return Ix.r.cameraFar(this.api.apiView, 0)
```

#### 288. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2893` → after: `L2854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2854) · [Before (L2893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2893)

```diff
-         this.pendingTurn = Qs && !(0, Os.he)(Qs, 0, ss.direction, ss.ms) ? ss : void 0
+         this.pendingTurn = Hx && !(0, Ix.qe)(Hx, 0, xx.direction, xx.ms) ? xx : void 0
```

#### 289. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2898` → after: `L2859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2859) · [Before (L2898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2898)

```diff
-         Qs && fs !== Os.Qc && (0, Os.ie)(Qs, 0, fs)
+         Hx && Ox !== Ix.bd && (0, Ix.re)(Hx, 0, Ox)
```

#### 290. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2903-L2905` → after: `L2864-L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2864-L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2864-L2866) · [Before (L2903-L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2903-L2905)

```diff
-         return null !== fs && Uf(fs, 0, Hf.c.Chat, (0, Vs.c)((0, Hf.l)({
-           iK: ss,
-           VK: Qs
+         return null !== Ox && tO(Ox, 0, SO.c.Chat, (0, Ex.f)((0, SO.k)({
+           Uc: xx,
+           qc: Hx
```

#### 291. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2909` → after: `L2870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2870) · [Before (L2909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2909)

```diff
-         ss.length <= 119 && this.sendChat(`/${ss}`)
+         xx.length <= 119 && this.sendChat(`/${xx}`)
```

#### 292. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2917` → after: `L2878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2878) · [Before (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2917)

```diff
-           ls = ws.hl(ss, Qs, fs),
+           Jx = Kx.uJ(xx, Hx, Ox),
```

#### 293. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2920-L2921` → after: `L2881-L2882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2881-L2882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2881-L2882) · [Before (L2920-L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2920-L2921)

```diff
-           const [Ts, Ds, vs] = [ss - Fs.x, Qs - Fs.y, fs - Fs.z], Us = jf[ws.hl(Ts, Ds, vs)], Hs = null === Us || void 0 === Us ? void 0 : Us.positions.some((ss => ss.id === ls && ss.x === Fs.x && ss.y === Fs.y && ss.z === Fs.z));
-           for (const ss of (Hs && Us ? Us : Fs.main).positions) ws.hl(Ts + ss.x, Ds + ss.y, vs + ss.z) === ss.id && Ks(Ts + ss.x, Ds + ss.y, vs + ss.z, 0, ss.id)
+           const [rx, hx, Sx] = [xx - tx.x, Hx - tx.y, Ox - tx.z], Dx = aO[Kx.uJ(rx, hx, Sx)], ox = null === Dx || void 0 === Dx ? void 0 : Dx.positions.some((xx => xx.id === Jx && xx.x === tx.x && xx.y === tx.y && xx.z === tx.z));
+           for (const xx of (ox && Dx ? Dx : tx.main).positions) Kx.uJ(rx + xx.x, hx + xx.y, Sx + xx.z) === xx.id && cx(rx + xx.x, hx + xx.y, Sx + xx.z, 0, xx.id)
```

#### 294. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2927` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2888) · [Before (L2927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2927)

```diff
-             Ks(Ts, Ds, ls, Hs.id, ws.hl(Ts, Ds, ls))
+             cx(rx, hx, Jx, ox.id, Kx.uJ(rx, hx, Jx))
```

#### 295. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2931` → after: `L2892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2892) · [Before (L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2931)

```diff
-           let Fs = ws.hl(ss, Qs + 1, fs);
+           let tx = Kx.uJ(xx, Hx + 1, Ox);
```

#### 296. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2943` → after: `L2904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2904) · [Before (L2943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2943)

```diff
-         return 0 !== ws && 0 !== Ds && Ts.blockRootId(ss) === Ts.blockRootId(Qs) ? Ks && fs !== Ds ? Ds : void 0 : 0 === Ds || !Ks && 0 !== fs ? Ks ? 0 : void 0 : Ds
+         return 0 !== Kx && 0 !== hx && rx.blockRootId(xx) === rx.blockRootId(Hx) ? cx && Ox !== hx ? hx : void 0 : 0 === hx || !cx && 0 !== Ox ? cx ? 0 : void 0 : hx
```

#### 297. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2946` → after: `L2907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2907) · [Before (L2946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2946)

```diff
-     const Lf = Os.hc + Os.ic * Os.pc.BYTES,
+     const FO = Ix.jc + Ix.nc * Ix.xc.BYTES,
```

#### 298. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2951-L2952` → after: `L2912-L2913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2912-L2913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2912-L2913) · [Before (L2951-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2951-L2952)

```diff
-         tl: 0,
-         aF: null,
+         MJ: 0,
+         Xt: null,
```

#### 299. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2956` → after: `L2917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2917) · [Before (L2956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2956)

```diff
-         get: () => () => Os.dd
+         get: () => () => Ix.ld
```

#### 300. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2968` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2929) · [Before (L2968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2968)

```diff
-         this.deps = ss, this.cs = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Os.ic), this.ids = new Uint16Array(Os.ic), this.amounts = new Uint16Array(Os.ic), this.attrRead = new Float64Array(Os.ic).fill(-1 … [truncated]
+         this.deps = xx, this.zx = [0, 0, 0], this.inaccuracy = 0, this.version = 0, this.notified = 0, this.iconChanged = !1, this.facades = new Array(Ix.nc), this.ids = new Uint16Array(Ix.nc), this.amounts = new Uint16Array(Ix.nc), this.attrRead = new Float64Array(Ix.nc).fill(-1 … [truncated]
```

#### 301. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2984` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2945) · [Before (L2984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2984)

```diff
-         return Number.isInteger(ss) && ss >= 0 && ss < this.len && 0 !== this.ids[ss] && null !== (Qs = this.facades[ss]) && void 0 !== Qs ? Qs : null
+         return Number.isInteger(xx) && xx >= 0 && xx < this.len && 0 !== this.ids[xx] && null !== (Hx = this.facades[xx]) && void 0 !== Hx ? Hx : null
```

#### 302. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2991` → after: `L2952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/db3893f78b2b7b87fbd99d2541f411c7db633bde...build/bloxd.io/2goem.1258214c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/2goem.1258214c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2952) · [Before (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/db3893f78b2b7b87fbd99d2541f411c7db633bde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2991)

```diff
-         for (let Qs = 0; Qs < Math.min(Os.md, this.len); Qs++) ss.push(this.slot(Qs));
+         for (let Hx = 0; Hx < Math.min(Ix.vd, this.len); Hx++) xx.push(this.slot(Hx));
```
