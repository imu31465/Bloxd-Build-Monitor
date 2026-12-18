# Changed — Bundle Modifications Report (Part 114 / 129)

- **Updated at**: `2026-12-19T01:32 JST`
- **Part**: `114 / 129` (**411** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 113](part-113.md) · [Part 115 →](part-115.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (145 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438-L2441` → after: `L2438-L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441) · [Before (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441)

```diff
-               maxFps: null !== (jU = sU("replayMaxFps")) && void 0 !== jU ? jU : pU.maxFps,
-               maxMacroblocks: null !== (eU = sU("replayMaxMacroblocks")) && void 0 !== eU ? eU : pU.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (nU = sU("replayCaptureBudgetMs")) && void 0 !== nU ? nU : pU.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (FU = sU("replayCaptureCostFloorMs")) && void 0 !== FU ? FU : pU.captureFrameCostFloorMs,
+               maxFps: null !== (Pe = fe("replayMaxFps")) && void 0 !== Pe ? Pe : Ye.maxFps,
+               maxMacroblocks: null !== (Ne = fe("replayMaxMacroblocks")) && void 0 !== Ne ? Ne : Ye.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (Me = fe("replayCaptureBudgetMs")) && void 0 !== Me ? Me : Ye.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (qe = fe("replayCaptureCostFloorMs")) && void 0 !== qe ? qe : Ye.captureFrameCostFloorMs,
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2456` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2456) · [Before (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2456)

```diff
-         this.videoConfig = KU && (0, yj.m)(KU), (0, Vj.o)((0, yj.p)(uU) ? "video" : "dom_only", UU), this.manifest = new hU(UU.recordingId, UU.uploadToken, !jU.dryRun, {
+         this.videoConfig = te && (0, TP.l)(te), (0, EP.f)((0, TP.p)(xe) ? "video" : "dom_only", ee), this.manifest = new we(ee.recordingId, ee.uploadToken, !Pe.dryRun, {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469)

```diff
-             if ("videoSegments" === jU) null === (nU = this.video.uploads) || void 0 === nU || nU.listed(eU.sequence, null !== (FU = eU.parts) && void 0 !== FU ? FU : null);
+             if ("videoSegments" === Pe) null === (Me = this.video.uploads) || void 0 === Me || Me.listed(Ne.sequence, null !== (qe = Ne.parts) && void 0 !== qe ? qe : null);
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         }), !jU.dryRun && ne.d.supported && (this.journal = new Oj(new ne.d, UU, this.manifest.contents, (0, BU.d)())), this.debug = function() {
+         }), !Pe.dryRun && MN.b.supported && (this.journal = new yP(new MN.b, ee, this.manifest.contents, (0, Je.e)())), this.debug = function() {
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-             this.debug.uploadedBytesByKind[UU.kind] = (null !== (eU = this.debug.uploadedBytesByKind[UU.kind]) && void 0 !== eU ? eU : 0) + UU.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(UU.meta, jU, UU.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[ee.kind] = (null !== (Ne = this.debug.uploadedBytesByKind[ee.kind]) && void 0 !== Ne ? Ne : 0) + ee.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ee.meta, Pe, ee.bytes), this.pageExi … [truncated]
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2502` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502)

```diff
-             if (console.warn(`Session replay dropped a ${UU.kind} segment: ${jU}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === UU.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (nU = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${ee.kind} segment: ${Pe}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ee.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Me = this.video.uplo … [truncated]
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-             this.stop(`uploads refused: ${UU}`)
+             this.stop(`uploads refused: ${ee}`)
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2549` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2549)

```diff
-             logStats: !0 === CU.g.getItem("replayLogStats")
+             logStats: !0 === re.k.getItem("replayLogStats")
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-           const jU = null !== (UU = (0, mU.e)() ? QU.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== UU ? UU : CU.g.getItem("replayPostHogHost");
+           const Pe = null !== (ee = (0, Be.h)() ? Ge.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ee ? ee : re.k.getItem("replayPostHogHost");
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2563) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2563)

```diff
-         if (this.ownFpsMonitor = null === AU ? new Te.c({
+         if (this.ownFpsMonitor = null === Re ? new lN.d({
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2570)

```diff
-           }) : null, TU.m.subscribe("sessionReplayLowFps", (UU => {
+           }) : null, le.l.subscribe("sessionReplayLowFps", (ee => {
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-           })), TU.m.subscribe("sessionReplayStayProgress", (UU => {
+           })), le.l.subscribe("sessionReplayStayProgress", (ee => {
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577)

```diff
-           })), TU.m.subscribe("sessionReplayGameQuit", (UU => {
+           })), le.l.subscribe("sessionReplayGameQuit", (ee => {
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583` → after: `L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583)

```diff
-           })), null !== jU.currentGame && (this.listStay(jU.currentGame), TU.m.Au("sessionReplayStayOpened", jU.currentGame.gameNameWithVariation)), this.start(UU.expiresAtMs), this.dom = null, null !== AU) {
+           })), null !== Pe.currentGame && (this.listStay(Pe.currentGame), le.l.Dx("sessionReplayStayOpened", Pe.currentGame.gameNameWithVariation)), this.start(ee.expiresAtMs), this.dom = null, null !== Re) {
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2588)

```diff
-           this.dom = eU, (0, ij.e)({
+           this.dom = Ne, (0, oP.b)({
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602)

```diff
-         return null !== (UU = null === (jU = this.videoConfig) || void 0 === jU ? void 0 : jU.manifestIntervalMs) && void 0 !== UU ? UU : 3e4
+         return null !== (ee = null === (Pe = this.videoConfig) || void 0 === Pe ? void 0 : Pe.manifestIntervalMs) && void 0 !== ee ? ee : 3e4
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === jU ? eU : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Pe ? Ne : {
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620)

```diff
-         }), this.flushTelemetry(), this.listStay(UU), TU.m.Au("sessionReplayStayOpened", UU.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(ee), le.l.Dx("sessionReplayStayOpened", ee.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642)

```diff
-         }), Math.max(0, UU - Date.now() - 6e4))), this.pageExit.listen(jU), this.telemetry.attach((0, ee.e)(), (() => {
+         }), Math.max(0, ee - Date.now() - 6e4))), this.pageExit.listen(Pe), this.telemetry.attach((0, NN.b)(), (() => {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2645` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645)

```diff
-         }), (0, pU.y)(this.recording));
+         }), (0, Ye.v)(this.recording));
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647)

```diff
-           (0, je.e)(UU) && this.manifest.flagCurrentGame("hadError")
+           (0, PN.b)(ee) && this.manifest.flagCurrentGame("hadError")
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2653) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2653)

```diff
-         }), jU), null !== this.journal && (0, Ue.b)(jU)
+         }), Pe), null !== this.journal && (0, eN.c)(Pe)
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658)

```diff
-           console.warn(`Session replay stopped recording: ${UU}`), this.debug.stoppedReason = UU, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${ee}`), this.debug.stoppedReason = ee, this.lifetime.abort();
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, ij.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (jU = this.dom) || void 0 === jU || jU.cut(), null === (eU = this.dom) || void 0 === eU || eU.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, oP.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (Pe = this.dom) || void 0 === Pe || Pe.cut(), null === (Ne = this.dom) || void 0 === Ne || Ne.close(), this.video.endVideo(), this … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2669` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2669) · [Before (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2669)

```diff
-         } = this.video.canvasWatch, FU = (0, KU.h)();
+         } = this.video.canvasWatch, qe = (0, te.f)();
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-           canvas: null !== (UU = eU.backing) && void 0 !== UU ? UU : eU.canvas,
+           canvas: null !== (ee = Ne.backing) && void 0 !== ee ? ee : Ne.canvas,
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2734` → after: `L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734)

```diff
-   39148: (UU, jU, eU) => {
+   38665: (ee, Pe, Ne) => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2739-L2740` → after: `L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2740) · [Before (L2739-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739-L2740)

```diff
-       k: () => OU,
-       o: () => pU
+       k: () => Ye
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-   39143: (UU, jU, eU) => {
+   38656: (ee, Pe, Ne) => {
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750-L2751` → after: `L2750-L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2750-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750-L2752) · [Before (L2750-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750-L2751)

```diff
-       e: () => OU,
-       h: () => TU,
+       c: () => ye,
+       d: () => le,
+       g: () => qe,
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2757` → after: `L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2757) · [Before (L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2757)

```diff
-       s: () => uU
+       v: () => xe
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759)

```diff
-     var nU = eU(39148);
+     var Me = Ne(38665);
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2764` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2764) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2764)

```diff
-       TU = nU.e,
+       le = Me.b,
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772)

```diff
-   9861: (UU, jU, eU) => {
+   9644: (ee, Pe, Ne) => {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2775)

```diff
-       g: () => XU
+       f: () => We
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777)

```diff
-     var nU = eU(9865);
+     var Me = Ne(9647);
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2823` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823)

```diff
-         eU.setUint8(nU, wU), eU.setUint32(nU + 1, this.timeUnits(UU), !0), eU.setUint16(nU + 5, cU(jU.backingWidth), !0), eU.setUint16(nU + 7, cU(jU.backingHeight), !0), eU.setUint16(nU + 9, cU(jU.cssWidth), !0), eU.setUint16(nU + 11, cU(jU.cssHeight), !0), eU.setUint16(nU + 13,  … [truncated]
+         Ne.setUint8(Me, se), Ne.setUint32(Me + 1, this.timeUnits(ee), !0), Ne.setUint16(Me + 5, Ke(Pe.backingWidth), !0), Ne.setUint16(Me + 7, Ke(Pe.backingHeight), !0), Ne.setUint16(Me + 9, Ke(Pe.cssWidth), !0), Ne.setUint16(Me + 11, Ke(Pe.cssHeight), !0), Ne.setUint16(Me + 13,  … [truncated]
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838)

```diff
-         this.view.setUint8(OU, AU), this.view.setUint32(OU + 1, this.timeUnits(UU), !0), this.view.setUint8(OU + 5, jU), this.view.setUint8(OU + 6, (eU ? fU : 0) | (nU ? tU : 0) | (FU ? HU : 0)), this.length += zU
+         this.view.setUint8(ye, Re), this.view.setUint32(ye + 1, this.timeUnits(ee), !0), this.view.setUint8(ye + 5, Pe), this.view.setUint8(ye + 6, (Ne ? Xe : 0) | (Me ? de : 0) | (qe ? Ve : 0)), this.length += He
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2860` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860)

```diff
-       if (eU < pU || eU > OU || jU.getUint32(0, !0) !== FU) throw new Error(`Not a version ${pU}-${OU} replay telemetry chunk`);
+       if (Ne < Ye || Ne > ye || Pe.getUint32(0, !0) !== qe) throw new Error(`Not a version ${Ye}-${ye} replay telemetry chunk`);
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2890` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890)

```diff
-             renderer: null !== (EU = LU[jU.getUint8(oU + 15)]) && void 0 !== EU ? EU : "unknown",
+             renderer: null !== (De = Ze[Pe.getUint8(ke + 15)]) && void 0 !== De ? De : "unknown",
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899)

```diff
-             event: null !== (BU = SU[jU.getUint8(oU + 5)]) && void 0 !== BU ? BU : "none"
+             event: null !== (Je = je[Pe.getUint8(ke + 5)]) && void 0 !== Je ? Je : "none"
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906)

```diff
-           if (UU !== AU || !NU.inputRecorded) throw new Error(`Unknown replay telemetry record type ${UU} at byte ${oU}`);
+           if (ee !== Re || !ze.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ee} at byte ${ke}`);
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912)

```diff
-               code: null !== (ZU = nU.b[jU.getUint8(oU + 5)]) && void 0 !== ZU ? ZU : nU.b[0],
+               code: null !== (ve = Me.e[Pe.getUint8(ke + 5)]) && void 0 !== ve ? ve : Me.e[0],
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41584: UU => {
+   41092: ee => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42945: (UU, jU, eU) => {
+   42531: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var nU = eU(42848),
-       FU = eU(32),
-       OU = eU(42832),
-       pU = eU(42816),
-       KU = eU(42843),
-       TU = eU(1560);
+     var Me = Ne(42439),
+       qe = Ne(37),
+       ye = Ne(42420),
+       Ye = Ne(42401),
+       te = Ne(42437),
+       le = Ne(1565);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L21)

```diff
-         OU = void 0 === eU ? FU : (0, TU.p)([eU, FU]);
+         ye = void 0 === Ne ? qe : (0, le.q)([Ne, qe]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!jU.ok) throw new Error(`HTTP ${jU.status}`);
+         if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${jU}; uploading it from the journal.`, KU), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${Pe}; uploading it from the journal.`, te), null
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var uU = eU(42862),
-       AU = eU(42915),
-       lU = eU(7448),
-       JU = eU(42938);
-     var WU = eU(42865);
+     var xe = Ne(42459),
+       Re = Ne(42508),
+       Le = Ne(7343),
+       me = Ne(42528);
+     var he = Ne(42463);
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${nU} segment ${FU}; skipping it.`, KU), "refused"
+         return console.warn(`Session replay couldn't mux late ${Me} segment ${qe}; skipping it.`, te), "refused"
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in KU ? (console.warn(`Session replay late ${nU} segment ${FU} refused: ${KU.reason}`), KU.retryable ? "retryLater" : "refused") : (await eU.put(KU.uploadUrl, pU, OU, KU.ifNoneMatch), "uploaded")
+         return "rejected" in te ? (console.warn(`Session replay late ${Me} segment ${qe} refused: ${te.reason}`), te.retryable ? "retryLater" : "refused") : (await Ne.put(te.uploadUrl, Ye, ye, te.ifNoneMatch), "uploaded")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${nU} segment ${FU} upload failed; trying again later.`, KU), "retryLater"
+         return console.warn(`Session replay late ${Me} segment ${qe} upload failed; trying again later.`, te), "retryLater"
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         OU = (null !== (nU = eU.domSegments) && void 0 !== nU ? nU : []).filter((UU => UU.endMs <= FU));
+         ye = (null !== (Me = Ne.domSegments) && void 0 !== Me ? Me : []).filter((ee => ee.endMs <= qe));
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var fU = eU(42954),
-       tU = eU(42970),
-       HU = eU(43027),
-       DU = eU(43060),
-       RU = eU(43042);
+     var Xe = Ne(42537),
+       de = Ne(42554),
+       Ve = Ne(42601),
+       Fe = Ne(42621),
+       Se = Ne(42606);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107)

```diff
-         this.output = new fU.c({
-           format: new tU.g({
+         this.output = new Xe.b({
+           format: new de.i({
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new HU.d
-         }), this.source = new DU.e(UU), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new Ve.f
+         }), this.source = new Fe.i(ee), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const FU = new RU.e(UU, jU, (eU - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const qe = new Se.c(ee, Pe, (Ne - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (UU = this.addingTimestampUs) && void 0 !== UU ? UU : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (ee = this.addingTimestampUs) && void 0 !== ee ? ee : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     eU(42839);
+     Ne(42429);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== FU && (null === eU || FU.partsLanded > eU.partsLanded) ? FU : eU
+       return void 0 !== qe && (null === Ne || qe.partsLanded > Ne.partsLanded) ? qe : Ne
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${wU} in time; uploading it from the journal.`, KU), jU = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${se} in time; uploading it from the journal.`, te), Pe = null
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${jU.recordingId}; trying again later.`, DU), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${Pe.recordingId}; trying again later.`, Fe), {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === eU ? UU : Math.max(UU, eU + 1)
+             return null === Ne ? ee : Math.max(ee, Ne + 1)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 JU = null !== (OU = null !== (pU = null === AU || void 0 === AU ? void 0 : AU.completeUntilUs) && void 0 !== pU ? pU : null === uU || void 0 === uU ? void 0 : uU.completeUntilUs) && void 0 !== OU ? OU : null,
+                 me = null !== (ye = null !== (Ye = null === Re || void 0 === Re ? void 0 : Re.completeUntilUs) && void 0 !== Ye ? Ye : null === xe || void 0 === xe ? void 0 : xe.completeUntilUs) && void 0 !== ye ? ye : null,
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === JU ? qU : qU.filter((UU => UU.timestampUs >= JU))),
+                 }(null === me ? Qe : Qe.filter((ee => ee.timestampUs >= me))),
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (eU = jU.nextDomSequence) && void 0 !== eU ? eU : 0);
+           }), null !== (Ne = Pe.nextDomSequence) && void 0 !== Ne ? Ne : 0);
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${jU.recordingId} from its journal.`, DU)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${Pe.recordingId} from its journal.`, Fe)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 nU = null !== (uU = null === eU || void 0 === eU ? void 0 : eU.sequence) && void 0 !== uU ? uU : wU.nextSequence;
+                 Me = null !== (xe = null === Ne || void 0 === Ne ? void 0 : Ne.sequence) && void 0 !== xe ? xe : se.nextSequence;
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${jU.recordingId} from its journal.`, DU)
+               console.warn(`Session replay couldn't drop what it sent of ${Pe.recordingId} from its journal.`, Fe)
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           TU = (0, JU.k)(jU.uploadToken, KU, OU, UU.nowMs());
+           le = (0, me.j)(Pe.uploadToken, te, ye, ee.nowMs());
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var YU = eU(42872),
-       IU = eU(42883);
+     var Ae = Ne(42469),
+       ne = Ne(42483);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L556` → after: `L554-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556)

```diff
-       if (!AU.d.supported || void 0 === UU) return;
-       const jU = new AU.d,
-         eU = new YU.e,
+       if (!Re.b.supported || void 0 === ee) return;
+       const Pe = new Re.b,
+         Ne = new Ae.c,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${nU.recordingId}; forgetting it.`, eU), FU = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Me.recordingId}; forgetting it.`, Ne), qe = {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${nU.recordingId}'s journal.`, eU)
+               console.warn(`Session replay couldn't forget ${Me.recordingId}'s journal.`, Ne)
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new IU.g((null !== (jU = UU.endpoints) && void 0 !== jU ? jU : (0, KU.d)()).segmentUploadUrl, {
+             return new ne.e((null !== (Pe = ee.endpoints) && void 0 !== Pe ? Pe : (0, te.e)()).segmentUploadUrl, {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, uU.b)((null !== (eU = UU.endpoints) && void 0 !== eU ? eU : (0, KU.d)()).manifestUrl, jU)
+             return (0, xe.b)((null !== (Ne = ee.endpoints) && void 0 !== Ne ? Ne : (0, te.e)()).manifestUrl, Pe)
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await UU.request((0, lU.u)(jU), {
+             await ee.request((0, Le.B)(Pe), {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: JU.d,
+           postTimeline: me.e,
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: UU => TU.pack(UU).catch((() => (0, pU.b)(UU))),
+           packDom: ee => le.pack(ee).catch((() => (0, Ye.e)(ee))),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (jU = UU.lateUploadUntilMs) && void 0 !== jU ? jU : UU.expiresAtMs + nU.e
+             return null !== (Pe = ee.lateUploadUntilMs) && void 0 !== Pe ? Pe : ee.expiresAtMs + Me.d
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const nU of wU) "live" !== nU.outcome && console.info(`Session replay: ${nU.outcome} what an earlier page load left of ${nU.recordingId} (${nU.videoSegments} video, ${nU.telemetrySegments} telemetry, ${nU.domSegments} page recording, ${nU.timelineEvents} timeline event … [truncated]
-       0 === (await jU.listRecordings()).length && FU.g.removeItem(lU.l)
+       for (const Me of se) "live" !== Me.outcome && console.info(`Session replay: ${Me.outcome} what an earlier page load left of ${Me.recordingId} (${Me.videoSegments} video, ${Me.telemetrySegments} telemetry, ${Me.domSegments} page recording, ${Me.timelineEvents} timeline event … [truncated]
+       0 === (await Pe.listRecordings()).length && qe.k.removeItem(Le.t)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   42938: (UU, jU, eU) => {
+   42528: (ee, Pe, Ne) => {
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L636-L638` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L636-L638)

```diff
-       d: () => TU,
-       g: () => KU,
-       k: () => pU
+       e: () => le,
+       h: () => te,
+       j: () => Ye
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var nU = eU(42860),
-       FU = eU(1560);
+     var Me = Ne(42452),
+       qe = Ne(1565);
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const OU = (0, nU.h)(JSON.stringify({
+       const ye = (0, Me.d)(JSON.stringify({
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const jU = (0, nU.h)(JSON.stringify(wU)) + 1;
+         const Pe = (0, Me.d)(JSON.stringify(se)) + 1;
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === eU ? nU : (0, FU.p)([nU, eU])
+             signal: void 0 === Ne ? Me : (0, qe.q)([Me, Ne])
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === pU || "dropped" === pU ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==TU&&void 0!==TU?TU:OU.status}`), pU) : "sent" === pU ? "uploaded" : "retryLater"
+         return "refused" === Ye || "dropped" === Ye ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==le&&void 0!==le?le:ye.status}`), Ye) : "sent" === Ye ? "uploaded" : "retryLater"
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   43035: () => {}
+   42604: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 1. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   56726: (UU, jU, eU) => {
+   56033: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var nU = eU(1731);
+     var Me = Ne(1723);
```

#### 3. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${UU[0].toFixed(1)}, ${UU[1].toFixed(1)}, ${UU[2].toFixed(1)}`
+       return `${ee[0].toFixed(1)}, ${ee[1].toFixed(1)}, ${ee[2].toFixed(1)}`
```

#### 4. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, nU.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, Me.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, nU.h)("spawn", `spawn at ${OU(jU)}, ${Math.round(UU-this.joinedMs)} ms after join: chunk ${pU(eU)}, chunk under ${pU(FU)}`), eU && FU && this.stop()
-           } else UU - this.joinedMs >= FU && ((0, nU.h)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, Me.l)("spawn", `spawn at ${ye(Pe)}, ${Math.round(ee-this.joinedMs)} ms after join: chunk ${Ye(Ne)}, chunk under ${Ye(qe)}`), Ne && qe && this.stop()
+           } else ee - this.joinedMs >= qe && ((0, Me.l)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (KU && TU)(0, nU.h)("spawn", `chunk and chunk under stored ${Math.round(UU-this.spawnMs)} ms after spawn, at ${OU(jU)}`), this.stop();
+         if (te && le)(0, Me.l)("spawn", `chunk and chunk under stored ${Math.round(ee-this.spawnMs)} ms after spawn, at ${ye(Pe)}`), this.stop();
```

#### 7. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const UU = eU ? `at ${OU(jU)}: chunk ${pU(KU)}, chunk under ${pU(TU)}` : "position unknown";
-           (0, nU.h)("spawn", `chunks still not both stored 60 s after spawn, ${UU}`), this.stop()
+           const ee = Ne ? `at ${ye(Pe)}: chunk ${Ye(te)}, chunk under ${Ye(le)}` : "position unknown";
+           (0, Me.l)("spawn", `chunks still not both stored 60 s after spawn, ${ee}`), this.stop()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/stallDebug.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/stallDebug.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a)

#### 1. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   7756: (UU, jU, eU) => {
+   7642: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L7-L10` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L8-L11) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L7-L10)

```diff
-       C: () => pU,
-       G: () => JU,
-       K: () => HU,
-       O: () => DU,
+       F: () => ue,
+       J: () => Ye,
+       M: () => me,
+       N: () => Ve,
```

#### 3. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L15-L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L17) · [Before (L15-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L15-L17)

```diff
-       V: () => tU,
-       c: () => TU,
-       d: () => wU,
+       W: () => de,
```

#### 4. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L21-L22` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L20-L21) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L21-L22)

```diff
-       l: () => KU,
-       n: () => uU,
+       m: () => Qe,
+       o: () => Me,
```

#### 5. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L24-L25` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L23-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L24-L25)

```diff
-       v: () => FU,
-       y: () => lU
+       s: () => te,
+       u: () => xe,
+       x: () => Re
```

#### 6. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return UU.replace(`\nvec3 ${FU} = vec3(0);\n`, `\nout vec3 ${FU};\n`)
+       return ee.replace(`\nvec3 ${qe} = vec3(0);\n`, `\nout vec3 ${qe};\n`)
```

#### 7. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === UU.name ? `#${UU.id}` : `#${UU.id} ${UU.name}`
+       return null === ee.name ? `#${ee.id}` : `#${ee.id} ${ee.name}`
```

#### 8. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   7762: (UU, jU, eU) => {
+   7647: (ee, Pe, Ne) => {
```

#### 9. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L148` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L148-L149) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L148)

```diff
-       d: () => FU,
+       c: () => qe,
+       e: () => ye,
```

#### 10. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L150-L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L150-L151)

```diff
-       k: () => pU,
-       n: () => KU
+       j: () => te
```

#### 11. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var nU = eU(7771);
+     var Me = Ne(7653);
```

#### 12. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         UU[jU] = OU, (0, nU.n)(OU, FU)
+         ee[Pe] = ye, (0, Me.l)(ye, qe)
```

#### 13. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   56723: (UU, jU, eU) => {
+   56030: (ee, Pe, Ne) => {
```

#### 14. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var nU = eU(7970),
-       FU = eU(1731),
-       OU = eU(7101),
-       pU = eU(7756),
-       KU = eU(7762);
+     var Me = Ne(7850),
+       qe = Ne(1723),
+       ye = Ne(6993),
+       Ye = Ne(7642),
+       te = Ne(7647);
```

#### 15. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case lU:
-         case JU:
-         case WU:
+         case Le:
+         case me:
+         case he:
```

#### 16. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case aU:
-         case zU:
-         case fU:
-         case tU:
+         case ue:
+         case He:
+         case Xe:
+         case de:
```

#### 17. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case HU:
+         case Ve:
```

#### 18. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case DU:
-           case RU:
-           case LU:
+           case Fe:
+           case Se:
+           case Ze:
```

#### 19. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case SU:
-           case cU:
+           case je:
+           case Ke:
```

#### 20. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case NU:
-           case XU:
+           case ze:
+           case We:
```

#### 21. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (jU = oU.get(UU)) && void 0 !== jU ? jU : 4
+       return null !== (Pe = ke.get(ee)) && void 0 !== Pe ? Pe : 4
```

#### 22. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         OU = eU > 0 ? eU : FU - jU;
+         ye = Ne > 0 ? Ne : qe - Pe;
```

#### 23. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof UU ? UU : 0
+       return "number" === typeof ee ? ee : 0
```

#### 24. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const wU = null !== (jU = null === (eU = UU.constructor) || void 0 === eU ? void 0 : eU.name) && void 0 !== jU ? jU : "image",
+           const se = null !== (Pe = null === (Ne = ee.constructor) || void 0 === Ne ? void 0 : Ne.name) && void 0 !== Pe ? Pe : "image",
```

#### 25. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             uU = null !== (nU = null !== (FU = null !== (OU = qU.naturalWidth) && void 0 !== OU ? OU : qU.videoWidth) && void 0 !== FU ? FU : qU.displayWidth) && void 0 !== nU ? nU : qU.width,
-             AU = null !== (pU = null !== (KU = null !== (TU = qU.naturalHeight) && void 0 !== TU ? TU : qU.videoHeight) && void 0 !== KU ? KU : qU.displayHeight) && void 0 !== pU ? pU : qU.height;
+             xe = null !== (Me = null !== (qe = null !== (ye = Qe.naturalWidth) && void 0 !== ye ? ye : Qe.videoWidth) && void 0 !== qe ? qe : Qe.displayWidth) && void 0 !== Me ? Me : Qe.width,
+             Re = null !== (Ye = null !== (te = null !== (le = Qe.naturalHeight) && void 0 !== le ? le : Qe.videoHeight) && void 0 !== te ? te : Qe.displayHeight) && void 0 !== Ye ? Ye : Qe.height;
```

#### 26. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         wU = "number" === typeof nU ? nU : null !== (OU = null === TU || void 0 === TU ? void 0 : TU.width) && void 0 !== OU ? OU : 0,
-         qU = "number" === typeof FU ? FU : null !== (pU = null === TU || void 0 === TU ? void 0 : TU.height) && void 0 !== pU ? pU : 0;
+         se = "number" === typeof Me ? Me : null !== (ye = null === le || void 0 === le ? void 0 : le.width) && void 0 !== ye ? ye : 0,
+         Qe = "number" === typeof qe ? qe : null !== (Ye = null === le || void 0 === le ? void 0 : le.height) && void 0 !== Ye ? Ye : 0;
```

#### 27. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (KU = null === TU || void 0 === TU ? void 0 : TU.kind) && void 0 !== KU ? KU : "image"
+         kind: null !== (te = null === le || void 0 === le ? void 0 : le.kind) && void 0 !== te ? te : "image"
```

#### 28. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof UU ? UU : rU(UU),
+         bytes: "number" === typeof ee ? ee : pe(ee),
```

#### 29. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L383)

```diff
-       CU = ["at", "tag", "tu", "w", "h", "bytes", "callMs"],
+       re = ["at", "tag", "Ex", "w", "h", "bytes", "callMs"],
```

#### 30. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           PU(UU, jU, ((UU, jU, nU) => (this.counted(UU) && eU(UU, jU), (0, KU.k)(nU, UU, jU))))
+           ae(ee, Pe, ((ee, Pe, Me) => (this.counted(ee) && Ne(ee, Pe), (0, te.h)(Me, ee, Pe))))
```

#### 31. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         PU(UU, "fenceSync", ((UU, jU, eU) => (this.main = UU, (0, KU.k)(eU, UU, jU))));
+         ae(ee, "fenceSync", ((ee, Pe, Ne) => (this.main = ee, (0, te.h)(Ne, ee, Pe))));
```

#### 32. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const FU = (0, KU.k)(eU, UU, jU),
+           const qe = (0, te.h)(Ne, ee, Pe),
```

#### 33. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = eU - pU.g.TEXTURE0
+           this.unit = Ne - Ye.o.TEXTURE0
```

#### 34. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           jU[0] === pU.g.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = nU : this.elements.set(this.vao, nU) : this.buffers.set(jU[0], nU)
+           Pe[0] === Ye.o.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Me : this.elements.set(this.vao, Me) : this.buffers.set(Pe[0], Me)
```

#### 35. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== eU && void 0 !== eU ? eU : null
+           this.frame.binds++, this.vao = null !== Ne && void 0 !== Ne ? Ne : null
```

#### 36. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== eU && void 0 !== eU ? eU : null
+           this.frame.binds++, this.program = null !== Ne && void 0 !== Ne ? Ne : null
```

#### 37. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, eU !== pU.g.FRAMEBUFFER && eU !== pU.g.DRAW_FRAMEBUFFER) return;
-           const FU = null !== nU && void 0 !== nU ? nU : null;
+           if (this.frame.binds++, Ne !== Ye.o.FRAMEBUFFER && Ne !== Ye.o.DRAW_FRAMEBUFFER) return;
+           const qe = null !== Me && void 0 !== Me ? Me : null;
```

#### 38. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const nU = (0, KU.k)(eU, UU, jU);
+           const Me = (0, te.h)(Ne, ee, Pe);
```

#### 39. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== FU && void 0 !== FU && FU.link && null === FU.link[xU] && (FU.link[xU] = nU), this.pipes.push([nU, null !== (UU = null === FU || void 0 === FU ? void 0 : FU.name) && void 0 !== UU ? UU : "?", null !== (jU = null === FU || void 0 === FU ? void 0 : FU.id) && void 0 … [truncated]
+         null !== qe && void 0 !== qe && qe.link && null === qe.link[Oe] && (qe.link[Oe] = Me), this.pipes.push([Me, null !== (ee = null === qe || void 0 === qe ? void 0 : qe.name) && void 0 !== ee ? ee : "?", null !== (Pe = null === qe || void 0 === qe ? void 0 : qe.id) && void 0 … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, KU.k)(OU, jU, FU)
+               return (0, te.h)(ye, Pe, qe)
```

#### 41. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(UU)) return (0, KU.k)(FU, UU, nU);
+             if (!this.counted(ee)) return (0, te.h)(qe, ee, Me);
```

#### 42. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               pU = (0, KU.k)(FU, UU, nU);
+               Ye = (0, te.h)(qe, ee, Me);
```

#### 43. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([gU(nU), OU, eU.kind ? `${UU}:${eU.kind}` : UU, eU.w, eU.h, eU.bytes, gU(FU)])
+             this.ups.push([ge(Me), ye, Ne.kind ? `${ee}:${Ne.kind}` : ee, Ne.w, Ne.h, Ne.bytes, ge(qe)])
```

#### 44. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (UU.startsWith("buffer")) eU = jU !== pU.g.ELEMENT_ARRAY_BUFFER ? this.buffers.get(jU) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (ee.startsWith("buffer")) Ne = Pe !== Ye.o.ELEMENT_ARRAY_BUFFER ? this.buffers.get(Pe) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 45. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const UU = jU > pU.g.TEXTURE_CUBE_MAP && jU <= pU.g.TEXTURE_CUBE_MAP + 7 ? pU.g.TEXTURE_CUBE_MAP : jU;
+           const ee = Pe > Ye.o.TEXTURE_CUBE_MAP && Pe <= Ye.o.TEXTURE_CUBE_MAP + 7 ? Ye.o.TEXTURE_CUBE_MAP : Pe;
```

#### 46. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const OU = null !== (eU = this.attached.get(nU)) && void 0 !== eU ? eU : [];
+           const ye = null !== (Ne = this.attached.get(Me)) && void 0 !== Ne ? Ne : [];
```

#### 47. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const FU = null !== (eU = this.programs.get(nU)) && void 0 !== eU ? eU : {
+           const qe = null !== (Ne = this.programs.get(Me)) && void 0 !== Ne ? Ne : {
```

#### 48. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const FU = jU[1] === pU.g.LINK_STATUS && this.counted(UU) ? this.programs.get(jU[0]) : void 0;
-           if (null !== (null === FU || void 0 === FU || null === (nU = FU.link) || void 0 === nU ? void 0 : nU[sU])) return (0, KU.k)(eU, UU, jU);
+           const qe = Pe[1] === Ye.o.LINK_STATUS && this.counted(ee) ? this.programs.get(Pe[0]) : void 0;
+           if (null !== (null === qe || void 0 === qe || null === (Me = qe.link) || void 0 === Me ? void 0 : Me[fe])) return (0, te.h)(Ne, ee, Pe);
```

#### 49. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             TU = (0, KU.k)(eU, UU, jU),
+             le = (0, te.h)(Ne, ee, Pe),
```

#### 50. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const FU of null !== (jU = this.attached.get(UU)) && void 0 !== jU ? jU : []) {
+         for (const qe of null !== (Pe = this.attached.get(ee)) && void 0 !== Pe ? Pe : []) {
```

#### 51. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const UU = null === (eU = pU.B.exec(null !== (nU = this.sources.get(FU)) && void 0 !== nU ? nU : "")) || void 0 === eU ? void 0 : eU[1];
+           const ee = null === (Ne = Ye.F.exec(null !== (Me = this.sources.get(qe)) && void 0 !== Me ? Me : "")) || void 0 === Ne ? void 0 : Ne[1];
```

#### 52. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, KU.n)(UU, jU, (UU => function() {
+       (0, te.j)(ee, Pe, (ee => function() {
```

#### 53. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = UU, this.PD = jU, this.rows = new yU(ej, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.yu = () => {
+         this.clock = ee, this.mV = Pe, this.rows = new Te(NP, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.tR = () => {
```

#### 54. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = UU, this.PD(UU, jU), UU >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = ee, this.mV(ee, Pe), ee >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 55. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.yu, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.tR, 4)
```

#### 56. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(nU) && eU ? nU : null
+         this.run = this.rows.push(Me) && Ne ? Me : null
```

#### 57. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var Fj = eU(1752);
+     var qP = Ne(1747);
```

#### 58. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const jU = String(null !== UU && void 0 !== UU ? UU : ""),
+       const Pe = String(null !== ee && void 0 !== ee ? ee : ""),
```

#### 59. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (eU < 0 ? jU : jU.slice(0, eU)).slice(0, 300)
+       return (Ne < 0 ? Pe : Pe.slice(0, Ne)).slice(0, 300)
```

#### 60. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const jU = String(null !== UU && void 0 !== UU ? UU : "");
+       const Pe = String(null !== ee && void 0 !== ee ? ee : "");
```

#### 61. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return UU.supported = null !== (0, Fj.e)("long-animation-frame", (jU => {
+       return ee.supported = null !== (0, qP.d)("long-animation-frame", (Pe => {
```

#### 62. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (jU = UU.name) && void 0 !== jU ? jU : "").slice(0, 80), qj(UU.invoker), String(null !== (eU = UU.invokerType) && void 0 !== eU ? eU : ""), wj(UU.sourceURL), String(null !== (nU = UU.sourceFunctionName) && void 0 !== nU ? nU : "").slice(0, 120) … [truncated]
+             return [String(null !== (Pe = ee.name) && void 0 !== Pe ? Pe : "").slice(0, 80), QP(ee.invoker), String(null !== (Ne = ee.invokerType) && void 0 !== Ne ? Ne : ""), sP(ee.sourceURL), String(null !== (Me = ee.sourceFunctionName) && void 0 !== Me ? Me : "").slice(0, 120) … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = UU, this.clock = eU, this.options = FU, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.yu =  … [truncated]
+         this.gl = ee, this.clock = Ne, this.options = qe, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.tR =  … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new Uj(jU), this.heartbeat = new nj(eU, this.yu), UU.onTargetSwitch = this.targetSwitch, UU.onBigUpload = this.bigUpload;
+         }, this.fences = new eP(Pe), this.heartbeat = new MP(Ne, this.tR), ee.onTargetSwitch = this.targetSwitch, ee.onBigUpload = this.bigUpload;
```

#### 65. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const pU = UU.headerWord(nU.N.FrameIndex);
+         const Ye = ee.headerWord(Me.K.FrameIndex);
```

#### 66. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const KU = UU.headerWord(nU.N.Pacing) & nU.bb.AheadMask,
+         const te = ee.headerWord(Me.K.Pacing) & Me.fb.AheadMask,
```

#### 67. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, OU.d)().stallLabels = "1";
+       (0, ye.f)().stallLabels = "1";
```

#### 68. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, FU.i)("stallSegs")
+           segFences: "0" !== (0, qe.n)("stallSegs")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   56814: (UU, jU, eU) => {
+   56082: (ee, Pe, Ne) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   56779: (UU, jU, eU) => {
+   56066: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var nU = eU(1538),
-       FU = eU(32),
-       OU = eU(56763);
+     var Me = Ne(1541),
+       qe = Ne(37),
+       ye = Ne(56060);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const eU = new OU.b({
-         store: FU.d,
+       const Ne = new ye.d({
+         store: qe.i,
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const jU = await fetch(`${nU.clientSideServerUrls.texturePackUrl}/${UU}.json`, {
+           const Pe = await fetch(`${Me.clientSideServerUrls.texturePackUrl}/${ee}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!jU.ok) throw new Error(`fetching texture pack ${UU} answered HTTP ${jU.status}`);
+           if (!Pe.ok) throw new Error(`fetching texture pack ${ee} answered HTTP ${Pe.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, OU.c)(eU), eU
+       return (0, ye.h)(Ne), Ne
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   39652: (UU, jU, eU) => {
+   39152: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => FU.d,
-       takeOneShotTexturePack: () => nU.i
+       announceStoredTexturePack: () => qe.e,
+       takeOneShotTexturePack: () => Me.m
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var nU = eU(39655),
-       FU = eU(39661)
+     var Me = Ne(39154),
+       qe = Ne(39163)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   39661: (UU, jU, eU) => {
+   39163: (ee, Pe, Ne) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       d: () => FU,
-       g: () => OU
+       e: () => qe,
+       h: () => ye
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var nU = eU(6385);
+     var Me = Ne(6303);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof jU ? jU : null
+       return "string" === typeof Pe ? Pe : null
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   39655: (UU, jU, eU) => {
+   39154: (ee, Pe, Ne) => {
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L40-L42` → after: `L40-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40-L42) · [Before (L40-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40-L42)

```diff
-       c: () => pU,
-       f: () => FU,
-       i: () => OU
+       e: () => Ye,
+       i: () => qe,
+       m: () => ye
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var nU = eU(6385);
+     var Me = Ne(6303);
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const OU = pU(await UU.getItem(nU.e, jU));
+       const ye = Ye(await ee.getItem(Me.h, Pe));
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const KU = await UU.getItem(nU.h, jU);
+       const te = await ee.getItem(Me.i, Pe);
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([UU.removeItem(nU.e), UU.removeItem(nU.h)])
+         await Promise.all([ee.removeItem(Me.h), ee.removeItem(Me.i)])
```

#### 14. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof KU ? KU : null
+         source: "string" === typeof te ? te : null
```

#### 15. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, nU.w)() ? Promise.resolve(null) : FU(UU, !1, (UU => {
+       return (0, Me.t)() ? Promise.resolve(null) : qe(ee, !1, (ee => {
```

#### 16. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), nU.w)
+       }), Me.t)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/touchAudit.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/touchAudit.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87)

#### 1. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   7816: (UU, jU, eU) => {
+   7690: (ee, Pe, Ne) => {
```

#### 2. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var nU = eU(15),
-       FU = eU(1666),
-       OU = eU(7824);
+     var Me = Ne(23),
+       qe = Ne(1663),
+       ye = Ne(7697);
```

#### 3. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return eU > 0 && nU > 0 ? eU * nU : 0
+       return Ne > 0 && Me > 0 ? Ne * Me : 0
```

#### 4. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var qU = eU(2865);
+     var Qe = Ne(2830);
```

#### 5. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       WU = `#${JU}, .HudPreviewInGameUi`;
+       he = `#${me}, .HudPreviewInGameUi`;
```

#### 6. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const nU = [...UU.classList].slice(0, 2).map((UU => `.${UU}`)).join(""),
-         FU = (null !== (jU = null !== (eU = UU.getAttribute("aria-label")) && void 0 !== eU ? eU : UU.textContent) && void 0 !== jU ? jU : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${UU.tagName.toLowerCase()}${nU}${FU?` "${FU}"`:""}`
+       const Me = [...ee.classList].slice(0, 2).map((ee => `.${ee}`)).join(""),
+         qe = (null !== (Pe = null !== (Ne = ee.getAttribute("aria-label")) && void 0 !== Ne ? Ne : ee.textContent) && void 0 !== Pe ? Pe : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${ee.tagName.toLowerCase()}${Me}${qe?` "${qe}"`:""}`
```

#### 7. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L67)

```diff
-       if (!(0, qU.e)(UU)) return null;
+       if (!(0, Qe.b)(ee)) return null;
```

#### 8. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var RU = eU(1731);
+     var Se = Ne(1723);
```

#### 9. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, RU.g)("touch", (() => eU.textContent));
+       (0, Se.h)("touch", (() => Ne.textContent));
```

#### 10. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const UU = !(0, FU.C)(),
+         const ee = !(0, qe.E)(),
```

#### 11. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   KU.push(`${aU(uU)} under ${aU(qU)}`);
+                   te.push(`${ue(xe)} under ${ue(Qe)}`);
```

#### 12. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 JU = aU(null !== nU && void 0 !== nU ? nU : qU)
+                 me = ue(null !== Me && void 0 !== Me ? Me : Qe)
```

#### 13. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L220)

```diff
-           XU = "inGame" === nU.e.get("gameState") && !UU && SU > cU,
+           We = "inGame" === Me.d.get("gameState") && !ee && je > Ke,
```

#### 14. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((pU.x < -1 || pU.y < -1 || pU.x + pU.w > eU + 1 || pU.y + pU.h > nU + 1) && uU("off-screen", "error", pU, `${pU.w}\xd7${pU.h} at ${pU.x},${pU.y} runs off the ${eU}\xd7${nU} screen`), null !== pU.coveredBy && uU("covered", "error", pU, `a tap on its centre lands  … [truncated]
+               if ((Ye.x < -1 || Ye.y < -1 || Ye.x + Ye.w > Ne + 1 || Ye.y + Ye.h > Me + 1) && xe("off-screen", "error", Ye, `${Ye.w}\xd7${Ye.h} at ${Ye.x},${Ye.y} runs off the ${Ne}\xd7${Me} screen`), null !== Ye.coveredBy && xe("covered", "error", Ye, `a tap on its centre lands  … [truncated]
```

#### 15. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 FU > OU.e.reachPx && uU("out-of-reach", "warn", pU, `centre ${Math.round(FU)} px from the nearer thumb, beyond ${OU.e.reachPx} px`)
+                 qe > ye.d.reachPx && xe("out-of-reach", "warn", Ye, `centre ${Math.round(qe)} px from the nearer thumb, beyond ${ye.d.reachPx} px`)
```

#### 16. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 TU(jU, eU) > 1 ? (uU("overlap", "error", jU, `overlaps ${eU.label}: a tap there is ambiguous`), uU("overlap", "error", eU, `overlaps ${jU.label}: a tap there is ambiguous`)) : !wU && nU < OU.e.minGap && (uU("crowded", "warn", jU, `${nU} px from ${eU.label}, under  … [truncated]
+                 le(Pe, Ne) > 1 ? (xe("overlap", "error", Pe, `overlaps ${Ne.label}: a tap there is ambiguous`), xe("overlap", "error", Ne, `overlaps ${Pe.label}: a tap there is ambiguous`)) : !se && Me < ye.d.minGap && (xe("crowded", "warn", Pe, `${Me} px from ${Ne.label}, under  … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L259)

```diff
-               pU.size < OU.e.minText && qU.push({
+               Ye.size < ye.d.minText && Qe.push({
```

#### 18. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${pU.size} px text, under ${OU.e.minText} px`
+                 detail: `${Ye.size} px text, under ${ye.d.minText} px`
```

#### 19. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !pU.within.includes(UU.id) && jU && uU("text-over-target", "warn", UU, `${pU.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !Ye.within.includes(ee.id) && Pe && xe("text-over-target", "warn", ee, `${Ye.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 20. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let EU = `<svg width="${SU}" height="${cU}" style="position:absolute;inset:0">`;
+         let De = `<svg width="${je}" height="${Ke}" style="position:absolute;inset:0">`;
```

#### 21. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const jU of [0, SU]) EU += `<circle cx="${jU}" cy="${cU}" r="${OU.e.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const Pe of [0, je]) De += `<circle cx="${Pe}" cy="${Ke}" r="${ye.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 22. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           EU += `<rect x="${UU.x}" y="${UU.y}" width="${UU.w}" height="${UU.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           De += `<rect x="${ee.x}" y="${ee.y}" width="${ee.w}" height="${ee.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 23. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         jU.innerHTML = `${EU}</svg>`;
+         Pe.innerHTML = `${De}</svg>`;
```

#### 24. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           nU.style.cssText = `position:absolute;left:${eU.x}px;top:${eU.y}px;width:${eU.w}px;height:${eU.h}px;box-sizing:border-box;border:2px solid ${UU}`;
+           Me.style.cssText = `position:absolute;left:${Ne.x}px;top:${Ne.y}px;width:${Ne.w}px;height:${Ne.h}px;box-sizing:border-box;border:2px solid ${ee}`;
```

#### 25. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           FU.textContent = `${eU.w}\xd7${eU.h}`, FU.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${UU};color:#000`, nU.append(FU), jU.append(nU)
+           qe.textContent = `${Ne.w}\xd7${Ne.h}`, qe.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ee};color:#000`, Me.append(qe), Pe.append(Me)
```

#### 26. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           YU = `touch audit ${SU}\xd7${cU}${XU?", game HUD":""}: ${NU.length} targets${rU.length>0?`, smallest ${Math.min(...rU)} px`:""}, ${BU.length} errors, ${ZU.length} warnings`;
-         eU.textContent = [YU, ...[...BU, ...ZU].map((UU => `${UU.severity} ${UU.rule}: ${UU.label}: ${UU.detail}`)), ...JU.underOverlay.map((UU => `left out: ${UU}`)), "targets:", ...NU.map((UU => `${UU.label} ${UU.w}\xd7${UU.h} at ${UU.x},${UU.y}${UU.frequent?" (frequent)":""}`) … [truncated]
+           Ae = `touch audit ${je}\xd7${Ke}${We?", game HUD":""}: ${ze.length} targets${pe.length>0?`, smallest ${Math.min(...pe)} px`:""}, ${Je.length} errors, ${ve.length} warnings`;
+         Ne.textContent = [Ae, ...[...Je, ...ve].map((ee => `${ee.severity} ${ee.rule}: ${ee.label}: ${ee.detail}`)), ...me.underOverlay.map((ee => `left out: ${ee}`)), "targets:", ...ze.map((ee => `${ee.label} ${ee.w}\xd7${ee.h} at ${ee.x},${ee.y}${ee.frequent?" (frequent)":""}`) … [truncated]
```

#### 27. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   7824: (UU, jU, eU) => {
+   7697: (ee, Pe, Ne) => {
```

#### 28. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/touchAudit.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/touchAudit.js#L298)

```diff
-       e: () => nU
+       d: () => Me
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (a7xjci.ad8fa6df → wnn0nb.b9159c50)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1139 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4-L45) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   46759: (UU, jU, eU) => {
+   54989: (ee, Pe, Ne) => {
+     var Me = {
+       "./bedwars/bedwarsClient": [65884, 152, 224, 154, 297, 11],
+       "./bridgeBattle/bridgeBattleClient": [66005, 12],
+       "./buildAFactory2/buildAFactory2Client": [66007, 105, 107, 106, 108, 103, 222, 13],
+       "./carDash/carDashClient": [66054, 108, 14],
+       "./classic/classicClient": [66062, 15],
+       "./classic/smp2/smp2Client": [66067, 16],
+       "./clutch/clutchClient": [66083, 17],
+       "./containmentBreach/containmentBreachClient": [66092, 18],
+       "./cooking/cookingClient": [66220, 19],
+       "./defusal/defusalClient": [66229, 20],
+       "./frontline/frontlineClient": [66236, 105, 107, 106, 108, 103, 21],
+       "./goalRush/goalRushClient": [66265, 22],
+       "./greenville/greenvilleClient": [66272, 221, 23],
+       "./hideseek/hideseekClient": [66351, 24],
+ ... (26 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L7` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L47-L49) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6-L7)

```diff
-       c: () => OU,
-       f: () => pU
+       b: () => se,
+       d: () => le,
+       g: () => te
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L9-L10` → after: `L51-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L51-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L51-L78) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L9-L10)

```diff
-     var nU = eU(144),
-       FU = eU(45227);
+     var Me = Ne(141);
+     const qe = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let ye = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       Ye = qe;
+     new Map, new Map, new Map;
+ 
+     function te(ee) {
+       var Pe;
+       return null !== (Pe = (0, Me.e)(ye, ee)) && void 0 !== Pe ? Pe : null
+     }
+ 
+     function le(ee) {
+       var Pe;
+       return null !== (Pe = (0, Me.e)(Ye, ee)) && void 0 !== Pe ? Pe : null
+     }
+ 
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L13` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L13)

```diff
-       return "pet" === UU || "aura" === UU ? (0, FU.c)(jU, UU) : null
+       return "pet" === ee || "aura" === ee ? (0, qe.b)(Pe, ee) : null
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L18` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L86) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18)

```diff
-       return null !== (eU = null !== (OU = (0, nU.c)(UU, jU)) && void 0 !== OU ? OU : null === (pU = (0, FU.f)(jU)) || void 0 === pU ? void 0 : pU.ownInFirstPerson) && void 0 !== eU && eU
+       return null !== (Ne = null !== (ye = (0, Me.e)(ee, Pe)) && void 0 !== ye ? ye : null === (Ye = (0, qe.d)(Pe)) || void 0 === Ye ? void 0 : Ye.ownInFirstPerson) && void 0 !== Ne && Ne
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L21` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L89) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L21)

```diff
-   42474: (UU, jU, eU) => {
+   42023: (ee, Pe, Ne) => {
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L34-L35` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L102-L103) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L34-L35)

```diff
-       c: () => OU,
-       f: () => FU,
+       e: () => ye,
+       h: () => qe,
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L39` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L107) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L39)

```diff
-   42482: (UU, jU, eU) => {
+   42028: (ee, Pe, Ne) => {
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L42` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L110) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L42)

```diff
-       f: () => pU
+       e: () => Ye
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L83` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L151) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L83)

```diff
-   39361: (UU, jU, eU) => {
+   38880: (ee, Pe, Ne) => {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L85` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L153) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L85)

```diff
-       e: () => OU,
+       c: () => ye,
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L88-L89` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L156-L157) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L88-L89)

```diff
-       j: () => wU,
-       k: () => KU
+       i: () => se,
+       j: () => te
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L91-L92` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L159-L160) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L91-L92)

```diff
-     var nU = eU(113),
-       FU = eU(2440);
+     var Me = Ne(99),
+       qe = Ne(2408);
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L97` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L165) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L97)

```diff
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${OU}`
+       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ye}`
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L106` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L174) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L106)

```diff
-       return (0, FU.e)(new Blob([UU], {
+       return (0, qe.b)(new Blob([ee], {
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L111` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L179) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L111)

```diff
-   39615: (UU, jU, eU) => {
+   39121: (ee, Pe, Ne) => {
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L113-L114` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L181-L182) · [Before (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L113-L114)

```diff
-       d: () => pU,
-       g: () => OU
+       c: () => Ye,
+       e: () => ye
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L116` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L184) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L116)

```diff
-     var nU = eU(13204);
+     var Me = Ne(12995);
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L187) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119)

```diff
-         throw new Error(nU.c.viewerLoadFailed.text)
+         throw new Error(Me.e.viewerLoadFailed.text)
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L135` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L203) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L135)

```diff
-   55668: (UU, jU, eU) => {
+   54983: (ee, Pe, Ne) => {
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L137-L138` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L205-L206) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L137-L138)

```diff
-       e: () => OU,
-       i: () => FU
+       c: () => ye,
+       g: () => qe
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L150` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L218) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L150)

```diff
-   13204: (UU, jU, eU) => {
+   12995: (ee, Pe, Ne) => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L154-L155` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L221-L223) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L154-L155)

```diff
-       f: () => qU,
-       h: () => TU
+       g: () => se,
+       k: () => Qe,
+       m: () => le
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L157` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L225) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L157)

```diff
-     var nU = eU(22);
+     var Me = Ne(29);
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L276` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L344) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L276)

```diff
-       nU.m.Au("hideBottomMessage", UU.text)
+       Me.l.Dx("hideBottomMessage", ee.text)
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L281-L282` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L349-L350) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L281-L282)

```diff
-       const eU = null !== (jU = UU.timeoutMs) && void 0 !== jU ? jU : "Error" === UU.type ? FU : OU;
-       nU.m.Au("showBottomMessage", {
+       const Ne = null !== (Pe = ee.timeoutMs) && void 0 !== Pe ? Pe : "Error" === ee.type ? qe : ye;
+       Me.l.Dx("showBottomMessage", {
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L289` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L357) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L289)

```diff
-   39323: (UU, jU, eU) => {
+   38843: (ee, Pe, Ne) => {
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L292` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292)

```diff
-       e: () => FU
+       g: () => qe
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L294` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L362) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L294)

```diff
-     var nU = eU(15);
+     var Me = Ne(23);
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L301` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L369) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L301)

```diff
-       return FU(nU.e.get("isTouchScreen"), nU.e.get("clientEscMenuOptions").touchActionButtons)
+       return qe(Me.d.get("isTouchScreen"), Me.d.get("clientEscMenuOptions").touchActionButtons)
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L304` → after: `L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L372) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304)

```diff
-   42082: (UU, jU, eU) => {
+   41647: (ee, Pe, Ne) => {
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L306-L308` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L374) · [Before (L306-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L306-L308)

```diff
-       b: () => qU,
-       f: () => KU,
-       g: () => wU,
+       d: () => Qe,
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L310` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L376-L378) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L310)

```diff
-       i: () => tU
+       k: () => se,
+       n: () => le,
+       q: () => de
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L312-L314` → after: `L380-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L380-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L380-L382) · [Before (L312-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L312-L314)

```diff
-     var nU = eU(785),
-       FU = eU(2440),
-       OU = eU(7970);
+     var Me = Ne(760),
+       qe = Ne(2408),
+       ye = Ne(7850);
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L344-L347` → after: `L412-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L412-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L412-L415) · [Before (L344-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L344-L347)

```diff
-         Wu: 1,
-         IjU: 2,
-         GjU: 3,
-         pl: 4
+         Ax: 1,
+         cPe: 2,
+         aPe: 3,
+         FL: 4
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L381` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L449) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381)

```diff
-         this.steps = new pU(KU, uU), this.events = new pU(lU.length, uU), this.frames = new pU(JU.length, uU), this.cameraSets = new pU(OU.f, 256), this.changes = new pU(aU.length, 256)
+         this.steps = new Ye(te, xe), this.events = new Ye(Le.length, xe), this.frames = new Ye(me.length, xe), this.cameraSets = new Ye(ye.e, 256), this.changes = new Ye(ue.length, 256)
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L402` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L470) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L402)

```diff
-         UU[jU + 6] !== TU.pl && (null === (eU = this.rings) || void 0 === eU || eU.steps.push(UU, jU))
+         ee[Pe + 6] !== le.FL && (null === (Ne = this.rings) || void 0 === Ne || Ne.steps.push(ee, Pe))
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L433` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L501) · [Before (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L433)

```diff
-         return [`look records (${this.startedClient}): ${AU.join(",")}`, ...null !== (UU = null === eU || void 0 === eU ? void 0 : eU.steps.lines()) && void 0 !== UU ? UU : [], `mousemove events: ${lU.join(",")}`, ...null !== (jU = null === eU || void 0 === eU ? void 0 : eU.event … [truncated]
+         return [`look records (${this.startedClient}): ${Re.join(",")}`, ...null !== (ee = null === Ne || void 0 === Ne ? void 0 : Ne.steps.lines()) && void 0 !== ee ? ee : [], `mousemove events: ${Le.join(",")}`, ...null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.event … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L442` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L442)

```diff
-             const OU = null !== (eU = null === UU || void 0 === UU ? void 0 : UU.rows(nU, FU)) && void 0 !== eU ? eU : [];
+             const ye = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.rows(Me, qe)) && void 0 !== Ne ? Ne : [];
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L451` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L519) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L451)

```diff
-           client: null !== (eU = this.startedClient) && void 0 !== eU ? eU : "not started",
+           client: null !== (Ne = this.startedClient) && void 0 !== Ne ? Ne : "not started",
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L462` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L530) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L462)

```diff
-           el: null !== document.pointerLockElement,
+           HL: null !== document.pointerLockElement,
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L477` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L545) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L477)

```diff
-         (0, FU.e)(new Blob([jU], {
+         (0, qe.b)(new Blob([Pe], {
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L483` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L551) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L483)

```diff
-   46753: (UU, jU, eU) => {
+   46234: (ee, Pe, Ne) => {
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L495` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L563) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L495)

```diff
-       e: () => OU,
+       c: () => ye,
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L497-L498` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L565-L566) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L497-L498)

```diff
-       j: () => FU,
-       m: () => nU
+       k: () => qe,
+       n: () => Me
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L504` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L572) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L504)

```diff
-   13240: (UU, jU, eU) => {
+   13033: (ee, Pe, Ne) => {
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L506` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L574) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L506)

```diff
-       b: () => pU
+       e: () => Ye
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L508-L510` → after: `L576-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L576-L578) · [Before (L508-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L508-L510)

```diff
-     var nU = eU(15),
-       FU = eU(1171),
-       OU = eU(113);
+     var Me = Ne(23),
+       qe = Ne(1150),
+       ye = Ne(99);
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L513-L514` → after: `L581-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L581-L582) · [Before (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L513-L514)

```diff
-       const UU = nU.e.get("clientEscMenuOptions");
-       return nU.e.get("isTouchScreen") || (0, OU.isMobile)() ? (0, FU.p)(UU) : UU.mouseSensitivity
+       const ee = Me.d.get("clientEscMenuOptions");
+       return Me.d.get("isTouchScreen") || (0, ye.isMobile)() ? (0, qe.p)(ee) : ee.mouseSensitivity
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L517` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L585) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517)

```diff
-   13095: (UU, jU, eU) => {
+   12884: (ee, Pe, Ne) => {
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L520-L522` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L590) · [Before (L520-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L520-L522)

```diff
-       g: () => pU,
-       k: () => KU,
-       m: () => TU
+       h: () => le
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L524` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L524)

```diff
-     var nU = eU(22);
+     var Me = Ne(29);
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L601) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-       UU !== OU && (OU = UU, nU.m.Au(FU, UU))
+       ee !== ye && (ye = ee, Me.l.Dx(qe, ee))
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L540` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L608) · [Before (L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L540)

```diff
-   55659: (UU, jU, eU) => {
+   54975: (ee, Pe, Ne) => {
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L542-L543` → after: `L610-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L610-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610-L611) · [Before (L542-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L542-L543)

```diff
-       b: () => nU,
-       e: () => FU
+       e: () => Me,
+       h: () => qe
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L552` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L620) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L552)

```diff
-   44149: (UU, jU, eU) => {
+   43685: (ee, Pe, Ne) => {
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L554-L556` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L622-L624) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554-L556)

```diff
-       b: () => wU,
-       e: () => TU,
-       f: () => KU
+       c: () => se,
+       f: () => le,
+       g: () => te
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L559` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L627) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L559)

```diff
-       FU = eU(44134);
+       qe = Ne(43666);
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L565` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L633) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L565)

```diff
-       if (eU === FU.Pc) return;
+       if (Ne === qe.Mc) return;
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L570` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L638) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L570)

```diff
-       return (0, nU.d)(TU, !1, KU === FU.Ud ? null : KU)
+       return (0, Me.d)(le, !1, te === qe.Qd ? null : te)
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L575` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L575)

```diff
-       if (nU.length > FU.Cb) return !1;
+       if (Me.length > qe.Fb) return !1;
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L582` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L650) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L582)

```diff
-       if (pU === FU.Pc) return;
+       if (Ye === qe.Mc) return;
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L587` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L655) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L587)

```diff
-   39300: (UU, jU, eU) => {
+   38824: (ee, Pe, Ne) => {
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L589-L590` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L657-L658) · [Before (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L589-L590)

```diff
-       e: () => KU,
-       g: () => TU
+       b: () => te,
+       d: () => le
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L592` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L660) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592)

```diff
-     var nU = eU(15);
+     var Me = Ne(23);
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L599` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L667) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L599)

```diff
-       return null === (UU = nU.e.get("showDistantNametags")) || void 0 === UU || UU
+       return null === (ee = Me.d.get("showDistantNametags")) || void 0 === ee || ee
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L608` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L676) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L608)

```diff
-       }()) && void 0 !== UU ? UU : KU() ? 0 : FU
+       }()) && void 0 !== ee ? ee : te() ? 0 : qe
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L611` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L679) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L611)

```diff
-   46745: (UU, jU, eU) => {
+   46231: (ee, Pe, Ne) => {
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L617` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L685) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L617)

```diff
-       drainTextRerasters: () => uq.d,
+       drainTextRerasters: () => WQ.b,
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L624-L625` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L692-L693) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L624-L625)

```diff
-       loadTextIcons: () => uq.g,
-       rasterText: () => qq.d,
+       loadTextIcons: () => WQ.f,
+       rasterText: () => zQ.c,
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L627-L629` → after: `L695-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L695-L697) · [Before (L627-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L627-L629)

```diff
-       readDrawCensus: () => OA.h,
-       setTextHost: () => uq.p,
-       setTextLocalPlayer: () => uq.r,
+       readDrawCensus: () => FR.d,
+       setTextHost: () => WQ.l,
+       setTextLocalPlayer: () => WQ.o,
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L634` → after: `L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L702) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L634)

```diff
-       textChanged: () => uq.v,
+       textChanged: () => WQ.q,
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L639-L642` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L707-L710) · [Before (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L639-L642)

```diff
-     eU(42236);
-     var nU = eU(1414),
-       FU = eU(42556),
-       OU = eU(474);
+     Ne(41793);
+     var Me = Ne(1381),
+       qe = Ne(42124),
+       ye = Ne(459);
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L644-L657` → after: `L712-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L712-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L712-L725) · [Before (L644-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L644-L657)

```diff
-     var KU = eU(22),
-       TU = eU(6545),
-       wU = eU(42551),
-       qU = eU(1666),
-       uU = eU(773),
-       AU = eU(45737),
-       lU = eU(7964),
-       JU = eU(41925),
-       WU = eU(44134);
-     const aU = WU.Ib / 4,
-       zU = WU.p.PlaySound,
-       fU = WU.p.SoundReset,
-       tU = lU._.ReplayFailed,
-       HU = lU._.RecorderEvent;
+     var te = Ne(29),
+       le = Ne(6419),
+       se = Ne(42122),
+       Qe = Ne(1663),
+       xe = Ne(746),
+       Re = Ne(45251),
+       Le = Ne(7847),
+       me = Ne(41447),
+       he = Ne(43666);
+     const ue = he.Lb / 4,
+       He = he.q.PlaySound,
+       Xe = he.q.SoundReset,
+       de = Le.Z.ReplayFailed,
+       Ve = Le.Z.RecorderEvent;
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L661` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L729) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L661)

```diff
-         this.core = UU, this.memory = jU, this.audio = eU, this.serverIds = new Int32Array(256).fill(WU.cd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = ee, this.memory = Pe, this.audio = Ne, this.serverIds = new Int32Array(256).fill(he.$c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L666` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L734) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L666)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.hUU(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.ree(), this.ensureViews()), this.scratchPtr
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L693` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L761) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L693)

```diff
-           this.renderCapacity = UU && FU ? nU : 0, this.render = UU && FU ? UU : new Float32Array(0), this.vis = UU && FU ? FU : new Uint8Array(0)
+           this.renderCapacity = ee && qe ? Me : 0, this.render = ee && qe ? ee : new Float32Array(0), this.vis = ee && qe ? qe : new Uint8Array(0)
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L705` → after: `L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L773) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L705)

```diff
-           return (0, JU.d)(this.memory().buffer, UU, jU, eU, nU)
+           return (0, me.c)(this.memory().buffer, ee, Pe, Ne, Me)
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L713` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L781) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L713)

```diff
-         return (null === nU || void 0 === nU ? void 0 : nU.buffer) === this.memory().buffer && nU.byteOffset === eU && nU.byteLength >= UU ? nU : (this.scratchView = this.memoryData(eU, UU, 8, jU), this.scratchView)
+         return (null === Me || void 0 === Me ? void 0 : Me.buffer) === this.memory().buffer && Me.byteOffset === Ne && Me.byteLength >= ee ? Me : (this.scratchView = this.memoryData(Ne, ee, 8, Pe), this.scratchView)
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L737-L738` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L805-L806) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737-L738)

```diff
-             FU = wU + lU.Z;
-           if (eU === WU.p.EntitySpawned) {
+             qe = se + Le.V;
+           if (Ne === he.q.EntitySpawned) {
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L740-L743` → after: `L808-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L808-L811) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L740-L743)

```diff
-             if (nU !== WU.Nb.BYTES) throw NU(eU, wU, nU);
-             const UU = WU.Nb.serverId(OU, FU);
-             this.spawned(UU, WU.Nb.index(OU, FU), WU.Nb.kind(OU, FU)), null === (pU = jU.entityAdded) || void 0 === pU || pU.call(jU, UU)
-           } else if ((eU === WU.p.ChunkSlot || eU === WU.p.EntityInfoChanged) && !(0, WU.ke)(eU, OU, FU, nU, jU)) throw NU(eU, wU, nU);
+             if (Me !== he.Qb.BYTES) throw ze(Ne, se, Me);
+             const ee = he.Qb.serverId(ye, qe);
+             this.spawned(ee, he.Qb.index(ye, qe), he.Qb.kind(ye, qe)), null === (Ye = Pe.entityAdded) || void 0 === Ye || Ye.call(Pe, ee)
+           } else if ((Ne === he.q.ChunkSlot || Ne === he.q.EntityInfoChanged) && !(0, he.ie)(Ne, ye, qe, Me, Pe)) throw ze(Ne, se, Me);
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L759-L761` → after: `L827-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L827-L829) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L759-L761)

```diff
-             OU = FU + lU.Z;
-           if ((65535 & UU) === WU.p.EntityDespawned && UU >>> 16 === WU.Nb.BYTES) {
-             const UU = WU.Nb.serverId(eU, OU);
+             ye = qe + Le.V;
+           if ((65535 & ee) === he.q.EntityDespawned && ee >>> 16 === he.Qb.BYTES) {
+             const ee = he.Qb.serverId(Ne, ye);
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L763` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L831) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L763)

```diff
-             if (this.despawned(UU, WU.Nb.index(eU, OU))) null === (nU = jU.entityRemoved) || void 0 === nU || nU.call(jU, UU)
+             if (this.despawned(ee, he.Qb.index(Ne, ye))) null === (Me = Pe.entityRemoved) || void 0 === Me || Me.call(Pe, ee)
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L781` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L849) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L781)

```diff
-             XU = LU + lU.Z;
+             We = Ze + Le.V;
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L784` → after: `L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L852) · [Before (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L784)

```diff
-           else if (nU === lU._.LocalPlayerBound) {
+           else if (Me === Le.Z.LocalPlayerBound) {
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L786` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L854) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L786)

```diff
-             if (SU !== lU.Tb) throw NU(nU, LU, SU);
+             if (je !== Le.Rb) throw ze(Me, Ze, je);
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L788` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L856) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L788)

```diff
-           } else if (nU === lU._.LocalHurt) {
+           } else if (Me === Le.Z.LocalHurt) {
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L790` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L858) · [Before (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L790)

```diff
-             if (SU !== lU.Pb) throw NU(nU, LU, SU);
+             if (je !== Le.Nb) throw ze(Me, Ze, je);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L792` → after: `L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L860) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L792)

```diff
-           } else if (nU === lU._.AttackHit) {
+           } else if (Me === Le.Z.AttackHit) {
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L794` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L862) · [Before (L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L794)

```diff
-             if (SU !== lU.e) throw NU(nU, LU, SU);
+             if (je !== Le.c) throw ze(Me, Ze, je);
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L799-L800` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L867-L868) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L799-L800)

```diff
-             null === (qU = jU.attackHit) || void 0 === qU || qU.call(jU, UU, eU, FU, 0 !== (OU & lU.o.Crit), 0 !== (OU & lU.o.HitSelf))
-           } else if (nU === lU._.PhysicsType) {
+             null === (Qe = Pe.attackHit) || void 0 === Qe || Qe.call(Pe, ee, Ne, qe, 0 !== (ye & Le.i.Crit), 0 !== (ye & Le.i.HitSelf))
+           } else if (Me === Le.Z.PhysicsType) {
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L802` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L870) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L802)

```diff
-             if (SU !== lU.vc) throw NU(nU, LU, SU);
+             if (je !== Le.uc) throw ze(Me, Ze, je);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L804` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L872) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L804)

```diff
-           } else if (nU === lU._.VehicleEffect) {
+           } else if (Me === Le.Z.VehicleEffect) {
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L809` → after: `L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L877) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L809)

```diff
-           } else if (nU === lU._.ZoomChanged) {
+           } else if (Me === Le.Z.ZoomChanged) {
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L811` → after: `L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L879) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L811)

```diff
-             if (SU !== lU.ne) throw NU(nU, LU, SU);
+             if (je !== Le.ke) throw ze(Me, Ze, je);
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L813` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L881) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L813)

```diff
-           } else if (nU === lU._.ZoomDisabled) {
+           } else if (Me === Le.Z.ZoomDisabled) {
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L817` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L885) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L817)

```diff
-           } else if (nU === lU._.BhopDisabled) {
+           } else if (Me === Le.Z.BhopDisabled) {
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L821` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L889) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L821)

```diff
-           } else if (nU === lU._.GameCamera) {
+           } else if (Me === Le.Z.GameCamera) {
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L824` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L892) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L824)

```diff
-           } else if (nU === WU.p.ChunkSlot || nU === WU.p.EntityInfoChanged);
+           } else if (Me === he.q.ChunkSlot || Me === he.q.EntityInfoChanged);
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L832-L833` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L900-L901) · [Before (L832-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L832-L833)

```diff
-           } else if (nU >= WU.xd && nU <= WU.yd && nU !== lU._.EnvLighting) {
-             if (!(0, WU.ke)(nU, pU, XU, SU, jU)) throw NU(nU, LU, SU);
+           } else if (Me >= he.ld && Me <= he.nd && Me !== Le.Z.EnvLighting) {
+             if (!(0, he.ie)(Me, Ye, We, je, Pe)) throw ze(Me, Ze, je);
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L850` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L918) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L850)

```diff
-         (null === (UU = nU) || void 0 === UU ? void 0 : UU.buffer) === eU && nU.byteOffset === jU || (nU = (0, JU.d)(eU, jU, WU.w.BYTES, 8, "the audio view"), this.audioView = nU), nU && this.audio.applyListener(nU)
+         (null === (ee = Me) || void 0 === ee ? void 0 : ee.buffer) === Ne && Me.byteOffset === Pe || (Me = (0, me.c)(Ne, Pe, he.v.BYTES, 8, "the audio view"), this.audioView = Me), Me && this.audio.applyListener(Me)
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L853` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L921) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L853)

```diff
-         return this.indexById.get("number" === typeof UU ? UU : +UU)
+         return this.indexById.get("number" === typeof ee ? ee : +ee)
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L856` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L924) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L856)

```diff
-         return UU !== WU.cd && UU === WU.u.localId(this.apiView, 0)
+         return ee !== he.$c && ee === he.u.localId(this.apiView, 0)
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L860` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L928) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L860)

```diff
-         return this.readPosition("number" === typeof UU ? UU : +UU, jU) ? jU : null
+         return this.readPosition("number" === typeof ee ? ee : +ee, Pe) ? Pe : null
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L886` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L954) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L886)

```diff
-         return 0 === eU ? null : 0 !== (eU & WU.je.Alive)
+         return 0 === Ne ? null : 0 !== (Ne & he.ge.Alive)
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L890` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L958) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L890)

```diff
-         return void 0 === jU ? this.isLocal("number" === typeof UU ? UU : +UU) ? "Player" : null : LU(this.kinds[jU])
+         return void 0 === Pe ? this.isLocal("number" === typeof ee ? ee : +ee) ? "Player" : null : Ze(this.kinds[Pe])
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L893` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L961) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L893)

```diff
-         if (jU >= 1048576) throw new JU.b(`entity ${UU} spawned at index ${jU}`);
+         if (Pe >= 1048576) throw new me.b(`entity ${ee} spawned at index ${Pe}`);
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L898` → after: `L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L966) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L898)

```diff
-         return this.indexById.get(UU) === jU && (this.indexById.delete(UU), eU = !0), jU < this.serverIds.length && this.serverIds[jU] === UU && (this.serverIds[jU] = WU.cd, this.kinds[jU] = 0, this.idStr[jU] = null), eU
+         return this.indexById.get(ee) === Pe && (this.indexById.delete(ee), Ne = !0), Pe < this.serverIds.length && this.serverIds[Pe] === ee && (this.serverIds[Pe] = he.$c, this.kinds[Pe] = 0, this.idStr[Pe] = null), Ne
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L905` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L973) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L905)

```diff
-         const nU = new Int32Array(eU).fill(WU.cd);
+         const Me = new Int32Array(Ne).fill(he.$c);
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L917` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L985) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L917)

```diff
-         this.buffer = UU, this.viewPtr < 0 && (this.viewPtr = this.core.k_()), this.view = new DataView(UU, this.viewPtr, WU.u.BYTES), this.rereadDirectory()
+         this.buffer = ee, this.viewPtr < 0 && (this.viewPtr = this.core.J_()), this.view = new DataView(ee, this.viewPtr, he.u.BYTES), this.rereadDirectory()
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L922` → after: `L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L990) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L922)

```diff
-       return UU >>> WU.b === WU.r.Item
+       return ee >>> he.c === he.t.Item
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L928-L933` → after: `L996-L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L996-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L996-L1001) · [Before (L928-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L928-L933)

```diff
-       switch (UU >>> WU.b) {
-         case WU.r.Lifeform:
-           return null !== (jU = uU.i[nU]) && void 0 !== jU ? jU : null;
-         case WU.r.Throwable:
-           return null !== (eU = AU.h[nU]) && void 0 !== eU ? eU : null;
-         case WU.r.Mesh:
+       switch (ee >>> he.c) {
+         case he.t.Lifeform:
+           return null !== (Pe = xe.f[Me]) && void 0 !== Pe ? Pe : null;
+         case he.t.Throwable:
+           return null !== (Ne = Re.o[Me]) && void 0 !== Ne ? Ne : null;
+         case he.t.Mesh:
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L935` → after: `L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1003) · [Before (L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L935)

```diff
-         case WU.r.Audio:
+         case he.t.Audio:
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L937` → after: `L1005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1005) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L937)

```diff
-         case WU.r.Item:
+         case he.t.Item:
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1014) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-       if (eU < lU.Td.HEAD_BYTES) return null;
+       if (Ne < Le.Id.HEAD_BYTES) return null;
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L950-L951` → after: `L1018-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1018-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1018-L1019) · [Before (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L950-L951)

```diff
-         pU = lU.Td.HEAD_BYTES + (0, lU.Ge)(FU);
-       if (nU !== lU.Td.UPDATE && nU !== lU.Td.REMOVE || FU > eU || pU + OU > eU) return null;
+         Ye = Le.Id.HEAD_BYTES + (0, Le.Ge)(qe);
+       if (Me !== Le.Id.UPDATE && Me !== Le.Id.REMOVE || qe > Ne || Ye + ye > Ne) return null;
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L958` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1026) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L958)

```diff
-         name: KU(lU.Td.HEAD_BYTES, FU),
+         name: te(Le.Id.HEAD_BYTES, qe),
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L964-L973` → after: `L1032-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1032-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1032-L1042) · [Before (L964-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L964-L973)

```diff
-       return new JU.b(`event ${UU} at ${jU} of ${eU} bytes`)
-     }
-     var XU = eU(9768),
-       oU = eU(448);
-     var EU = eU(42583),
-       BU = eU(2704),
-       ZU = eU(12896),
-       rU = eU(44469),
-       YU = eU(2641),
-       IU = eU(42491);
+       return new me.b(`event ${ee} at ${Pe} of ${Ne} bytes`)
+     }
+     var We = Ne(9560),
+       ke = Ne(437);
+     var De = Ne(5885),
+       Je = Ne(42160),
+       ve = Ne(2661),
+       pe = Ne(12713),
+       Ae = Ne(44058),
+       ne = Ne(2608),
+       Ue = Ne(42040);
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1010` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1079) · [Before (L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1010)

```diff
-     var wj = eU(42762);
+     var QP = Ne(42339);
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1015` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1084) · [Before (L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1015)

```diff
-       return Math.abs(jU - FU) < 1e-9 ? jU : FU
+       return Math.abs(Pe - qe) < 1e-9 ? Pe : qe
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1019` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1088) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1019)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.pG = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.Qv = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1064` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1133) · [Before (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1064)

```diff
-           this.phase = "hold", this.pG = 0, nU = Math.max(0, UU - FU), eU = !0
+           this.phase = "hold", this.Qv = 0, Me = Math.max(0, ee - qe), Ne = !0
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1068-L1069` → after: `L1137-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1137-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1137-L1138) · [Before (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1068-L1069)

```diff
-           this.pG += nU;
-           const UU = Math.min(this.pG - this.holdMs, this.sinceTurnMs - xU);
+           this.Qv += Me;
+           const ee = Math.min(this.Qv - this.holdMs, this.sinceTurnMs - ce);
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1077-L1078` → after: `L1146-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146-L1147) · [Before (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1077-L1078)

```diff
-       mI: 0,
-       nG: 0
+       gJ: 0,
+       iJ: 0
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1114` → after: `L1183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1183) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1114)

```diff
-       return "string" === typeof UU ? UU : Wj(UU, 3) ? Rj(UU) : void 0
+       return "string" === typeof ee ? ee : uP(ee, 3) ? ZP(ee) : void 0
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1140` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1209) · [Before (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1140)

```diff
-       if (void 0 !== UU) return "string" === typeof UU ? zj.includes(UU) ? UU : void 0 : Wj(UU, 4) ? [Hj(UU[0], 0, 1, 0), Hj(UU[1], pj, Kj, 0), Hj(UU[2], 0, 1, 1), Hj(UU[3], pj, Kj, 1)] : "linear"
+       if (void 0 !== ee) return "string" === typeof ee ? XP.includes(ee) ? ee : void 0 : uP(ee, 4) ? [FP(ee[0], 0, 1, 0), FP(ee[1], tP, lP, 0), FP(ee[2], 0, 1, 1), FP(ee[3], tP, lP, 1)] : "linear"
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1160` → after: `L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1229) · [Before (L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1160)

```diff
-         holdMs: Hj(null !== (jU = UU.holdMs) && void 0 !== jU ? jU : 0, 0, eU, 0),
+         holdMs: FP(null !== (Pe = ee.holdMs) && void 0 !== Pe ? Pe : 0, 0, Ne, 0),
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1197-L1198` → after: `L1266-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1266-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1266-L1267) · [Before (L1197-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1197-L1198)

```diff
-     var hj = eU(42771),
-       Vj = eU(42306);
+     var EP = Ne(42347),
+       TP = Ne(41863);
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1206` → after: `L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1275) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1206)

```diff
-       return null !== (eU = UU.fov) && void 0 !== eU ? eU : jU.getDefaultFov()
+       return null !== (Ne = ee.fov) && void 0 !== Ne ? Ne : Pe.getDefaultFov()
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1221` → after: `L1290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1290) · [Before (L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1221)

```diff
-         this.settings = UU, this.Cu = jU, this.targets = eU, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.xW = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = ee, this.xR = Pe, this.targets = Ne, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.Hu = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1225-L1228` → after: `L1294-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1294-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1294-L1297) · [Before (L1225-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1225-L1228)

```diff
-           heading: (0, IU.w)((0, YU.g)(null !== (FU = UU.viewHeading) && void 0 !== FU ? FU : 0)),
-           pitch: (0, IU.m)((0, YU.g)(null !== (OU = UU.viewElevation) && void 0 !== OU ? OU : 45))
-         }, this.closestDistance = null !== (pU = UU.closestDistance) && void 0 !== pU ? pU : Math.min(6, null !== (KU = UU.furthestDistance) && void 0 !== KU ? KU : 1 / 0), this.furthestDistance = null !== (TU = UU.furthestDistance) && void 0 !== TU ? TU : Math.max(64, this.close … [truncated]
-         const wU = (0, IU.k)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, Ue.x)((0, ne.m)(null !== (qe = ee.viewHeading) && void 0 !== qe ? qe : 0)),
+           pitch: (0, Ue.j)((0, ne.m)(null !== (ye = ee.viewElevation) && void 0 !== ye ? ye : 45))
+         }, this.closestDistance = null !== (Ye = ee.closestDistance) && void 0 !== Ye ? Ye : Math.min(6, null !== (te = ee.furthestDistance) && void 0 !== te ? te : 1 / 0), this.furthestDistance = null !== (le = ee.furthestDistance) && void 0 !== le ? le : Math.max(64, this.close … [truncated]
+         const se = (0, Ue.h)(this.base.heading, this.base.pitch, this.forward),
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1235-L1238` → after: `L1304-L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1304-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1304-L1307) · [Before (L1235-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1235-L1238)

```diff
-         this.placeGoal(null !== (nU = this.settings.fov) && void 0 !== nU ? nU : this.Cu.getBaseFov()), this.goal[4] = (0, IU.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const OU = null !== (FU = this.settings.smoothMs) && void 0 !== FU ? FU : 400;
-         !this.started || OU < 1 ? (yj(this.goal, this.smoothed), this.xW.fill(0), this.started = !0) : gj(this.smoothed, this.xW, this.goal, OU, UU), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, IU.m)(this.smoothed[5]), jU.apply(this.angles, eU);
-         const pU = (0, IU.k)(eU.heading, eU.pitch, this.forward);
+         this.placeGoal(null !== (Me = this.settings.fov) && void 0 !== Me ? Me : this.xR.getBaseFov()), this.goal[4] = (0, Ue.D)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const ye = null !== (qe = this.settings.smoothMs) && void 0 !== qe ? qe : 400;
+         !this.started || ye < 1 ? (oP(this.goal, this.smoothed), this.Hu.fill(0), this.started = !0) : GP(this.smoothed, this.Hu, this.goal, ye, ee), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Ue.j)(this.smoothed[5]), Pe.apply(this.angles, Ne);
+         const Ye = (0, Ue.h)(Ne.heading, Ne.pitch, this.forward);
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1240` → after: `L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1309) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1240)

```diff
-         eU.fov = ij(this.settings, this.Cu)
+         Ne.fov = gP(this.settings, this.xR)
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1243` → after: `L1312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1312) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1243)

```diff
-         UU instanceof Qj && (yj(UU.goal, this.goal), yj(UU.smoothed, this.smoothed), yj(UU.xW, this.xW), this.framedTargets = UU.framedTargets, this.started = UU.started)
+         ee instanceof rP && (oP(ee.goal, this.goal), oP(ee.smoothed, this.smoothed), oP(ee.Hu, this.Hu), this.framedTargets = ee.framedTargets, this.started = ee.started)
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1246` → after: `L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1315) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1246)

```diff
-         this.xW.fill(0), this.started = !1
+         this.Hu.fill(0), this.started = !1
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1257` → after: `L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1326) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1257)

```diff
-           const UU = this.targets.aimPoint(this.Cu.localPlayerId);
+           const ee = this.targets.aimPoint(this.xR.localPlayerId);
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1273-L1276` → after: `L1342-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1342-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1342-L1345) · [Before (L1273-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1273-L1276)

```diff
-         const OU = Math.tan((0, YU.g)(UU) / 2),
-           pU = Math.atan(OU * (!0 === this.settings.letterbox ? Vj.h : 1)),
-           KU = Math.atan(OU * this.Cu.getAspectRatio()),
-           TU = (FU + (null !== (jU = this.settings.padding) && void 0 !== jU ? jU : 2)) / Math.sin(Math.min(pU, KU));
+         const ye = Math.tan((0, ne.m)(ee) / 2),
+           Ye = Math.atan(ye * (!0 === this.settings.letterbox ? TP.d : 1)),
+           te = Math.atan(ye * this.xR.getAspectRatio()),
+           le = (qe + (null !== (Pe = this.settings.padding) && void 0 !== Pe ? Pe : 2)) / Math.sin(Math.min(Ye, te));
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1288` → after: `L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1357) · [Before (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1288)

```diff
-         this.limits = UU, this.yawOffset = 0, this.pitchOffset = 0, this.CA = 0, this.pointedAt = null
+         this.limits = ee, this.yawOffset = 0, this.pitchOffset = 0, this.NL = 0, this.pointedAt = null
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1291` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1360) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1291)

```diff
-         this.limits && (this.yawOffset = UU.yawOffset, this.pitchOffset = UU.pitchOffset, this.CA = UU.CA)
+         this.limits && (this.yawOffset = ee.yawOffset, this.pitchOffset = ee.pitchOffset, this.NL = ee.NL)
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1296-L1298` → after: `L1365-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1365-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1365-L1367) · [Before (L1296-L1298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1296-L1298)

```diff
-         const nU = Number.isFinite(jU.mI) ? jU.mI : 0,
-           FU = Number.isFinite(jU.nG) ? jU.nG : 0;
-         if (jU.pointedAt) this.CA = 0, this.pointedAt = {
+         const Me = Number.isFinite(Pe.gJ) ? Pe.gJ : 0,
+           qe = Number.isFinite(Pe.iJ) ? Pe.iJ : 0;
+         if (Pe.pointedAt) this.NL = 0, this.pointedAt = {
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1302` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1371) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1302)

```diff
-         else if (0 !== nU || 0 !== FU) this.CA = 0, this.yawOffset += nU, this.pitchOffset += FU;
+         else if (0 !== Me || 0 !== qe) this.NL = 0, this.yawOffset += Me, this.pitchOffset += qe;
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1304-L1305` → after: `L1373-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1373-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1373-L1374) · [Before (L1304-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1304-L1305)

```diff
-           const jU = Math.max(0, this.CA + UU - 200) - Math.max(0, this.CA - 200);
-           if (this.CA += UU, void 0 !== eU.returnMs && jU > 0) {
+           const Pe = Math.max(0, this.NL + ee - 200) - Math.max(0, this.NL - 200);
+           if (this.NL += ee, void 0 !== Ne.returnMs && Pe > 0) {
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1313` → after: `L1382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1382) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1313)

```diff
-         if (UU.maxYaw >= 180) this.yawOffset = (0, IU.z)(0, this.yawOffset);
+         if (ee.maxYaw >= 180) this.yawOffset = (0, Ue.A)(0, this.yawOffset);
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1315` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1384) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1315)

```diff
-           const jU = (0, YU.g)(UU.maxYaw);
+           const Pe = (0, ne.m)(ee.maxYaw);
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1318` → after: `L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1387) · [Before (L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1318)

```diff
-         const jU = (0, YU.g)(UU.maxPitch);
+         const Pe = (0, ne.m)(ee.maxPitch);
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1322-L1324` → after: `L1391-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1391-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1391-L1393) · [Before (L1322-L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1322-L1324)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, IU.z)(UU.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - UU.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
-         const eU = (0, IU.m)(UU.pitch + this.pitchOffset);
-         this.pitchOffset = eU - UU.pitch, jU.heading = (0, IU.w)(UU.heading + this.yawOffset), jU.pitch = eU
+         this.pointedAt && this.limits && (this.yawOffset = (0, Ue.A)(ee.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ee.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         const Ne = (0, Ue.j)(ee.pitch + this.pitchOffset);
+         this.pitchOffset = Ne - ee.pitch, Pe.heading = (0, Ue.x)(ee.heading + this.yawOffset), Pe.pitch = Ne
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1327` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1396) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1327)

```diff
-         jU.heading = (0, IU.w)(UU.heading - this.yawOffset), jU.pitch = (0, IU.m)(UU.pitch - this.pitchOffset)
+         Pe.heading = (0, Ue.x)(ee.heading - this.yawOffset), Pe.pitch = (0, Ue.j)(ee.pitch - this.pitchOffset)
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1355` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1424) · [Before (L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1355)

```diff
-       for (let pU = 0; pU < 3; pU++) OU[pU] = FU ? UU[pU] * nU : eU[pU] - jU[pU];
+       for (let Ye = 0; Ye < 3; Ye++) ye[Ye] = qe ? ee[Ye] * Me : Ne[Ye] - Pe[Ye];
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1378-L1381` → after: `L1447-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1447-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1447-L1450) · [Before (L1378-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1378-L1381)

```diff
-       const KU = OU ? UU : 2 * jU - eU,
-         TU = pU ? eU : 2 * jU - UU,
-         wU = OU ? nU : FU,
-         qU = pU ? FU : nU,
+       const te = ye ? ee : 2 * Pe - Ne,
+         le = Ye ? Ne : 2 * Pe - ee,
+         se = ye ? Me : qe,
+         Qe = Ye ? qe : Me,
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1400` → after: `L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1469) · [Before (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1400)

```diff
-       return Math.abs(UU.pitch) >= IU.e
+       return Math.abs(ee.pitch) >= Ue.c
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1428` → after: `L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1497) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1428)

```diff
-         if (OU > 0 && "aim" !== wU && "aim" !== qU && this.liveTangent(UU, KU)) return eU.heading = (0, IU.w)(KU.heading), void(eU.pitch = KU.pitch);
+         if (ye > 0 && "aim" !== se && "aim" !== Qe && this.liveTangent(ee, te)) return Ne.heading = (0, Ue.x)(te.heading), void(Ne.pitch = te.pitch);
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1433-L1435` → after: `L1502-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1502-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1502-L1504) · [Before (L1433-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1433-L1435)

```diff
-           lU = (0, IU.A)(KU.heading, TU.heading),
-           JU = Ue(UU, uU ? (0, IU.A)(KU.heading, this.beforeAngles.heading) : 0, KU.heading, lU, AU ? (0, IU.A)(lU, this.afterAngles.heading) : 0, uU, AU);
-         eU.heading = (0, IU.w)(JU), eU.pitch = (0, IU.m)(Ue(UU, this.beforeAngles.pitch, KU.pitch, TU.pitch, this.afterAngles.pitch, uU, AU))
+           Le = (0, Ue.D)(te.heading, le.heading),
+           me = PN(ee, xe ? (0, Ue.D)(te.heading, this.beforeAngles.heading) : 0, te.heading, Le, Re ? (0, Ue.D)(Le, this.afterAngles.heading) : 0, xe, Re);
+         Ne.heading = (0, Ue.x)(me), Ne.pitch = (0, Ue.j)(PN(ee, this.beforeAngles.pitch, te.pitch, le.pitch, this.afterAngles.pitch, xe, Re))
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1450` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1519) · [Before (L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1450)

```diff
-           if (UU) return (0, IU.v)(jU, UU, nU), "aim"
+           if (ee) return (0, Ue.u)(Pe, ee, Me), "aim"
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1469` → after: `L1538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1538) · [Before (L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1469)

```diff
-         const OU = null !== (nU = this.restDirectionTo(eU, eU + 1, UU, jU)) && void 0 !== nU ? nU : this.restDirectionTo(eU, eU - 1, UU, jU);
+         const ye = null !== (Me = this.restDirectionTo(Ne, Ne + 1, ee, Pe)) && void 0 !== Me ? Me : this.restDirectionTo(Ne, Ne - 1, ee, Pe);
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1490` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1559) · [Before (L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1490)

```diff
-       }(UU.lookDirection, jU.lookDirection) : (nU = UU.lookAt, FU = jU.lookAt, "object" !== typeof nU || "object" !== typeof FU ? nU === FU : Mj(nU, FU) < mj);
+       }(ee.lookDirection, Pe.lookDirection) : (Me = ee.lookAt, qe = Pe.lookAt, "object" !== typeof Me || "object" !== typeof qe ? Me === qe : OP(Me, qe) < CP);
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1517` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1586) · [Before (L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1517)

```diff
-             easing: (0, wj.v)(null !== (jU = UU.easing) && void 0 !== jU ? jU : "linear")
+             easing: (0, QP.o)(null !== (Pe = ee.easing) && void 0 !== Pe ? Pe : "linear")
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1531-L1534` → after: `L1600-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1600-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1600-L1603) · [Before (L1531-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1531-L1534)

```diff
-             const pU = null !== UU && void 0 !== UU ? UU : Pj(null !== eU && void 0 !== eU ? eU : jU, jU),
-               KU = null !== eU && void 0 !== eU ? eU : Pj(null !== UU && void 0 !== UU ? UU : jU, jU),
-               TU = UU ? nU : FU,
-               wU = eU ? FU : nU,
+             const Ye = null !== ee && void 0 !== ee ? ee : bP(null !== Ne && void 0 !== Ne ? Ne : Pe, Pe),
+               te = null !== Ne && void 0 !== Ne ? Ne : bP(null !== ee && void 0 !== ee ? ee : Pe, Pe),
+               le = ee ? Me : qe,
+               se = Ne ? qe : Me,
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1571` → after: `L1640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1640) · [Before (L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1571)

```diff
-         return eU.index = nU, eU.toIndex = FU, eU.segmentMs = OU, eU.u = OU > 0 ? (0, wj.r)((UU - jU[nU].timeMs) / OU, jU[nU].easing) : 1, eU.curved = this.smooth && OU > 0, eU.beforeIndex = this.prevNodes[nU], eU.afterIndex = this.nextNodes[FU], eU.beforeMs = this.prevGaps[nU],  … [truncated]
+         return Ne.index = Me, Ne.toIndex = qe, Ne.segmentMs = ye, Ne.u = ye > 0 ? (0, QP.m)((ee - Pe[Me].timeMs) / ye, Pe[Me].easing) : 1, Ne.curved = this.smooth && ye > 0, Ne.beforeIndex = this.prevNodes[Me], Ne.afterIndex = this.nextNodes[qe], Ne.beforeMs = this.prevGaps[Me],  … [truncated]
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1585` → after: `L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1654) · [Before (L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1585)

```diff
-         return null !== (eU = this.nodes[UU].keyframe.fov) && void 0 !== eU ? eU : jU
+         return null !== (Ne = this.nodes[ee].keyframe.fov) && void 0 !== Ne ? Ne : Pe
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1590` → after: `L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1659) · [Before (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1590)

```diff
-         return nU >= 0 && nU <= eU ? nU : this.loopMs <= 0 || eU < 2 ? -1 : nU < 0 ? eU - 1 : 1
+         return Me >= 0 && Me <= Ne ? Me : this.loopMs <= 0 || Ne < 2 ? -1 : Me < 0 ? Ne - 1 : 1
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1598` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1667) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1598)

```diff
-         const nU = 0 === UU ? eU : UU;
+         const Me = 0 === ee ? Ne : ee;
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1608` → after: `L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1677) · [Before (L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1608)

```diff
-         this.Cu = UU, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = jU => UU.getEntityPosition(jU), this.readAimP … [truncated]
+         this.xR = ee, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = Pe => ee.getEntityPosition(Pe), this.readAimP … [truncated]
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1611` → after: `L1680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1680) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1611)

```diff
-         return "string" !== typeof UU ? Wj(UU, 3) ? UU : null : this.resolve(UU, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof ee ? uP(ee, 3) ? ee : null : this.resolve(ee, this.readAimPoint, this.lastAimPoints)
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1614-L1615` → after: `L1683-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1683-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1683-L1684) · [Before (L1614-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1614-L1615)

```diff
-         const jU = "string" === typeof UU ? this.Cu.getEntityAimPoint(UU) : UU;
-         return jU && Wj(jU, 3) ? jU : null
+         const Pe = "string" === typeof ee ? this.xR.getEntityAimPoint(ee) : ee;
+         return Pe && uP(Pe, 3) ? Pe : null
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1621-L1622` → after: `L1690-L1691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1690-L1691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1690-L1691) · [Before (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1621-L1622)

```diff
-         const jU = Oe(this.lastHeadings, UU, this.Cu.getEntityHeading(UU));
-         return void 0 !== jU ? jU : UU === this.Cu.localPlayerId ? 0 : this.heading(this.Cu.localPlayerId)
+         const Pe = YN(this.lastHeadings, ee, this.xR.getEntityHeading(ee));
+         return void 0 !== Pe ? Pe : ee === this.xR.localPlayerId ? 0 : this.heading(this.xR.localPlayerId)
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1626` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1695) · [Before (L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1626)

```diff
-         return null !== (jU = Oe(this.lastPitches, UU, this.Cu.getEntityPitch(UU))) && void 0 !== jU ? jU : 0
+         return null !== (Pe = YN(this.lastPitches, ee, this.xR.getEntityPitch(ee))) && void 0 !== Pe ? Pe : 0
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1630` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1699) · [Before (L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1630)

```diff
-         return null !== (jU = Oe(this.lastLookHeadings, UU, this.Cu.getEntityLookHeading(UU))) && void 0 !== jU ? jU : this.heading(UU)
+         return null !== (Pe = YN(this.lastLookHeadings, ee, this.xR.getEntityLookHeading(ee))) && void 0 !== Pe ? Pe : this.heading(ee)
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1635` → after: `L1704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1704) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1635)

```diff
-         return nU && Wj(nU, 3) ? (FU || (FU = [0, 0, 0], eU.set(UU, FU)), FU[0] = nU[0], FU[1] = nU[1], FU[2] = nU[2], FU) : FU || (UU === this.Cu.localPlayerId ? null : this.resolve(this.Cu.localPlayerId, jU, eU))
+         return Me && uP(Me, 3) ? (qe || (qe = [0, 0, 0], Ne.set(ee, qe)), qe[0] = Me[0], qe[1] = Me[1], qe[2] = Me[2], qe) : qe || (ee === this.xR.localPlayerId ? null : this.resolve(this.xR.localPlayerId, Pe, Ne))
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1651` → after: `L1720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1720) · [Before (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1651)

```diff
-           KU = pU < 0 || OU <= pU ? OU : OU + (pU - OU) * Math.exp(-nU / 150);
+           te = Ye < 0 || ye <= Ye ? ye : ye + (Ye - ye) * Math.exp(-Me / 150);
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1688` → after: `L1757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1757) · [Before (L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1688)

```diff
-       OU && (0, IU.v)(UU, OU, FU)
+       ye && (0, Ue.u)(ee, ye, qe)
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1692` → after: `L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1761) · [Before (L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1692)

```diff
-         this.settings = UU, this.Cu = jU, this.targets = eU, this.base = void 0, this.base = qe(nU)
+         this.settings = ee, this.xR = Pe, this.targets = Ne, this.base = void 0, this.base = xN(Me)
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1697` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1766) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1697)

```diff
-         lj(FU.position, eU.position), Ae(FU.position, FU.lookDirection, null !== (nU = FU.lookAt) && void 0 !== nU ? nU : this.Cu.localPlayerId, this.targets, this.base), jU.apply(this.base, eU), eU.fov = ij(FU, this.Cu)
+         mP(qe.position, Ne.position), LN(qe.position, qe.lookDirection, null !== (Me = qe.lookAt) && void 0 !== Me ? Me : this.xR.localPlayerId, this.targets, this.base), Pe.apply(this.base, Ne), Ne.fov = gP(qe, this.xR)
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1708` → after: `L1777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1777) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1708)

```diff
-         this.settings = UU, this.Cu = jU, this.targets = eU, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.xW = [0, 0, 0], this.started = !1, this.pull = new we, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = ee, this.xR = Pe, this.targets = Ne, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.Hu = [0, 0, 0], this.started = !1, this.pull = new QN, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1716` → after: `L1785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1785) · [Before (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1716)

```diff
-           KU = null !== (FU = pU.target) && void 0 !== FU ? FU : this.Cu.localPlayerId,
+           te = null !== (qe = Ye.target) && void 0 !== qe ? qe : this.xR.localPlayerId,
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1723-L1725` → after: `L1792-L1794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1792-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1792-L1794) · [Before (L1723-L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1723-L1725)

```diff
-         TU && (uU = this.foundFeet && Mj(this.lastFeet, TU) > 32 + .1 * UU, lj(TU, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (AU = wU ? this.targets.aimPoint(KU) : null) && void 0 !== AU ? AU : TU, KU), qU || this.drag.orbit(this.goal, null !== (lU = this.targe … [truncated]
-         const JU = null !== (OU = pU.smoothMs) && void 0 !== OU ? OU : 0;
-         !this.started || JU < 1 || uU ? (lj(this.goal, this.smoothed), this.xW.fill(0), this.started = !0) : gj(this.smoothed, this.xW, this.goal, JU, UU), uU && this.pull.reset(), lj(this.smoothed, eU.position);
+         le && (xe = this.foundFeet && OP(this.lastFeet, le) > 32 + .1 * ee, mP(le, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Re = se ? this.targets.aimPoint(te) : null) && void 0 !== Re ? Re : le, te), Qe || this.drag.orbit(this.goal, null !== (Le = this.targe … [truncated]
+         const me = null !== (ye = Ye.smoothMs) && void 0 !== ye ? ye : 0;
+         !this.started || me < 1 || xe ? (mP(this.goal, this.smoothed), this.Hu.fill(0), this.started = !0) : GP(this.smoothed, this.Hu, this.goal, me, ee), xe && this.pull.reset(), mP(this.smoothed, Ne.position);
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1737` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1806) · [Before (L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1737)

```diff
-             FU = (0, IU.w)(this.eyeHeading + (0, IU.z)(this.eyeHeading, jU) * nU),
+             qe = (0, Ue.x)(this.eyeHeading + (0, Ue.A)(this.eyeHeading, Pe) * Me),
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1739-L1740` → after: `L1808-L1809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1808-L1809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1808-L1809) · [Before (L1739-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1739-L1740)

```diff
-             pU = KU !== this.Cu.localPlayerId && Number.isFinite(FU) && Number.isFinite(OU) && !uU;
-           this.eyeHeading = pU ? FU : (0, IU.w)(jU), this.eyePitch = pU ? OU : eU, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             Ye = te !== this.xR.localPlayerId && Number.isFinite(qe) && Number.isFinite(ye) && !xe;
+           this.eyeHeading = Ye ? qe : (0, Ue.x)(Pe), this.eyePitch = Ye ? ye : Ne, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1743` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1812) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1743)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, Ae(aU, pU.lookDirection, null !== (zU = pU.lookAt) && void 0 !== zU ? zU : KU, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, LN(ue, Ye.lookDirection, null !== (He = Ye.lookAt) && void 0 !== He ? He : te, this.targets, this.base)
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1745` → after: `L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1814) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1745)

```diff
-         jU.apply(qU && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, eU), eU.fov = ij(pU, this.Cu)
+         Pe.apply(Qe && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Ne), Ne.fov = gP(Ye, this.xR)
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1748` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1817) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1748)

```diff
-         UU instanceof Je && iU(UU.settings.target, this.settings.target) && ((0, IU.n)(UU.base, this.base), lj(UU.goal, this.goal), lj(UU.lastFeet, this.lastFeet), this.foundFeet = UU.foundFeet, lj(UU.smoothed, this.smoothed), lj(UU.xW, this.xW), this.started = UU.started, this.e … [truncated]
+         ee instanceof hN && ge(ee.settings.target, this.settings.target) && ((0, Ue.n)(ee.base, this.base), mP(ee.goal, this.goal), mP(ee.lastFeet, this.lastFeet), this.foundFeet = ee.foundFeet, mP(ee.smoothed, this.smoothed), mP(ee.Hu, this.Hu), this.started = ee.started, this.e … [truncated]
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1751` → after: `L1820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1820) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1751)

```diff
-         ue(this.base, UU), this.xW.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         RN(this.base, ee), this.Hu.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1763` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1832) · [Before (L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1763)

```diff
-         }(this.Cu, nU, pU, OU), OU, pU, jU);
+         }(this.xR, Me, Ye, ye), ye, Ye, Pe);
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1784` → after: `L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1853) · [Before (L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1784)

```diff
-         this.settings = UU, this.Cu = jU, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = UU.keyframes.length > 0 ? new Fe(UU.keyframes, null === (FU = UU.smooth) || void 0 === FU || FU, null !== (OU = UU.loop) && void 0  … [truncated]
+         this.settings = ee, this.xR = Pe, this.sampler = void 0, this.base = void 0, this.resolveTarget = void 0, this.elapsedMs = 0, this.sampler = ee.keyframes.length > 0 ? new yN(ee.keyframes, null === (qe = ee.smooth) || void 0 === qe || qe, null !== (ye = ee.loop) && void 0  … [truncated]
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1793` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1862) · [Before (L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1793)

```diff
-         const nU = ij(this.settings, this.Cu);
+         const Me = gP(this.settings, this.xR);
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1812` → after: `L1881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1881) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1812)

```diff
-         this.settings = UU, this.Cu = jU, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
+         this.settings = ee, this.xR = Pe, this.pose = void 0, this.lastGoodPose = void 0, this.look = void 0, this.targets = void 0, this.mode = void 0, this.warnedNonFinite = !1;
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1825` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1894) · [Before (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1825)

```diff
-         }), this.look = new Cj(UU.playerLook), this.targets = null !== (nU = null === eU || void 0 === eU ? void 0 : eU.targets) && void 0 !== nU ? nU : new pe(jU);
+         }), this.look = new BP(ee.playerLook), this.targets = null !== (Me = null === Ne || void 0 === Ne ? void 0 : Ne.targets) && void 0 !== Me ? Me : new tN(Pe);
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1846` → after: `L1915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1915) · [Before (L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1846)

```diff
-         return this.look.update(UU, jU), this.mode.update(UU, this.look, this.pose, jU), aj(this.pose) ? Jj(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
+         return this.look.update(ee, Pe), this.mode.update(ee, this.look, this.pose, Pe), HP(this.pose) ? hP(this.pose, this.lastGoodPose) : (this.warnedNonFinite || (console.warn("Scripted camera produced a non-finite pose; holding the last good one"), this.warnedNonFinite = !0), … [truncated]
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1855` → after: `L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1924) · [Before (L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1855)

```diff
-         this.Cu = UU, this.settings = {
+         this.xR = ee, this.settings = {
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1891` → after: `L1960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1960) · [Before (L1891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1891)

```diff
-             playerFacing: (FU = UU.playerFacing, fj.includes(FU) ? FU : void 0),
+             playerFacing: (qe = ee.playerFacing, dP.includes(qe) ? qe : void 0),
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1902` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1971) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1902)

```diff
-                 ...UU, ...nU, target: "string" === typeof UU.target ? UU.target : void 0, anchor: (pU = UU.anchor, tj.includes(pU) ? pU : void 0), lookAt: Lj(UU.lookAt), offset: (OU = UU.offset, Array.isArray(OU) ? [Hj(OU[0], -mU, mU, 0), Hj(OU[1], -mU, mU, 0), Hj(OU[2], -mU, mU, … [truncated]
+                 ...ee, ...Me, target: "string" === typeof ee.target ? ee.target : void 0, anchor: (Ye = ee.anchor, VP.includes(Ye) ? Ye : void 0), lookAt: jP(ee.lookAt), offset: (ye = ee.offset, Array.isArray(ye) ? [FP(ye[0], -Ce, Ce, 0), FP(ye[1], -Ce, Ce, 0), FP(ye[2], -Ce, Ce, … [truncated]
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1920` → after: `L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1989) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1920)

```diff
-           shot: "default" === jU.mode ? null : new ze(jU, this.Cu, null)
+           shot: "default" === Pe.mode ? null : new XN(Pe, this.xR, null)
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1931` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2000) · [Before (L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1931)

```diff
-           pU = Jj(this.hasOutput ? this.output : this.Cu.getDefaultPose(), {
+           Ye = hP(this.hasOutput ? this.output : this.xR.getDefaultPose(), {
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1937-L1938` → after: `L2006-L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2006-L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2006-L2007) · [Before (L1937-L1938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1937-L1938)

```diff
-         if (this.shot = "default" === UU.mode ? null : new ze(UU, this.Cu, jU ? null : this.shot), FU) return;
-         const KU = jU || !this.shot && !this.hasOutput ? 0 : null !== (eU = UU.blendInMs) && void 0 !== eU ? eU : 0;
+         if (this.shot = "default" === ee.mode ? null : new XN(ee, this.xR, Pe ? null : this.shot), qe) return;
+         const te = Pe || !this.shot && !this.hasOutput ? 0 : null !== (Ne = ee.blendInMs) && void 0 !== Ne ? Ne : 0;
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1940` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2009) · [Before (L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1940)

```diff
-         const TU = (0, wj.v)(null !== (nU = UU.blendEasing) && void 0 !== nU ? nU : "easeInOut");
+         const le = (0, QP.o)(null !== (Me = ee.blendEasing) && void 0 !== Me ? Me : "easeInOut");
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1963` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/812ec1d247461a8d940e1371f7b40fc7f497b14b...build/bloxd.io/wnn0nb.b9159c50#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wnn0nb.b9159c50/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2032) · [Before (L1963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/812ec1d247461a8d940e1371f7b40fc7f497b14b/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1963)

```diff
-         const eU = Number.isFinite(UU) && UU > 0 ? UU : 0;
+         const Ne = Number.isFinite(ee) && ee > 0 ? ee : 0;
```
