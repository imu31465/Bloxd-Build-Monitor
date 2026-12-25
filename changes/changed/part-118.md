# Changed — Bundle Modifications Report (Part 118 / 134)

- **Updated at**: `2026-12-26T05:07 JST`
- **Part**: `118 / 134` (**415** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 117](part-117.md) · [Part 119 →](part-119.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (165 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282-L2283` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283)

```diff
-         const Si = (0, Fu.b)(li);
-         this.videoConfig = li && (0, Fu.d)(li), (0, ou.m)((0, Fu.h)(Si) ? "video" : "dom_only", ii), this.manifest = new Ki(ii.recordingId, ii.uploadToken, !ui.dryRun, {
+         const xt = (0, Jr.e)(Lt);
+         this.videoConfig = Lt && (0, Jr.j)(Lt), (0, ur.m)((0, Jr.n)(xt) ? "video" : "dom_only", tt), this.manifest = new Tt(tt.recordingId, tt.uploadToken, !rt.dryRun, {
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296)

```diff
-             if ("videoSegments" === ui) null === (ei = this.video.uploads) || void 0 === ei || ei.listed(Ui.sequence, null !== (Ri = Ui.parts) && void 0 !== Ri ? Ri : null);
+             if ("videoSegments" === rt) null === (kt = this.video.uploads) || void 0 === kt || kt.listed(Bt.sequence, null !== (St = Bt.parts) && void 0 !== St ? St : null);
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2305)

```diff
-         }), !ui.dryRun && WU.b.supported && (this.journal = new lu(new WU.b, ii, this.manifest.contents, (0, Vi.c)())), this.debug = function() {
+         }), !rt.dryRun && SB.d.supported && (this.journal = new gr(new SB.d, tt, this.manifest.contents, (0, yt.c)())), this.debug = function() {
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2325` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2325) · [Before (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2325)

```diff
-             this.debug.uploadedBytesByKind[ii.kind] = (null !== (Ui = this.debug.uploadedBytesByKind[ii.kind]) && void 0 !== Ui ? Ui : 0) + ii.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ii.meta, ui, ii.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[tt.kind] = (null !== (Bt = this.debug.uploadedBytesByKind[tt.kind]) && void 0 !== Bt ? Bt : 0) + tt.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(tt.meta, rt, tt.bytes), this.pageExi … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2329)

```diff
-             if (console.warn(`Session replay dropped a ${ii.kind} segment: ${ui}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ii.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (ei = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${tt.kind} segment: ${rt}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === tt.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (kt = this.video.uplo … [truncated]
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2340)

```diff
-             this.stop(`uploads refused: ${ii}`)
+             this.stop(`uploads refused: ${tt}`)
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2384) · [Before (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2384)

```diff
-           const ui = null !== (ii = (0, Mi.e)() ? ai.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ii ? ii : Ai.i.getItem("replayPostHogHost");
+           const rt = null !== (tt = (0, ot.d)() ? zt.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== tt ? tt : lt.i.getItem("replayPostHogHost");
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2390` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2390) · [Before (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2390)

```diff
-         if (this.ownFpsMonitor = null === Pi ? new vU.c({
+         if (this.ownFpsMonitor = null === nt ? new DB.b({
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2397) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2397)

```diff
-           }) : null, Gi.h.subscribe("sessionReplayLowFps", (ii => {
+           }) : null, Yt.g.subscribe("sessionReplayLowFps", (tt => {
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402)

```diff
-           })), Gi.h.subscribe("sessionReplayStayProgress", (ii => {
+           })), Yt.g.subscribe("sessionReplayStayProgress", (tt => {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2404` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2404) · [Before (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2404)

```diff
-           })), Gi.h.subscribe("sessionReplayGameQuit", (ii => {
+           })), Yt.g.subscribe("sessionReplayGameQuit", (tt => {
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2410` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2410) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2410)

```diff
-           })), null !== ui.currentGame && (this.listStay(ui.currentGame), Gi.h.dS("sessionReplayStayOpened", ui.currentGame.gameNameWithVariation)), this.start(ii.expiresAtMs), this.dom = null, null !== Pi) {
+           })), null !== rt.currentGame && (this.listStay(rt.currentGame), Yt.g.Fx("sessionReplayStayOpened", rt.currentGame.gameNameWithVariation)), this.start(tt.expiresAtMs), this.dom = null, null !== nt) {
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2414` → after: `L2414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2414) · [Before (L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2414)

```diff
-           }, this.journal, new gi.b, ui.dryRun ? null : new oi(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
+           }, this.journal, new jt.c, rt.dryRun ? null : new Jt(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2429)

```diff
-         return null !== (ii = null === (ui = this.videoConfig) || void 0 === ui ? void 0 : ui.manifestIntervalMs) && void 0 !== ii ? ii : 3e4
+         return null !== (tt = null === (rt = this.videoConfig) || void 0 === rt ? void 0 : rt.manifestIntervalMs) && void 0 !== tt ? tt : 3e4
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2439) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2439)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ui ? Ui : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === rt ? Bt : {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2447` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2447) · [Before (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2447)

```diff
-         }), this.flushTelemetry(), this.listStay(ii), Gi.h.dS("sessionReplayStayOpened", ii.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(tt), Yt.g.Fx("sessionReplayStayOpened", tt.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472)

```diff
-         }), (0, mi.B)(this.recording));
+         }), (0, gt.y)(this.recording));
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2474) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2474)

```diff
-           (0, eU.c)(ii) && this.manifest.flagCurrentGame("hadError")
+           (0, BB.e)(tt) && this.manifest.flagCurrentGame("hadError")
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         (0, Fu.c)((() => {
+         (0, Jr.h)((() => {
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2480)

```diff
-         }), ui), null !== this.journal && (0, UU.e)(ui)
+         }), rt), null !== this.journal && (0, rB.d)(rt)
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2485` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2485) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2485)

```diff
-           console.warn(`Session replay stopped recording: ${ii}`), this.debug.stoppedReason = ii, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${tt}`), this.debug.stoppedReason = tt, this.lifetime.abort();
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2496` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2496) · [Before (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2496)

```diff
-         } = this.video.canvasWatch, Ri = (0, li.e)();
+         } = this.video.canvasWatch, St = (0, Lt.f)();
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-           canvas: null !== (ii = Ui.backing) && void 0 !== ii ? ii : Ui.canvas,
+           canvas: null !== (tt = Bt.backing) && void 0 !== tt ? tt : Bt.canvas,
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2561` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2561) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2561)

```diff
-   39087: (ii, ui, Ui) => {
+   39145: (tt, rt, Bt) => {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2565-L2567` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2567) · [Before (L2565-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2565-L2567)

```diff
-       l: () => li,
-       n: () => Wi,
-       q: () => mi
+       m: () => gt
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-   39083: (ii, ui, Ui) => {
+   39136: (tt, rt, Bt) => {
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2577)

```diff
-       c: () => Wi,
+       b: () => Nt,
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2581` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2581) · [Before (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2581)

```diff
-       k: () => mi,
+       j: () => gt,
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583-L2584` → after: `L2583-L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583-L2584) · [Before (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583-L2584)

```diff
-       n: () => Ii,
-       p: () => Si
+       p: () => Dt,
+       t: () => xt
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2586` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2586) · [Before (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2586)

```diff
-     var ei = Ui(39087);
+     var kt = Bt(39145);
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2591) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2591)

```diff
-       Gi = ei.e,
+       Yt = kt.c,
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2599)

```diff
-   9896: (ii, ui, Ui) => {
+   9892: (tt, rt, Bt) => {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2601-L2602` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602) · [Before (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602)

```diff
-       e: () => ri,
-       g: () => ki
+       d: () => Pt,
+       e: () => ct
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2604` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2604) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2604)

```diff
-     var ei = Ui(9900);
+     var kt = Bt(9898);
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2650) · [Before (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2650)

```diff
-         Ui.setUint8(ei, Ii), Ui.setUint32(ei + 1, this.timeUnits(ii), !0), Ui.setUint16(ei + 5, gi(ui.backingWidth), !0), Ui.setUint16(ei + 7, gi(ui.backingHeight), !0), Ui.setUint16(ei + 9, gi(ui.cssWidth), !0), Ui.setUint16(ei + 11, gi(ui.cssHeight), !0), Ui.setUint16(ei + 13,  … [truncated]
+         Bt.setUint8(kt, Dt), Bt.setUint32(kt + 1, this.timeUnits(tt), !0), Bt.setUint16(kt + 5, jt(rt.backingWidth), !0), Bt.setUint16(kt + 7, jt(rt.backingHeight), !0), Bt.setUint16(kt + 9, jt(rt.cssWidth), !0), Bt.setUint16(kt + 11, jt(rt.cssHeight), !0), Bt.setUint16(kt + 13,  … [truncated]
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665)

```diff
-         this.view.setUint8(Wi, Pi), this.view.setUint32(Wi + 1, this.timeUnits(ii), !0), this.view.setUint8(Wi + 5, ui), this.view.setUint8(Wi + 6, (Ui ? Yi : 0) | (ei ? di : 0) | (Ri ? si : 0)), this.length += zi
+         this.view.setUint8(Nt, nt), this.view.setUint32(Nt + 1, this.timeUnits(tt), !0), this.view.setUint8(Nt + 5, rt), this.view.setUint8(Nt + 6, (Bt ? Kt : 0) | (kt ? Zt : 0) | (St ? Xt : 0)), this.length += ft
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2687` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2687)

```diff
-       if (Ui < mi || Ui > Wi || ui.getUint32(0, !0) !== Ri) throw new Error(`Not a version ${mi}-${Wi} replay telemetry chunk`);
+       if (Bt < gt || Bt > Nt || rt.getUint32(0, !0) !== St) throw new Error(`Not a version ${gt}-${Nt} replay telemetry chunk`);
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2717) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2717)

```diff
-             renderer: null !== (ni = Ti[ui.getUint8(ji + 15)]) && void 0 !== ni ? ni : "unknown",
+             renderer: null !== (mt = ht[rt.getUint8(bt + 15)]) && void 0 !== mt ? mt : "unknown",
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726)

```diff
-             event: null !== (Vi = qi[ui.getUint8(ji + 5)]) && void 0 !== Vi ? Vi : "none"
+             event: null !== (yt = Ot[rt.getUint8(bt + 5)]) && void 0 !== yt ? yt : "none"
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2733` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2733) · [Before (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2733)

```diff
-           if (ii !== Pi || !ri.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ii} at byte ${ji}`);
+           if (tt !== nt || !Pt.inputRecorded) throw new Error(`Unknown replay telemetry record type ${tt} at byte ${bt}`);
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2739` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739) · [Before (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739)

```diff
-               code: null !== (Hi = ei.b[ui.getUint8(ji + 5)]) && void 0 !== Hi ? Hi : ei.b[0],
+               code: null !== (Ft = kt.d[rt.getUint8(bt + 5)]) && void 0 !== Ft ? Ft : kt.d[0],
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750)

```diff
-   42734: (ii, ui, Ui) => {
+   42814: (tt, rt, Bt) => {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2766-L2767` → after: `L2766-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767) · [Before (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767)

```diff
-     var li = Ui(42741).c,
-       Gi = Ui(42747).c,
+     var Lt = Bt(42817).d,
+       Yt = Bt(42825).b,
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2785` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2785) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2785)

```diff
-   42747: (ii, ui) => {
+   42825: (tt, rt) => {
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2871) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2871)

```diff
-     }, ui.c = vi
+     }, rt.b = dt
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2873)

```diff
-   42741: (ii, ui) => {
+   42817: (tt, rt) => {
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2921) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2921)

```diff
-     }, ui.c = Wi
+     }, rt.d = Nt
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41539: ii => {
+   41596: tt => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42844: (ii, ui, Ui) => {
+   42947: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var ei = Ui(42767),
-       Ri = Ui(45),
-       Wi = Ui(42753),
-       mi = Ui(42730),
-       li = Ui(42762),
-       Gi = Ui(1495);
+     var kt = Bt(42852),
+       St = Bt(31),
+       Nt = Bt(42831),
+       gt = Bt(42812),
+       Lt = Bt(42843),
+       Yt = Bt(1487);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         Ri = (0, Gi.o)(Ii),
-         Wi = void 0 === Ui ? Ri : (0, Gi.k)([Ui, Ri]);
+         St = (0, Yt.t)(Dt),
+         Nt = void 0 === Bt ? St : (0, Yt.l)([Bt, St]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
+         if (!rt.ok) throw new Error(`HTTP ${rt.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${ui}; uploading it from the journal.`, li), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${rt}; uploading it from the journal.`, Lt), null
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var Si = Ui(42775),
-       Pi = Ui(42817),
-       Di = Ui(7554),
-       Zi = Ui(42841);
-     var Xi = Ui(42781);
+     var xt = Bt(42868),
+       nt = Bt(42914),
+       Ut = Bt(7440),
+       Mt = Bt(42943);
+     var it = Bt(42873);
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${ei} segment ${Ri}; skipping it.`, li), "refused"
+         return console.warn(`Session replay couldn't mux late ${kt} segment ${St}; skipping it.`, Lt), "refused"
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in li ? (console.warn(`Session replay late ${ei} segment ${Ri} refused: ${li.reason}`), li.retryable ? "retryLater" : "refused") : (await Ui.put(li.uploadUrl, mi, Wi, li.ifNoneMatch), "uploaded")
+         return "rejected" in Lt ? (console.warn(`Session replay late ${kt} segment ${St} refused: ${Lt.reason}`), Lt.retryable ? "retryLater" : "refused") : (await Bt.put(Lt.uploadUrl, gt, Nt, Lt.ifNoneMatch), "uploaded")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${ei} segment ${Ri} upload failed; trying again later.`, li), "retryLater"
+         return console.warn(`Session replay late ${kt} segment ${St} upload failed; trying again later.`, Lt), "retryLater"
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         Wi = (null !== (ei = Ui.domSegments) && void 0 !== ei ? ei : []).filter((ii => ii.endMs <= Ri));
+         Nt = (null !== (kt = Bt.domSegments) && void 0 !== kt ? kt : []).filter((tt => tt.endMs <= St));
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const mi of (0, Xi.f)({
+       for (const gt of (0, it.e)({
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var Yi = Ui(42851),
-       di = Ui(42863),
-       si = Ui(42918),
-       Oi = Ui(42948),
-       ti = Ui(42925);
+     var Kt = Bt(42949),
+       Zt = Bt(42970),
+       Xt = Bt(43020),
+       Qt = Bt(43041),
+       wt = Bt(43032);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106-L107` → after: `L106-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106-L107)

```diff
-         this.output = new Yi.c({
-           format: new di.i({
+         this.output = new Kt.d({
+           format: new Zt.k({
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new si.f
-         }), this.source = new Oi.g(ii), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new Xt.h
+         }), this.source = new Qt.i(tt), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const Ri = new ti.b(ii, ui, (Ui - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const St = new wt.c(tt, rt, (Bt - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (ii = this.addingTimestampUs) && void 0 !== ii ? ii : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (tt = this.addingTimestampUs) && void 0 !== tt ? tt : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     Ui(42757);
+     Bt(42835);
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== Ri && (null === Ui || Ri.partsLanded > Ui.partsLanded) ? Ri : Ui
+       return void 0 !== St && (null === Bt || St.partsLanded > Bt.partsLanded) ? St : Bt
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${Ii} in time; uploading it from the journal.`, li), ui = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${Dt} in time; uploading it from the journal.`, Lt), rt = null
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${ui.recordingId}; trying again later.`, Oi), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${rt.recordingId}; trying again later.`, Qt), {
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === Ui ? ii : Math.max(ii, Ui + 1)
+             return null === Bt ? tt : Math.max(tt, Bt + 1)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 Zi = null !== (Wi = null !== (mi = null === Pi || void 0 === Pi ? void 0 : Pi.completeUntilUs) && void 0 !== mi ? mi : null === Si || void 0 === Si ? void 0 : Si.completeUntilUs) && void 0 !== Wi ? Wi : null,
+                 Mt = null !== (Nt = null !== (gt = null === nt || void 0 === nt ? void 0 : nt.completeUntilUs) && void 0 !== gt ? gt : null === xt || void 0 === xt ? void 0 : xt.completeUntilUs) && void 0 !== Nt ? Nt : null,
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === Zi ? vi : vi.filter((ii => ii.timestampUs >= Zi))),
+                 }(null === Mt ? dt : dt.filter((tt => tt.timestampUs >= Mt))),
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (Ui = ui.nextDomSequence) && void 0 !== Ui ? Ui : 0);
+           }), null !== (Bt = rt.nextDomSequence) && void 0 !== Bt ? Bt : 0);
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${ui.recordingId} from its journal.`, Oi)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${rt.recordingId} from its journal.`, Qt)
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 ei = null !== (Si = null === Ui || void 0 === Ui ? void 0 : Ui.sequence) && void 0 !== Si ? Si : Ii.nextSequence;
+                 kt = null !== (xt = null === Bt || void 0 === Bt ? void 0 : Bt.sequence) && void 0 !== xt ? xt : Dt.nextSequence;
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${ui.recordingId} from its journal.`, Oi)
+               console.warn(`Session replay couldn't drop what it sent of ${rt.recordingId} from its journal.`, Qt)
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           Gi = (0, Zi.f)(ui.uploadToken, li, Wi, ii.nowMs());
+           Yt = (0, Mt.h)(rt.uploadToken, Lt, Nt, tt.nowMs());
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var fi = Ui(42785),
-       Ni = Ui(42796);
+     var st = Bt(42876),
+       Ct = Bt(42893);
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L557` → after: `L554-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L557) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L557)

```diff
-       if (!Pi.b.supported || void 0 === ii) return;
-       const ui = new Pi.b,
-         Ui = new fi.e,
-         Gi = new Wi.b,
+       if (!nt.d.supported || void 0 === tt) return;
+       const rt = new nt.d,
+         Bt = new st.c,
+         Yt = new Nt.c,
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${ei.recordingId}; forgetting it.`, Ui), Ri = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${kt.recordingId}; forgetting it.`, Bt), St = {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${ei.recordingId}'s journal.`, Ui)
+               console.warn(`Session replay couldn't forget ${kt.recordingId}'s journal.`, Bt)
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new Ni.d((null !== (ui = ii.endpoints) && void 0 !== ui ? ui : (0, li.c)()).segmentUploadUrl, {
+             return new Ct.f((null !== (rt = tt.endpoints) && void 0 !== rt ? rt : (0, Lt.c)()).segmentUploadUrl, {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, Si.e)((null !== (Ui = ii.endpoints) && void 0 !== Ui ? Ui : (0, li.c)()).manifestUrl, ui)
+             return (0, xt.c)((null !== (Bt = tt.endpoints) && void 0 !== Bt ? Bt : (0, Lt.c)()).manifestUrl, rt)
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await ii.request((0, Di.t)(ui), {
+             await tt.request((0, Ut.w)(rt), {
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: ii => Gi.pack(ii).catch((() => (0, mi.e)(ii))),
+           packDom: tt => Yt.pack(tt).catch((() => (0, gt.b)(tt))),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (ui = ii.lateUploadUntilMs) && void 0 !== ui ? ui : ii.expiresAtMs + ei.d
+             return null !== (rt = tt.lateUploadUntilMs) && void 0 !== rt ? rt : tt.expiresAtMs + kt.f
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const ei of Ii) "live" !== ei.outcome && console.info(`Session replay: ${ei.outcome} what an earlier page load left of ${ei.recordingId} (${ei.videoSegments} video, ${ei.telemetrySegments} telemetry, ${ei.domSegments} page recording, ${ei.timelineEvents} timeline event … [truncated]
-       0 === (await ui.listRecordings()).length && Ri.i.removeItem(Di.m)
+       for (const kt of Dt) "live" !== kt.outcome && console.info(`Session replay: ${kt.outcome} what an earlier page load left of ${kt.recordingId} (${kt.videoSegments} video, ${kt.telemetrySegments} telemetry, ${kt.domSegments} page recording, ${kt.timelineEvents} timeline event … [truncated]
+       0 === (await rt.listRecordings()).length && St.i.removeItem(Ut.n)
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   42841: (ii, ui, Ui) => {
+   42943: (tt, rt, Bt) => {
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L637-L638` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L637-L638) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L637-L638)

```diff
-       e: () => li,
-       f: () => mi
+       d: () => Lt,
+       h: () => gt
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var ei = Ui(42773),
-       Ri = Ui(1495);
+     var kt = Bt(42864),
+       St = Bt(1487);
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const Wi = (0, ei.j)(JSON.stringify({
+       const Nt = (0, kt.i)(JSON.stringify({
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const ui = (0, ei.j)(JSON.stringify(Ii)) + 1;
+         const rt = (0, kt.i)(JSON.stringify(Dt)) + 1;
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L680)

```diff
-       const ei = (0, Ri.o)(Wi);
+       const kt = (0, St.t)(Nt);
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === Ui ? ei : (0, Ri.k)([ei, Ui])
+             signal: void 0 === Bt ? kt : (0, St.l)([kt, Bt])
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === mi || "dropped" === mi ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gi&&void 0!==Gi?Gi:Wi.status}`), mi) : "sent" === mi ? "uploaded" : "retryLater"
+         return "refused" === gt || "dropped" === gt ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Yt&&void 0!==Yt?Yt:Nt.status}`), gt) : "sent" === gt ? "uploaded" : "retryLater"
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   42920: () => {}
+   43023: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/spawnDebug.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a)

#### 1. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   55538: (ii, ui, Ui) => {
+   55404: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var ei = Ui(1653);
+     var kt = Bt(1652);
```

#### 3. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${ii[0].toFixed(1)}, ${ii[1].toFixed(1)}, ${ii[2].toFixed(1)}`
+       return `${tt[0].toFixed(1)}, ${tt[1].toFixed(1)}, ${tt[2].toFixed(1)}`
```

#### 4. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, ei.m)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, kt.l)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, ei.m)("spawn", `spawn at ${Wi(ui)}, ${Math.round(ii-this.joinedMs)} ms after join: chunk ${mi(Ui)}, chunk under ${mi(Ri)}`), Ui && Ri && this.stop()
-           } else ii - this.joinedMs >= Ri && ((0, ei.m)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, kt.l)("spawn", `spawn at ${Nt(rt)}, ${Math.round(tt-this.joinedMs)} ms after join: chunk ${gt(Bt)}, chunk under ${gt(St)}`), Bt && St && this.stop()
+           } else tt - this.joinedMs >= St && ((0, kt.l)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (li && Gi)(0, ei.m)("spawn", `chunk and chunk under stored ${Math.round(ii-this.spawnMs)} ms after spawn, at ${Wi(ui)}`), this.stop();
+         if (Lt && Yt)(0, kt.l)("spawn", `chunk and chunk under stored ${Math.round(tt-this.spawnMs)} ms after spawn, at ${Nt(rt)}`), this.stop();
```

#### 7. `bundles/bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4aR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-e32b46ed539588e3475395eaa6640eed7785daa3eec517f93157e3815930be4a) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const ii = Ui ? `at ${Wi(ui)}: chunk ${mi(li)}, chunk under ${mi(Gi)}` : "position unknown";
-           (0, ei.m)("spawn", `chunks still not both stored 60 s after spawn, ${ii}`), this.stop()
+           const tt = Bt ? `at ${Nt(rt)}: chunk ${gt(Lt)}, chunk under ${gt(Yt)}` : "position unknown";
+           (0, kt.l)("spawn", `chunks still not both stored 60 s after spawn, ${tt}`), this.stop()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/stallDebug.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/stallDebug.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a)

#### 1. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   7845: (ii, ui, Ui) => {
+   7794: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L6-L7)

```diff
-       B: () => Qi,
-       F: () => mi,
+       C: () => Ut,
+       E: () => Wt,
+       G: () => gt,
```

#### 3. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L12` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L15) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L12)

```diff
-       S: () => Yi,
+       T: () => ft,
```

#### 4. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L14-L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L17) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L14-L17)

```diff
-       X: () => zi,
-       _: () => di,
-       b: () => Gi,
-       e: () => Ii,
+       d: () => Yt,
```

#### 5. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L19-L20` → after: `L19-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L19-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L19-L21) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L19-L20)

```diff
-       l: () => ei,
-       m: () => Xi,
+       i: () => dt,
+       j: () => kt,
+       k: () => it,
```

#### 6. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L25)

```diff
-       z: () => Di
+       y: () => St
```

#### 7. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return ii.replace(`\nvec3 ${Ri} = vec3(0);\n`, `\nout vec3 ${Ri};\n`)
+       return tt.replace(`\nvec3 ${St} = vec3(0);\n`, `\nout vec3 ${St};\n`)
```

#### 8. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === ii.name ? `#${ii.id}` : `#${ii.id} ${ii.name}`
+       return null === tt.name ? `#${tt.id}` : `#${tt.id} ${tt.name}`
```

#### 9. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   7853: (ii, ui, Ui) => {
+   7803: (tt, rt, Bt) => {
```

#### 10. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L148` → after: `L148-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L148-L149) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L148)

```diff
-       d: () => Ri,
+       b: () => St,
+       c: () => Nt,
```

#### 11. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L150-L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L151) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L150-L151)

```diff
-       f: () => mi,
-       i: () => li
+       f: () => Lt
```

#### 12. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var ei = Ui(7858);
+     var kt = Bt(7806);
```

#### 13. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         ii[ui] = Wi, (0, ei.i)(Wi, Ri)
+         tt[rt] = Nt, (0, kt.k)(Nt, St)
```

#### 14. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   55529: (ii, ui, Ui) => {
+   55401: (tt, rt, Bt) => {
```

#### 15. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var ei = Ui(8128),
-       Ri = Ui(1653),
-       Wi = Ui(7254),
-       mi = Ui(7845),
-       li = Ui(7853);
+     var kt = Bt(8095),
+       St = Bt(1652),
+       Nt = Bt(7088),
+       gt = Bt(7794),
+       Lt = Bt(7803);
```

#### 16. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case Di:
-         case Zi:
-         case Xi:
+         case Ut:
+         case Mt:
+         case it:
```

#### 17. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case Qi:
-         case zi:
-         case Yi:
-         case di:
+         case Wt:
+         case ft:
+         case Kt:
+         case Zt:
```

#### 18. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case si:
+         case Xt:
```

#### 19. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case Oi:
-           case ti:
-           case Ti:
+           case Qt:
+           case wt:
+           case ht:
```

#### 20. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case qi:
-           case gi:
+           case Ot:
+           case jt:
```

#### 21. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case ri:
-           case ki:
+           case Pt:
+           case ct:
```

#### 22. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (ui = ji.get(ii)) && void 0 !== ui ? ui : 4
+       return null !== (rt = bt.get(tt)) && void 0 !== rt ? rt : 4
```

#### 23. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         Wi = Ui > 0 ? Ui : Ri - ui;
+         Nt = Bt > 0 ? Bt : St - rt;
```

#### 24. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof ii ? ii : 0
+       return "number" === typeof tt ? tt : 0
```

#### 25. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const Ii = null !== (ui = null === (Ui = ii.constructor) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : "image",
+           const Dt = null !== (rt = null === (Bt = tt.constructor) || void 0 === Bt ? void 0 : Bt.name) && void 0 !== rt ? rt : "image",
```

#### 26. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             Si = null !== (ei = null !== (Ri = null !== (Wi = vi.naturalWidth) && void 0 !== Wi ? Wi : vi.videoWidth) && void 0 !== Ri ? Ri : vi.displayWidth) && void 0 !== ei ? ei : vi.width,
-             Pi = null !== (mi = null !== (li = null !== (Gi = vi.naturalHeight) && void 0 !== Gi ? Gi : vi.videoHeight) && void 0 !== li ? li : vi.displayHeight) && void 0 !== mi ? mi : vi.height;
+             xt = null !== (kt = null !== (St = null !== (Nt = dt.naturalWidth) && void 0 !== Nt ? Nt : dt.videoWidth) && void 0 !== St ? St : dt.displayWidth) && void 0 !== kt ? kt : dt.width,
+             nt = null !== (gt = null !== (Lt = null !== (Yt = dt.naturalHeight) && void 0 !== Yt ? Yt : dt.videoHeight) && void 0 !== Lt ? Lt : dt.displayHeight) && void 0 !== gt ? gt : dt.height;
```

#### 27. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         Ii = "number" === typeof ei ? ei : null !== (Wi = null === Gi || void 0 === Gi ? void 0 : Gi.width) && void 0 !== Wi ? Wi : 0,
-         vi = "number" === typeof Ri ? Ri : null !== (mi = null === Gi || void 0 === Gi ? void 0 : Gi.height) && void 0 !== mi ? mi : 0;
+         Dt = "number" === typeof kt ? kt : null !== (Nt = null === Yt || void 0 === Yt ? void 0 : Yt.width) && void 0 !== Nt ? Nt : 0,
+         dt = "number" === typeof St ? St : null !== (gt = null === Yt || void 0 === Yt ? void 0 : Yt.height) && void 0 !== gt ? gt : 0;
```

#### 28. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (li = null === Gi || void 0 === Gi ? void 0 : Gi.kind) && void 0 !== li ? li : "image"
+         kind: null !== (Lt = null === Yt || void 0 === Yt ? void 0 : Yt.kind) && void 0 !== Lt ? Lt : "image"
```

#### 29. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof ii ? ii : Ei(ii),
+         bytes: "number" === typeof tt ? tt : pt(tt),
```

#### 30. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           iu(ii, ui, ((ii, ui, ei) => (this.counted(ii) && Ui(ii, ui), (0, li.f)(ei, ii, ui))))
+           Et(tt, rt, ((tt, rt, kt) => (this.counted(tt) && Bt(tt, rt), (0, Lt.e)(kt, tt, rt))))
```

#### 31. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         iu(ii, "fenceSync", ((ii, ui, Ui) => (this.main = ii, (0, li.f)(Ui, ii, ui))));
+         Et(tt, "fenceSync", ((tt, rt, Bt) => (this.main = tt, (0, Lt.e)(Bt, tt, rt))));
```

#### 32. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const Ri = (0, li.f)(Ui, ii, ui),
+           const St = (0, Lt.e)(Bt, tt, rt),
```

#### 33. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = Ui - mi.l.TEXTURE0
+           this.unit = Bt - gt.j.TEXTURE0
```

#### 34. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           ui[0] === mi.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = ei : this.elements.set(this.vao, ei) : this.buffers.set(ui[0], ei)
+           rt[0] === gt.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = kt : this.elements.set(this.vao, kt) : this.buffers.set(rt[0], kt)
```

#### 35. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== Ui && void 0 !== Ui ? Ui : null
+           this.frame.binds++, this.vao = null !== Bt && void 0 !== Bt ? Bt : null
```

#### 36. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== Ui && void 0 !== Ui ? Ui : null
+           this.frame.binds++, this.program = null !== Bt && void 0 !== Bt ? Bt : null
```

#### 37. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, Ui !== mi.l.FRAMEBUFFER && Ui !== mi.l.DRAW_FRAMEBUFFER) return;
-           const Ri = null !== ei && void 0 !== ei ? ei : null;
+           if (this.frame.binds++, Bt !== gt.j.FRAMEBUFFER && Bt !== gt.j.DRAW_FRAMEBUFFER) return;
+           const St = null !== kt && void 0 !== kt ? kt : null;
```

#### 38. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const ei = (0, li.f)(Ui, ii, ui);
+           const kt = (0, Lt.e)(Bt, tt, rt);
```

#### 39. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== Ri && void 0 !== Ri && Ri.link && null === Ri.link[Li] && (Ri.link[Li] = ei), this.pipes.push([ei, null !== (ii = null === Ri || void 0 === Ri ? void 0 : Ri.name) && void 0 !== ii ? ii : "?", null !== (ui = null === Ri || void 0 === Ri ? void 0 : Ri.id) && void 0 … [truncated]
+         null !== St && void 0 !== St && St.link && null === St.link[Gt] && (St.link[Gt] = kt), this.pipes.push([kt, null !== (tt = null === St || void 0 === St ? void 0 : St.name) && void 0 !== tt ? tt : "?", null !== (rt = null === St || void 0 === St ? void 0 : St.id) && void 0 … [truncated]
```

#### 40. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, li.f)(Wi, ui, Ri)
+               return (0, Lt.e)(Nt, rt, St)
```

#### 41. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(ii)) return (0, li.f)(Ri, ii, ei);
+             if (!this.counted(tt)) return (0, Lt.e)(St, tt, kt);
```

#### 42. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               mi = (0, li.f)(Ri, ii, ei);
+               gt = (0, Lt.e)(St, tt, kt);
```

#### 43. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([xi(ei), Wi, Ui.kind ? `${ii}:${Ui.kind}` : ii, Ui.w, Ui.h, Ui.bytes, xi(Ri)])
+             this.ups.push([qt(kt), Nt, Bt.kind ? `${tt}:${Bt.kind}` : tt, Bt.w, Bt.h, Bt.bytes, qt(St)])
```

#### 44. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (ii.startsWith("buffer")) Ui = ui !== mi.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ui) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (tt.startsWith("buffer")) Bt = rt !== gt.j.ELEMENT_ARRAY_BUFFER ? this.buffers.get(rt) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 45. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const ii = ui > mi.l.TEXTURE_CUBE_MAP && ui <= mi.l.TEXTURE_CUBE_MAP + 7 ? mi.l.TEXTURE_CUBE_MAP : ui;
+           const tt = rt > gt.j.TEXTURE_CUBE_MAP && rt <= gt.j.TEXTURE_CUBE_MAP + 7 ? gt.j.TEXTURE_CUBE_MAP : rt;
```

#### 46. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const Wi = null !== (Ui = this.attached.get(ei)) && void 0 !== Ui ? Ui : [];
+           const Nt = null !== (Bt = this.attached.get(kt)) && void 0 !== Bt ? Bt : [];
```

#### 47. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const Ri = null !== (Ui = this.programs.get(ei)) && void 0 !== Ui ? Ui : {
+           const St = null !== (Bt = this.programs.get(kt)) && void 0 !== Bt ? Bt : {
```

#### 48. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const Ri = ui[1] === mi.l.LINK_STATUS && this.counted(ii) ? this.programs.get(ui[0]) : void 0;
-           if (null !== (null === Ri || void 0 === Ri || null === (ei = Ri.link) || void 0 === ei ? void 0 : ei[Ji])) return (0, li.f)(Ui, ii, ui);
+           const St = rt[1] === gt.j.LINK_STATUS && this.counted(tt) ? this.programs.get(rt[0]) : void 0;
+           if (null !== (null === St || void 0 === St || null === (kt = St.link) || void 0 === kt ? void 0 : kt[Ht])) return (0, Lt.e)(Bt, tt, rt);
```

#### 49. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             Gi = (0, li.f)(Ui, ii, ui),
+             Yt = (0, Lt.e)(Bt, tt, rt),
```

#### 50. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const Ri of null !== (ui = this.attached.get(ii)) && void 0 !== ui ? ui : []) {
+         for (const St of null !== (rt = this.attached.get(tt)) && void 0 !== rt ? rt : []) {
```

#### 51. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const ii = null === (Ui = mi.B.exec(null !== (ei = this.sources.get(Ri)) && void 0 !== ei ? ei : "")) || void 0 === Ui ? void 0 : Ui[1];
+           const tt = null === (Bt = gt.E.exec(null !== (kt = this.sources.get(St)) && void 0 !== kt ? kt : "")) || void 0 === Bt ? void 0 : Bt[1];
```

#### 52. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, li.i)(ii, ui, (ii => function() {
+       (0, Lt.f)(tt, rt, (tt => function() {
```

#### 53. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = ii, this.EY = ui, this.rows = new oi(Ru, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.xS = () => {
+         this.clock = tt, this.lK = rt, this.rows = new Jt(kr, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.kn = () => {
```

#### 54. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = ii, this.EY(ii, ui), ii >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = tt, this.lK(tt, rt), tt >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 55. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.xS, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.kn, 4)
```

#### 56. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(ei) && Ui ? ei : null
+         this.run = this.rows.push(kt) && Bt ? kt : null
```

#### 57. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var mu = Ui(1686);
+     var Nr = Bt(1679);
```

#### 58. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const ui = String(null !== ii && void 0 !== ii ? ii : ""),
+       const rt = String(null !== tt && void 0 !== tt ? tt : ""),
```

#### 59. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (Ui < 0 ? ui : ui.slice(0, Ui)).slice(0, 300)
+       return (Bt < 0 ? rt : rt.slice(0, Bt)).slice(0, 300)
```

#### 60. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const ui = String(null !== ii && void 0 !== ii ? ii : "");
+       const rt = String(null !== tt && void 0 !== tt ? tt : "");
```

#### 61. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return ii.supported = null !== (0, mu.d)("long-animation-frame", (ui => {
+       return tt.supported = null !== (0, Nr.b)("long-animation-frame", (rt => {
```

#### 62. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (ui = ii.name) && void 0 !== ui ? ui : "").slice(0, 80), Pu(ii.invoker), String(null !== (Ui = ii.invokerType) && void 0 !== Ui ? Ui : ""), Su(ii.sourceURL), String(null !== (ei = ii.sourceFunctionName) && void 0 !== ei ? ei : "").slice(0, 120) … [truncated]
+             return [String(null !== (rt = tt.name) && void 0 !== rt ? rt : "").slice(0, 80), xr(tt.invoker), String(null !== (Bt = tt.invokerType) && void 0 !== Bt ? Bt : ""), dr(tt.sourceURL), String(null !== (kt = tt.sourceFunctionName) && void 0 !== kt ? kt : "").slice(0, 120) … [truncated]
```

#### 63. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = ii, this.clock = Ui, this.options = Ri, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.xS =  … [truncated]
+         this.gl = tt, this.clock = Bt, this.options = St, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.kn =  … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new Uu(ui), this.heartbeat = new Wu(Ui, this.xS), ii.onTargetSwitch = this.targetSwitch, ii.onBigUpload = this.bigUpload;
+         }, this.fences = new rr(rt), this.heartbeat = new Sr(Bt, this.kn), tt.onTargetSwitch = this.targetSwitch, tt.onBigUpload = this.bigUpload;
```

#### 65. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const mi = ii.headerWord(ei._.FrameIndex);
+         const gt = tt.headerWord(kt.Z.FrameIndex);
```

#### 66. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const li = ii.headerWord(ei._.Pacing) & ei.tb.AheadMask,
+         const Lt = tt.headerWord(kt.Z.Pacing) & kt.xb.AheadMask,
```

#### 67. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, Wi.g)().stallLabels = "1";
+       (0, Nt.f)().stallLabels = "1";
```

#### 68. `bundles/bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20aR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-57e7eb5a6fd45a3858640761ba0b7b7c9b730f17e7266a2baba9ef7b5d60a20a) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, Ri.p)("stallSegs")
+           segFences: "0" !== (0, St.m)("stallSegs")
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   55590: (ii, ui, Ui) => {
+   55468: (tt, rt, Bt) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   55567: (ii, ui, Ui) => {
+   55444: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var ei = Ui(1478),
-       Ri = Ui(45),
-       Wi = Ui(55557);
+     var kt = Bt(1465),
+       St = Bt(31),
+       Nt = Bt(55433);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const Ui = new Wi.e({
-         store: Ri.g,
+       const Bt = new Nt.d({
+         store: St.e,
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const ui = await fetch(`${ei.clientSideServerUrls.texturePackUrl}/${ii}.json`, {
+           const rt = await fetch(`${kt.clientSideServerUrls.texturePackUrl}/${tt}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!ui.ok) throw new Error(`fetching texture pack ${ii} answered HTTP ${ui.status}`);
+           if (!rt.ok) throw new Error(`fetching texture pack ${tt} answered HTTP ${rt.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, Wi.i)(Ui), Ui
+       return (0, Nt.f)(Bt), Bt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   39534: (ii, ui, Ui) => {
+   39584: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => Ri.d,
-       takeOneShotTexturePack: () => ei.g
+       announceStoredTexturePack: () => St.b,
+       takeOneShotTexturePack: () => kt.j
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var ei = Ui(39539),
-       Ri = Ui(39546)
+     var kt = Bt(39592),
+       St = Bt(39597)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   39546: (ii, ui, Ui) => {
+   39597: (tt, rt, Bt) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       d: () => Ri,
-       g: () => Wi
+       b: () => St,
+       d: () => Nt
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var ei = Ui(6574);
+     var kt = Bt(6415);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const ui = new BroadcastChannel(ei.h);
+         const rt = new BroadcastChannel(kt.n);
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof ui ? ui : null
+       return "string" === typeof rt ? rt : null
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   39539: (ii, ui, Ui) => {
+   39592: (tt, rt, Bt) => {
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L40` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L40)

```diff
-       e: () => mi,
+       d: () => gt,
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L42)

```diff
-       g: () => Wi
+       j: () => Nt
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var ei = Ui(6574);
+     var kt = Bt(6415);
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const Wi = mi(await ii.getItem(ei.c, ui));
+       const Nt = gt(await tt.getItem(kt.h, rt));
```

#### 14. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const li = await ii.getItem(ei.f, ui);
+       const Lt = await tt.getItem(kt.l, rt);
```

#### 15. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([ii.removeItem(ei.c), ii.removeItem(ei.f)])
+         await Promise.all([tt.removeItem(kt.h), tt.removeItem(kt.l)])
```

#### 16. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof li ? li : null
+         source: "string" === typeof Lt ? Lt : null
```

#### 17. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, ei.l)() ? Promise.resolve(null) : Ri(ii, !1, (ii => {
+       return (0, kt.s)() ? Promise.resolve(null) : St(tt, !1, (tt => {
```

#### 18. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), ei.l)
+       }), kt.s)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/touchAudit.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/touchAudit.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87)

#### 1. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   7887: (ii, ui, Ui) => {
+   7841: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var ei = Ui(22),
-       Ri = Ui(1598),
-       Wi = Ui(7894);
+     var kt = Bt(13),
+       St = Bt(1582),
+       Nt = Bt(7846);
```

#### 3. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return Ui > 0 && ei > 0 ? Ui * ei : 0
+       return Bt > 0 && kt > 0 ? Bt * kt : 0
```

#### 4. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var vi = Ui(2795);
+     var dt = Bt(2771);
```

#### 5. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       Xi = `#${Zi}, .HudPreviewInGameUi`;
+       it = `#${Mt}, .HudPreviewInGameUi`;
```

#### 6. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const ei = [...ii.classList].slice(0, 2).map((ii => `.${ii}`)).join(""),
-         Ri = (null !== (ui = null !== (Ui = ii.getAttribute("aria-label")) && void 0 !== Ui ? Ui : ii.textContent) && void 0 !== ui ? ui : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${ii.tagName.toLowerCase()}${ei}${Ri?` "${Ri}"`:""}`
+       const kt = [...tt.classList].slice(0, 2).map((tt => `.${tt}`)).join(""),
+         St = (null !== (rt = null !== (Bt = tt.getAttribute("aria-label")) && void 0 !== Bt ? Bt : tt.textContent) && void 0 !== rt ? rt : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${tt.tagName.toLowerCase()}${kt}${St?` "${St}"`:""}`
```

#### 7. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var ti = Ui(1653);
+     var wt = Bt(1652);
```

#### 8. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, ti.l)("touch", (() => Ui.textContent));
+       (0, wt.i)("touch", (() => Bt.textContent));
```

#### 9. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const ii = !(0, Ri.E)(),
+         const tt = !(0, St.D)(),
```

#### 10. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   li.push(`${Qi(Si)} under ${Qi(vi)}`);
+                   Lt.push(`${Wt(xt)} under ${Wt(dt)}`);
```

#### 11. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 Zi = Qi(null !== ei && void 0 !== ei ? ei : vi)
+                 Mt = Wt(null !== kt && void 0 !== kt ? kt : dt)
```

#### 12. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L220)

```diff
-           ki = "inGame" === ei.c.get("gameState") && !ii && qi > gi,
+           ct = "inGame" === kt.e.get("gameState") && !tt && Ot > jt,
```

#### 13. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((mi.x < -1 || mi.y < -1 || mi.x + mi.w > Ui + 1 || mi.y + mi.h > ei + 1) && Si("off-screen", "error", mi, `${mi.w}\xd7${mi.h} at ${mi.x},${mi.y} runs off the ${Ui}\xd7${ei} screen`), null !== mi.coveredBy && Si("covered", "error", mi, `a tap on its centre lands  … [truncated]
+               if ((gt.x < -1 || gt.y < -1 || gt.x + gt.w > Bt + 1 || gt.y + gt.h > kt + 1) && xt("off-screen", "error", gt, `${gt.w}\xd7${gt.h} at ${gt.x},${gt.y} runs off the ${Bt}\xd7${kt} screen`), null !== gt.coveredBy && xt("covered", "error", gt, `a tap on its centre lands  … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 Ri > Wi.b.reachPx && Si("out-of-reach", "warn", mi, `centre ${Math.round(Ri)} px from the nearer thumb, beyond ${Wi.b.reachPx} px`)
+                 St > Nt.c.reachPx && xt("out-of-reach", "warn", gt, `centre ${Math.round(St)} px from the nearer thumb, beyond ${Nt.c.reachPx} px`)
```

#### 15. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 Gi(ui, Ui) > 1 ? (Si("overlap", "error", ui, `overlaps ${Ui.label}: a tap there is ambiguous`), Si("overlap", "error", Ui, `overlaps ${ui.label}: a tap there is ambiguous`)) : !Ii && ei < Wi.b.minGap && (Si("crowded", "warn", ui, `${ei} px from ${Ui.label}, under  … [truncated]
+                 Yt(rt, Bt) > 1 ? (xt("overlap", "error", rt, `overlaps ${Bt.label}: a tap there is ambiguous`), xt("overlap", "error", Bt, `overlaps ${rt.label}: a tap there is ambiguous`)) : !Dt && kt < Nt.c.minGap && (xt("crowded", "warn", rt, `${kt} px from ${Bt.label}, under  … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L259)

```diff
-               mi.size < Wi.b.minText && vi.push({
+               gt.size < Nt.c.minText && dt.push({
```

#### 17. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${mi.size} px text, under ${Wi.b.minText} px`
+                 detail: `${gt.size} px text, under ${Nt.c.minText} px`
```

#### 18. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !mi.within.includes(ii.id) && ui && Si("text-over-target", "warn", ii, `${mi.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !gt.within.includes(tt.id) && rt && xt("text-over-target", "warn", tt, `${gt.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 19. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let ni = `<svg width="${qi}" height="${gi}" style="position:absolute;inset:0">`;
+         let mt = `<svg width="${Ot}" height="${jt}" style="position:absolute;inset:0">`;
```

#### 20. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const ui of [0, qi]) ni += `<circle cx="${ui}" cy="${gi}" r="${Wi.b.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const rt of [0, Ot]) mt += `<circle cx="${rt}" cy="${jt}" r="${Nt.c.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 21. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           ni += `<rect x="${ii.x}" y="${ii.y}" width="${ii.w}" height="${ii.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           mt += `<rect x="${tt.x}" y="${tt.y}" width="${tt.w}" height="${tt.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 22. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         ui.innerHTML = `${ni}</svg>`;
+         rt.innerHTML = `${mt}</svg>`;
```

#### 23. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           ei.style.cssText = `position:absolute;left:${Ui.x}px;top:${Ui.y}px;width:${Ui.w}px;height:${Ui.h}px;box-sizing:border-box;border:2px solid ${ii}`;
+           kt.style.cssText = `position:absolute;left:${Bt.x}px;top:${Bt.y}px;width:${Bt.w}px;height:${Bt.h}px;box-sizing:border-box;border:2px solid ${tt}`;
```

#### 24. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           Ri.textContent = `${Ui.w}\xd7${Ui.h}`, Ri.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${ii};color:#000`, ei.append(Ri), ui.append(ei)
+           St.textContent = `${Bt.w}\xd7${Bt.h}`, St.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${tt};color:#000`, kt.append(St), rt.append(kt)
```

#### 25. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           fi = `touch audit ${qi}\xd7${gi}${ki?", game HUD":""}: ${ri.length} targets${Ei.length>0?`, smallest ${Math.min(...Ei)} px`:""}, ${Vi.length} errors, ${Hi.length} warnings`;
-         Ui.textContent = [fi, ...[...Vi, ...Hi].map((ii => `${ii.severity} ${ii.rule}: ${ii.label}: ${ii.detail}`)), ...Zi.underOverlay.map((ii => `left out: ${ii}`)), "targets:", ...ri.map((ii => `${ii.label} ${ii.w}\xd7${ii.h} at ${ii.x},${ii.y}${ii.frequent?" (frequent)":""}`) … [truncated]
+           st = `touch audit ${Ot}\xd7${jt}${ct?", game HUD":""}: ${Pt.length} targets${pt.length>0?`, smallest ${Math.min(...pt)} px`:""}, ${yt.length} errors, ${Ft.length} warnings`;
+         Bt.textContent = [st, ...[...yt, ...Ft].map((tt => `${tt.severity} ${tt.rule}: ${tt.label}: ${tt.detail}`)), ...Mt.underOverlay.map((tt => `left out: ${tt}`)), "targets:", ...Pt.map((tt => `${tt.label} ${tt.w}\xd7${tt.h} at ${tt.x},${tt.y}${tt.frequent?" (frequent)":""}`) … [truncated]
```

#### 26. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   7894: (ii, ui, Ui) => {
+   7846: (tt, rt, Bt) => {
```

#### 27. `bundles/bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d5053dccebec7e76dbf5b43467027ac44214286798963246292de22ad9f99f87) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/touchAudit.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/touchAudit.js#L298)

```diff
-       b: () => ei
+       c: () => kt
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1424 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4-L45` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4-L45)

```diff
-   54337: (ii, ui, Ui) => {
-     var ei = {
-       "./bedwars/bedwarsClient": [65320, 191, 226, 148, 230, 10],
-       "./bridgeBattle/bridgeBattleClient": [65449, 11],
-       "./buildAFactory2/buildAFactory2Client": [65452, 103, 102, 104, 100, 227, 12],
-       "./carDash/carDashClient": [65510, 104, 13],
-       "./classic/classicClient": [65519, 14],
-       "./classic/smp2/smp2Client": [65522, 15],
-       "./clutch/clutchClient": [65544, 16],
-       "./containmentBreach/containmentBreachClient": [65553, 17],
-       "./cooking/cookingClient": [65696, 18],
-       "./defusal/defusalClient": [65704, 19],
-       "./frontline/frontlineClient": [65706, 103, 102, 104, 100, 20],
-       "./goalRush/goalRushClient": [65734, 21],
-       "./greenville/greenvilleClient": [65743, 180, 22],
-       "./hideseek/hideseekClient": [65830, 23],
- ... (26 more removed lines; see GitHub link above)
+   54180: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L47-L48` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L47-L48)

```diff
-       c: () => Ii,
-       f: () => Gi,
+       e: () => Dt,
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L50-L51` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L8-L10) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L50-L51)

```diff
-       l: () => zi,
-       o: () => Zi
+       k: () => it,
+       o: () => ft,
+       s: () => Mt
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L53-L56` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L12-L15) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L53-L56)

```diff
-     var ei = Ui(903),
-       Ri = Ui(3952),
-       Wi = Ui(3307),
-       mi = Ui(424);
+     var kt = Bt(921),
+       St = Bt(3828),
+       Nt = Bt(3240),
+       gt = Bt(455);
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L59-L60` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L18-L19) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L59-L60)

```diff
-       shownBand: ei.j,
-       nearBand: ei.j
+       shownBand: kt.h,
+       nearBand: kt.h
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L74` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L33) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L74)

```diff
-       for (const ui of Ri.n) ii[ui] = 0
+       for (const rt of St.o) tt[rt] = 0
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L89` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L89)

```diff
-       return void 0 !== Ri && "default" !== (null !== (Ui = null === (ei = (0, Wi.i)(ui, Ri)) || void 0 === ei ? void 0 : ei.cosmeticPack) && void 0 !== Ui ? Ui : "default")
+       return void 0 !== St && "default" !== (null !== (Bt = null === (kt = (0, Nt.j)(rt, St)) || void 0 === kt ? void 0 : kt.cosmeticPack) && void 0 !== Bt ? Bt : "default")
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L97` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L97)

```diff
-       for (const Ui of Ri.n) vi[Ui] += ii[Ui];
+       for (const Bt of St.o) dt[Bt] += tt[Bt];
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L110-L112` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69-L71) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L110-L112)

```diff
-         wearers: Ri.n.map((ii => vi[ii] / Pi)),
-         shownBand: Qi(Si / Pi, [1, 4, 12], ei.U),
-         nearBand: Qi(vi.players / Pi, [2, 6, 16], ei.I)
+         wearers: St.o.map((tt => dt[tt] / nt)),
+         shownBand: Wt(xt / nt, [1, 4, 12], kt.M),
+         nearBand: Wt(dt.players / nt, [2, 6, 16], kt.A)
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L117` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L76) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117)

```diff
-   45326: (ii, ui, Ui) => {
+   45338: (tt, rt, Bt) => {
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119-L120` → after: `L78-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L78-L79) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L119-L120)

```diff
-       d: () => Wi,
-       g: () => mi
+       c: () => Nt,
+       d: () => gt
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L122-L123` → after: `L81-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L81-L82) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L122-L123)

```diff
-     var ei = Ui(159),
-       Ri = Ui(39371);
+     var kt = Bt(147),
+       St = Bt(39409);
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L131` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L90) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L131)

```diff
-       return null !== (Ui = null !== (Wi = (0, ei.e)(ii, ui)) && void 0 !== Wi ? Wi : null === (mi = (0, Ri.h)(ui)) || void 0 === mi ? void 0 : mi.ownInFirstPerson) && void 0 !== Ui && Ui
+       return null !== (Bt = null !== (Nt = (0, kt.c)(tt, rt)) && void 0 !== Nt ? Nt : null === (gt = (0, St.g)(rt)) || void 0 === gt ? void 0 : gt.ownInFirstPerson) && void 0 !== Bt && Bt
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L134` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L93) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L134)

```diff
-   10450: (ii, ui, Ui) => {
+   10447: (tt, rt, Bt) => {
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L137` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L96) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L137)

```diff
-       h: () => Wi
+       e: () => Nt
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L139` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L98) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139)

```diff
-     var ei = Ui(10435);
+     var kt = Bt(10429);
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L158` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L117) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L158)

```diff
-   54316: (ii, ui, Ui) => {
+   54169: (tt, rt, Bt) => {
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L161` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L120) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L161)

```diff
-       e: () => Ri
+       g: () => St
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L173` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L132) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L173)

```diff
-   10435: (ii, ui, Ui) => {
+   10429: (tt, rt, Bt) => {
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L176` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L135) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L176)

```diff
-       d: () => Ii,
+       f: () => Dt,
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L178` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L137) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L178)

```diff
-       j: () => Gi
+       i: () => Yt
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L180` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L139) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L180)

```diff
-     var ei = Ui(31);
+     var kt = Bt(19);
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L258) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-       ei.h.dS("hideBottomMessage", ii.text)
+       kt.g.Fx("hideBottomMessage", tt.text)
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L304-L305` → after: `L263-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L263-L264) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L304-L305)

```diff
-       const Ui = null !== (ui = ii.timeoutMs) && void 0 !== ui ? ui : "Error" === ii.type ? Ri : Wi;
-       ei.h.dS("showBottomMessage", {
+       const Bt = null !== (rt = tt.timeoutMs) && void 0 !== rt ? rt : "Error" === tt.type ? St : Nt;
+       kt.g.Fx("showBottomMessage", {
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L312` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L271) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L312)

```diff
-   42084: (ii, ui, Ui) => {
+   42171: (tt, rt, Bt) => {
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L314-L318` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L273-L277) · [Before (L314-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L314-L318)

```diff
-       b: () => vi,
-       e: () => li,
-       h: () => Ii,
-       k: () => Gi,
-       l: () => di
+       d: () => dt,
+       f: () => Lt,
+       i: () => Dt,
+       j: () => Yt,
+       k: () => Zt
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L320-L322` → after: `L279-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L279-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L279-L281) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L320-L322)

```diff
-     var ei = Ui(467),
-       Ri = Ui(2373),
-       Wi = Ui(8128);
+     var kt = Bt(469),
+       St = Bt(2329),
+       Nt = Bt(8095);
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L352-L355` → after: `L311-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L311-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L311-L314) · [Before (L352-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L352-L355)

```diff
-         OS: 1,
-         Fii: 2,
-         xii: 3,
-         KD: 4
+         Vx: 1,
+         ott: 2,
+         ett: 3,
+         kM: 4
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L389` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L348) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L389)

```diff
-         this.steps = new mi(li, Si), this.events = new mi(Di.length, Si), this.frames = new mi(Zi.length, Si), this.cameraSets = new mi(Wi.q, 256), this.changes = new mi(Qi.length, 256)
+         this.steps = new gt(Lt, xt), this.events = new gt(Ut.length, xt), this.frames = new gt(Mt.length, xt), this.cameraSets = new gt(Nt.s, 256), this.changes = new gt(Wt.length, 256)
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L410` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L369) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L410)

```diff
-         ii[ui + 6] !== Gi.KD && (null === (Ui = this.rings) || void 0 === Ui || Ui.steps.push(ii, ui))
+         tt[rt + 6] !== Yt.kM && (null === (Bt = this.rings) || void 0 === Bt || Bt.steps.push(tt, rt))
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L441` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L400) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L441)

```diff
-         return [`look records (${this.startedClient}): ${Pi.join(",")}`, ...null !== (ii = null === Ui || void 0 === Ui ? void 0 : Ui.steps.lines()) && void 0 !== ii ? ii : [], `mousemove events: ${Di.join(",")}`, ...null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.event … [truncated]
+         return [`look records (${this.startedClient}): ${nt.join(",")}`, ...null !== (tt = null === Bt || void 0 === Bt ? void 0 : Bt.steps.lines()) && void 0 !== tt ? tt : [], `mousemove events: ${Ut.join(",")}`, ...null !== (rt = null === Bt || void 0 === Bt ? void 0 : Bt.event … [truncated]
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L450` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L409) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450)

```diff
-             const Wi = null !== (Ui = null === ii || void 0 === ii ? void 0 : ii.rows(ei, Ri)) && void 0 !== Ui ? Ui : [];
+             const Nt = null !== (Bt = null === tt || void 0 === tt ? void 0 : tt.rows(kt, St)) && void 0 !== Bt ? Bt : [];
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L458-L459` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L417-L418) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458-L459)

```diff
-           version: ei.b,
-           client: null !== (Ui = this.startedClient) && void 0 !== Ui ? Ui : "not started",
+           version: kt.d,
+           client: null !== (Bt = this.startedClient) && void 0 !== Bt ? Bt : "not started",
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L470` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L429) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L470)

```diff
-           ED: null !== document.pointerLockElement,
+           IU: null !== document.pointerLockElement,
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L485` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L444) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L485)

```diff
-         (0, Ri.c)(new Blob([ui], {
+         (0, St.d)(new Blob([rt], {
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L491` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L491)

```diff
-   45319: (ii, ui, Ui) => {
+   45329: (tt, rt, Bt) => {
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L503-L506` → after: `L462-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L462-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L462-L465) · [Before (L503-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L503-L506)

```diff
-       c: () => Wi,
-       d: () => mi,
-       f: () => Ri,
-       j: () => ei
+       e: () => Nt,
+       g: () => gt,
+       i: () => St,
+       l: () => kt
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L512` → after: `L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L471) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L512)

```diff
-   54322: (ii, ui, Ui) => {
+   54172: (tt, rt, Bt) => {
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L514` → after: `L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L473) · [Before (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L514)

```diff
-       return ui < 0 || ii < ui ? ii : ii - ui
+       return rt < 0 || tt < rt ? tt : tt - rt
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L517` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L476) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517)

```diff
-       d: () => ei
+       b: () => kt
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L520` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L479) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L520)

```diff
-   13473: (ii, ui, Ui) => {
+   13389: (tt, rt, Bt) => {
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L522` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L481) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L522)

```diff
-       d: () => mi
+       b: () => gt
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L524-L526` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L483-L485) · [Before (L524-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L524-L526)

```diff
-     var ei = Ui(22),
-       Ri = Ui(1139),
-       Wi = Ui(121);
+     var kt = Bt(13),
+       St = Bt(1115),
+       Nt = Bt(112);
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L529-L530` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L488-L489) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L529-L530)

```diff
-       const ii = ei.c.get("clientEscMenuOptions");
-       return ei.c.get("isTouchScreen") || (0, Wi.isMobile)() ? (0, Ri.s)(ii) : ii.mouseSensitivity
+       const tt = kt.e.get("clientEscMenuOptions");
+       return kt.e.get("isTouchScreen") || (0, Nt.isMobile)() ? (0, St.t)(tt) : tt.mouseSensitivity
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L492) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-   54312: (ii, ui, Ui) => {
+   54161: (tt, rt, Bt) => {
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L535-L536` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L494-L495) · [Before (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535-L536)

```diff
-       c: () => ei,
-       g: () => Ri
+       d: () => kt,
+       e: () => St
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L545` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L504) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L545)

```diff
-   43937: (ii, ui, Ui) => {
+   43997: (tt, rt, Bt) => {
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L547-L549` → after: `L506-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L506-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L506-L508) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L547-L549)

```diff
-       e: () => Ii,
-       h: () => Gi,
-       j: () => li
+       d: () => Dt,
+       g: () => Yt,
+       k: () => Lt
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L551-L552` → after: `L510-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L510-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510-L511) · [Before (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L551-L552)

```diff
-     var ei = Ui(1545),
-       Ri = Ui(43919);
+     var kt = Bt(1525),
+       St = Bt(43977);
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L517) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558)

```diff
-       if (Ui === Ri.Fc) return;
+       if (Bt === St.Jc) return;
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L563` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L522) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L563)

```diff
-       return (0, ei.e)(Gi, !1, li === Ri.Kd ? null : li)
+       return (0, kt.c)(Yt, !1, Lt === St.Yd ? null : Lt)
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L575` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L534) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L575)

```diff
-       if (mi === Ri.Fc) return;
+       if (gt === St.Jc) return;
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L580` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L580)

```diff
-   39220: (ii, ui, Ui) => {
+   39288: (tt, rt, Bt) => {
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L582-L583` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L541-L542) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L582-L583)

```diff
-       e: () => li,
-       i: () => Gi
+       b: () => Lt,
+       d: () => Yt
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L585` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L544) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L585)

```diff
-     var ei = Ui(22);
+     var kt = Bt(13);
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L592` → after: `L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L551) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592)

```diff
-       return null === (ii = ei.c.get("showDistantNametags")) || void 0 === ii || ii
+       return null === (tt = kt.e.get("showDistantNametags")) || void 0 === tt || tt
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L601` → after: `L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L560) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L601)

```diff
-       }()) && void 0 !== ii ? ii : li() ? 0 : Ri
+       }()) && void 0 !== tt ? tt : Lt() ? 0 : St
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L604` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L563) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L604)

```diff
-   45313: (ii, ui, Ui) => {
+   45324: (tt, rt, Bt) => {
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L610` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L569) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610)

```diff
-       drainTextRerasters: () => TS.c,
+       drainTextRerasters: () => Ox.e,
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L617-L618` → after: `L576-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L576-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L576-L577) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L617-L618)

```diff
-       loadTextIcons: () => TS.d,
-       rasterText: () => tS.e,
+       loadTextIcons: () => Ox.i,
+       rasterText: () => hx.b,
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L621-L623` → after: `L580-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L580-L582) · [Before (L621-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L621-L623)

```diff
-       reloadTextImages: () => TS.i,
-       setTextHost: () => TS.k,
-       setTextLocalPlayer: () => TS.n,
+       reloadTextImages: () => Ox.m,
+       setTextHost: () => Ox.q,
+       setTextLocalPlayer: () => Ox.s,
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L628` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L587) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L628)

```diff
-       textChanged: () => TS.q,
+       textChanged: () => Ox.z,
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L633-L636` → after: `L592-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L592-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592-L595) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L633-L636)

```diff
-     var ei = Ui(96),
-       Ri = (Ui(42249), Ui(1329)),
-       Wi = Ui(42449),
-       mi = Ui(171);
+     var kt = Bt(91),
+       St = (Bt(42329), Bt(1316)),
+       Nt = Bt(42551),
+       gt = Bt(155);
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L638-L653` → after: `L597-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L597-L612) · [Before (L638-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L638-L653)

```diff
-     var Gi = Ui(31),
-       Ii = Ui(6706),
-       vi = Ui(42444),
-       Si = Ui(1598),
-       Pi = Ui(442),
-       Di = Ui(179),
-       Zi = Ui(451);
-     const Xi = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Zi.s.map((ii => `${ii} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
-     var Qi = Ui(8120),
-       zi = Ui(41884),
-       Yi = Ui(43919);
-     const di = Yi.Jb / 4,
-       si = Yi.n.PlaySound,
-       Oi = Yi.n.SoundReset,
-       ti = Qi.kb.ReplayFailed,
-       Ti = Qi.kb.RecorderEvent;
+     var Yt = Bt(19),
+       Dt = Bt(6545),
+       dt = Bt(42548),
+       xt = Bt(1582),
+       nt = Bt(461),
+       Ut = Bt(160),
+       Mt = Bt(463);
+     const it = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Mt.k.map((tt => `${tt} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
+     var Wt = Bt(8087),
+       ft = Bt(41927),
+       Kt = Bt(43977);
+     const Zt = Kt.Kb / 4,
+       Xt = Kt.r.PlaySound,
+       Qt = Kt.r.SoundReset,
+       wt = Wt._.ReplayFailed,
+       ht = Wt._.RecorderEvent;
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L657` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L616) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L657)

```diff
-         this.core = ii, this.memory = ui, this.audio = Ui, this.serverIds = new Int32Array(256).fill(Yi.Sc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = tt, this.memory = rt, this.audio = Bt, this.serverIds = new Int32Array(256).fill(Kt.ad), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L662` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L621) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L662)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.J_(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.o_(), this.ensureViews()), this.scratchPtr
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L675` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L634) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L675)

```diff
-         return Yi.v.localId(this.apiView, 0)
+         return Kt.u.localId(this.apiView, 0)
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L678` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L637) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L678)

```diff
-         return Yi.v.localDeaths(this.apiView, 0)
+         return Kt.u.localDeaths(this.apiView, 0)
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L682-L684` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L641-L643) · [Before (L682-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682-L684)

```diff
-           ui = Yi.v.entRenderPtr(ii, 0),
-           Ui = Yi.v.entVisPtr(ii, 0),
-           ei = Yi.v.entCapacity(ii, 0);
+           rt = Kt.u.entRenderPtr(tt, 0),
+           Bt = Kt.u.entVisPtr(tt, 0),
+           kt = Kt.u.entCapacity(tt, 0);
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L689` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L648) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L689)

```diff
-           this.renderCapacity = ii && Ri ? ei : 0, this.render = ii && Ri ? ii : new Float32Array(0), this.vis = ii && Ri ? Ri : new Uint8Array(0)
+           this.renderCapacity = tt && St ? kt : 0, this.render = tt && St ? tt : new Float32Array(0), this.vis = tt && St ? St : new Uint8Array(0)
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L701` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L660) · [Before (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L701)

```diff
-           return (0, zi.f)(this.memory().buffer, ii, ui, Ui, ei)
+           return (0, ft.d)(this.memory().buffer, tt, rt, Bt, kt)
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L709` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L668) · [Before (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L709)

```diff
-         return (null === ei || void 0 === ei ? void 0 : ei.buffer) === this.memory().buffer && ei.byteOffset === Ui && ei.byteLength >= ii ? ei : (this.scratchView = this.memoryData(Ui, ii, 8, ui), this.scratchView)
+         return (null === kt || void 0 === kt ? void 0 : kt.buffer) === this.memory().buffer && kt.byteOffset === Bt && kt.byteLength >= tt ? kt : (this.scratchView = this.memoryData(Bt, tt, 8, rt), this.scratchView)
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L712` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L671) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L712)

```diff
-         this.keepCorruption(new zi.d(ii))
+         this.keepCorruption(new ft.b(tt))
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L715` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L674) · [Before (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L715)

```diff
-         if (!(ii instanceof zi.d)) throw ii;
+         if (!(tt instanceof ft.b)) throw tt;
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L733-L734` → after: `L692-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L692-L693) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L733-L734)

```diff
-             Ri = Ii + Qi.ib;
-           if (Ui === Yi.n.EntitySpawned) {
+             St = Dt + Wt.Z;
+           if (Bt === Kt.r.EntitySpawned) {
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L739-L740` → after: `L698-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L698-L699) · [Before (L739-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L739-L740)

```diff
-           } else if ((Ui === Yi.n.ChunkSlot || Ui === Yi.n.EntityInfoChanged) && !(0, Yi.be)(Ui, Wi, Ri, ei, ui)) throw ni(Ui, Ii, ei);
-           Ii = Ri + (0, Qi.Ve)(ei)
+           } else if ((Bt === Kt.r.ChunkSlot || Bt === Kt.r.EntityInfoChanged) && !(0, Kt.se)(Bt, Nt, St, kt, rt)) throw mt(Bt, Dt, kt);
+           Dt = St + (0, Wt.Le)(kt)
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L746` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L705) · [Before (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L746)

```diff
-           throw Gi instanceof zi.d && (this.corruption ??= Gi), Gi
+           throw Yt instanceof ft.b && (this.corruption ??= Yt), Yt
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L755-L756` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L714-L715) · [Before (L755-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L755-L756)

```diff
-             Wi = Ri + Qi.ib;
-           if ((65535 & ii) === Yi.n.EntityDespawned && ii >>> 16 === Yi.Ob.BYTES) {
+             Nt = St + Wt.Z;
+           if ((65535 & tt) === Kt.r.EntityDespawned && tt >>> 16 === Kt.Ob.BYTES) {
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L761` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L720) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L761)

```diff
-           Ri = Wi + (0, Qi.Ve)(ii >>> 16)
+           St = Nt + (0, Wt.Le)(tt >>> 16)
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L778` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778)

```diff
-             ki = qi + Qi.ib,
+             ct = Ot + Wt.Z,
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L782-L783` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L741-L742) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L782-L783)

```diff
-             let Ii = ki + (0, Qi.Ve)(ri);
-             for (li++; Ii < ei && li < Ri.length && Wi[li] === Ii && Gi.joins(Ri[li]);) Ii += Qi.ib + (0, Qi.Ve)(mi.getUint32(Ii, !0) >>> 16), li++;
+             let Dt = ct + (0, Wt.Le)(Pt);
+             for (Lt++; Dt < kt && Lt < St.length && Nt[Lt] === Dt && Yt.joins(St[Lt]);) Dt += Wt.Z + (0, Wt.Le)(gt.getUint32(Dt, !0) >>> 16), Lt++;
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L793` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L752) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L793)

```diff
-           else if (gi === Qi.kb.LocalPlayerBound) {
+           else if (jt === Wt._.LocalPlayerBound) {
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L795` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L754) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L795)

```diff
-             if (ri !== Qi.ac) throw ni(gi, qi, ri);
+             if (Pt !== Wt.Ib) throw mt(jt, Ot, Pt);
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L797` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L756) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L797)

```diff
-           } else if (gi === Qi.kb.LocalHurt) {
+           } else if (jt === Wt._.LocalHurt) {
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L799` → after: `L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L758) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L799)

```diff
-             if (ri !== Qi.Yb) throw ni(gi, qi, ri);
+             if (Pt !== Wt.Hb) throw mt(jt, Ot, Pt);
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L801` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L760) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L801)

```diff
-           } else if (gi === Qi.kb.AttackHit) {
+           } else if (jt === Wt._.AttackHit) {
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L803` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L762) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L803)

```diff
-             if (ri !== Qi.j) throw ni(gi, qi, ri);
+             if (Pt !== Wt.l) throw mt(jt, Ot, Pt);
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L808-L809` → after: `L767-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L767-L768) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L808-L809)

```diff
-             null === (Si = ui.attackHit) || void 0 === Si || Si.call(ui, ii, Ui, ei, 0 !== (Ri & Qi.x.Crit), 0 !== (Ri & Qi.x.HitSelf))
-           } else if (gi === Qi.kb.PhysicsType) {
+             null === (xt = rt.attackHit) || void 0 === xt || xt.call(rt, tt, Bt, kt, 0 !== (St & Wt.w.Crit), 0 !== (St & Wt.w.HitSelf))
+           } else if (jt === Wt._.PhysicsType) {
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L811` → after: `L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L770) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L811)

```diff
-             if (ri !== Qi.Dc) throw ni(gi, qi, ri);
+             if (Pt !== Wt.jc) throw mt(jt, Ot, Pt);
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L813` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L772) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L813)

```diff
-           } else if (gi === Qi.kb.VehicleEffect) {
+           } else if (jt === Wt._.VehicleEffect) {
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L818` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L777) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L818)

```diff
-           } else if (gi === Qi.kb.ZoomChanged) {
+           } else if (jt === Wt._.ZoomChanged) {
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L820` → after: `L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L779) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L820)

```diff
-             if (ri !== Qi.Be) throw ni(gi, qi, ri);
+             if (Pt !== Wt.ke) throw mt(jt, Ot, Pt);
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L822` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L781) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L822)

```diff
-           } else if (gi === Qi.kb.ZoomDisabled) {
+           } else if (jt === Wt._.ZoomDisabled) {
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L826` → after: `L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L785) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L826)

```diff
-           } else if (gi === Qi.kb.BhopDisabled) {
+           } else if (jt === Wt._.BhopDisabled) {
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L830` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L789) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L830)

```diff
-           } else if (gi === Qi.kb.GameCamera) {
+           } else if (jt === Wt._.GameCamera) {
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L833` → after: `L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L792) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L833)

```diff
-           } else if (gi === Yi.n.ChunkSlot || gi === Yi.n.EntityInfoChanged);
+           } else if (jt === Kt.r.ChunkSlot || jt === Kt.r.EntityInfoChanged);
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L841-L842` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L800-L801) · [Before (L841-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L841-L842)

```diff
-           } else if (gi >= Yi.id && gi <= Yi.kd && gi !== Qi.kb.EnvLighting) {
-             if (!(0, Yi.be)(gi, mi, ki, ri, ui)) throw ni(gi, qi, ri);
+           } else if (jt >= Kt.md && jt <= Kt.nd && jt !== Wt._.EnvLighting) {
+             if (!(0, Kt.se)(jt, gt, ct, Pt, rt)) throw mt(jt, Ot, Pt);
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L849` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L808) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L849)

```diff
-           qi = ki + (0, Qi.Ve)(ri)
+           Ot = ct + (0, Wt.Le)(Pt)
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L856` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L815) · [Before (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L856)

```diff
-         const ui = Yi.v.audioViewPtr(this.apiView, 0),
+         const rt = Kt.u.audioViewPtr(this.apiView, 0),
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L859` → after: `L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L818) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859)

```diff
-         (null === (ii = ei) || void 0 === ii ? void 0 : ii.buffer) === Ui && ei.byteOffset === ui || (ei = (0, zi.f)(Ui, ui, Yi.z.BYTES, 8, "the audio view"), this.audioView = ei), ei && this.audio.applyListener(ei)
+         (null === (tt = kt) || void 0 === tt ? void 0 : tt.buffer) === Bt && kt.byteOffset === rt || (kt = (0, ft.d)(Bt, rt, Kt.w.BYTES, 8, "the audio view"), this.audioView = kt), kt && this.audio.applyListener(kt)
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L862` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L821) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L862)

```diff
-         return this.indexById.get("number" === typeof ii ? ii : +ii)
+         return this.indexById.get("number" === typeof tt ? tt : +tt)
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L865` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L824) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L865)

```diff
-         return ii !== Yi.Sc && ii === Yi.v.localId(this.apiView, 0)
+         return tt !== Kt.ad && tt === Kt.u.localId(this.apiView, 0)
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L869` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L828) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L869)

```diff
-         return this.readPosition("number" === typeof ii ? ii : +ii, ui) ? ui : null
+         return this.readPosition("number" === typeof tt ? tt : +tt, rt) ? rt : null
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L874` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L833) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L874)

```diff
-           for (let ii = 0; ii < 3; ii++) ui[ii] = Yi.v.localPos(Ui, 0, ii);
+           for (let tt = 0; tt < 3; tt++) rt[tt] = Kt.u.localPos(Bt, 0, tt);
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L884` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L843) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L884)

```diff
-         for (let Wi = 0; Wi < 3; Wi++) ui[Wi] = this.render[Ri + Wi] + Yi.v.origin(Ui, 0, Wi);
+         for (let Nt = 0; Nt < 3; Nt++) rt[Nt] = this.render[St + Nt] + Kt.u.origin(Bt, 0, Nt);
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L895` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L854) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L895)

```diff
-         return 0 === Ui ? null : 0 !== (Ui & Yi.$d.Alive)
+         return 0 === Bt ? null : 0 !== (Bt & Kt.qe.Alive)
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L899` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L858) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L899)

```diff
-         return void 0 === ui ? this.isLocal("number" === typeof ii ? ii : +ii) ? "Player" : null : ri(this.kinds[ui])
+         return void 0 === rt ? this.isLocal("number" === typeof tt ? tt : +tt) ? "Player" : null : Pt(this.kinds[rt])
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L902` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L861) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L902)

```diff
-         if (ui >= 1048576) throw new zi.d(`entity ${ii} spawned at index ${ui}`);
+         if (rt >= 1048576) throw new ft.b(`entity ${tt} spawned at index ${rt}`);
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L907` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L866) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L907)

```diff
-         return this.indexById.get(ii) === ui && (this.indexById.delete(ii), Ui = !0), ui < this.serverIds.length && this.serverIds[ui] === ii && (this.serverIds[ui] = Yi.Sc, this.kinds[ui] = 0, this.idStr[ui] = null), Ui
+         return this.indexById.get(tt) === rt && (this.indexById.delete(tt), Bt = !0), rt < this.serverIds.length && this.serverIds[rt] === tt && (this.serverIds[rt] = Kt.ad, this.kinds[rt] = 0, this.idStr[rt] = null), Bt
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L914` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L873) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L914)

```diff
-         const ei = new Int32Array(Ui).fill(Yi.Sc);
+         const kt = new Int32Array(Bt).fill(Kt.ad);
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L926` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L885) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L926)

```diff
-         this.buffer = ii, this.viewPtr < 0 && (this.viewPtr = this.core.jB()), this.view = new DataView(ii, this.viewPtr, Yi.v.BYTES), this.rereadDirectory()
+         this.buffer = tt, this.viewPtr < 0 && (this.viewPtr = this.core.vG()), this.view = new DataView(tt, this.viewPtr, Kt.u.BYTES), this.rereadDirectory()
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L931` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L890) · [Before (L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L931)

```diff
-       return ii >>> Yi.b === Yi.r.Item
+       return tt >>> Kt.d === Kt.s.Item
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L936-L942` → after: `L895-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L895-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L895-L901) · [Before (L936-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L936-L942)

```diff
-       const ei = ii & Yi.f;
-       switch (ii >>> Yi.b) {
-         case Yi.r.Lifeform:
-           return null !== (ui = Pi.f[ei]) && void 0 !== ui ? ui : null;
-         case Yi.r.Throwable:
-           return null !== (Ui = Xi[ei]) && void 0 !== Ui ? Ui : null;
-         case Yi.r.Mesh:
+       const kt = tt & Kt.e;
+       switch (tt >>> Kt.d) {
+         case Kt.s.Lifeform:
+           return null !== (rt = nt.g[kt]) && void 0 !== rt ? rt : null;
+         case Kt.s.Throwable:
+           return null !== (Bt = it[kt]) && void 0 !== Bt ? Bt : null;
+         case Kt.s.Mesh:
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L944` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L903) · [Before (L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L944)

```diff
-         case Yi.r.Audio:
+         case Kt.s.Audio:
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L905) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-         case Yi.r.Item:
+         case Kt.s.Item:
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L955` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L914) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L955)

```diff
-       if (Ui < Qi.de.HEAD_BYTES) return null;
+       if (Bt < Wt.Kd.HEAD_BYTES) return null;
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L959-L960` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L918-L919) · [Before (L959-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L959-L960)

```diff
-         mi = Qi.de.HEAD_BYTES + (0, Qi.Ve)(Ri);
-       if (ei !== Qi.de.UPDATE && ei !== Qi.de.REMOVE || Ri > Ui || mi + Wi > Ui) return null;
+         gt = Wt.Kd.HEAD_BYTES + (0, Wt.Le)(St);
+       if (kt !== Wt.Kd.UPDATE && kt !== Wt.Kd.REMOVE || St > Bt || gt + Nt > Bt) return null;
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L967` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L926) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L967)

```diff
-         name: li(Qi.de.HEAD_BYTES, Ri),
+         name: Lt(Wt.Kd.HEAD_BYTES, St),
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L973-L984` → after: `L932-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L932-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L932-L943) · [Before (L973-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L973-L984)

```diff
-       return new zi.d(`event ${ii} at ${ui} of ${Ui} bytes`)
-     }
-     var Vi = Ui(42605),
-       Hi = Ui(764),
-       Ei = Ui(44001);
-     var fi = Ui(39027),
-       Ni = Ui(42471),
-       yi = Ui(2624),
-       Ki = Ui(13197),
-       ci = Ui(44288),
-       oi = Ui(2573),
-       Fi = Ui(42378);
+       return new ft.b(`event ${tt} at ${rt} of ${Bt} bytes`)
+     }
+     var yt = Bt(42701),
+       Ft = Bt(778),
+       pt = Bt(44066);
+     var st = Bt(39084),
+       Ct = Bt(42579),
+       Vt = Bt(2589),
+       Tt = Bt(13083),
+       ut = Bt(44352),
+       Jt = Bt(2525),
+       At = Bt(42481);
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1021` → after: `L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L980) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1021)

```diff
-     var Qu = Ui(42658);
+     var ir = Bt(42745);
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1026` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L985) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1026)

```diff
-       return Math.abs(ui - Ri) < 1e-9 ? ui : Ri
+       return Math.abs(rt - St) < 1e-9 ? rt : St
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1030` → after: `L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L989) · [Before (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1030)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fY = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.GK = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1075` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1034) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1075)

```diff
-           this.phase = "hold", this.fY = 0, ei = Math.max(0, ii - Ri), Ui = !0
+           this.phase = "hold", this.GK = 0, kt = Math.max(0, tt - St), Bt = !0
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1079-L1080` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1038-L1039) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1079-L1080)

```diff
-           this.fY += ei;
-           const ii = Math.min(this.fY - this.holdMs, this.sinceTurnMs - eu);
+           this.GK += kt;
+           const tt = Math.min(this.GK - this.holdMs, this.sinceTurnMs - Br);
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1088-L1089` → after: `L1047-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1047-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1047-L1048) · [Before (L1088-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1088-L1089)

```diff
-       Ry: 0,
-       Wy: 0
+       pC: 0,
+       uC: 0
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1125` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1084) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1125)

```diff
-       return "string" === typeof ii ? ii : tu(ii, 3) ? ju(ii) : void 0
+       return "string" === typeof tt ? tt : Qr(tt, 3) ? br(tt) : void 0
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1151` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1110) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1151)

```diff
-       if (void 0 !== ii) return "string" === typeof ii ? qu.includes(ii) ? ii : void 0 : tu(ii, 4) ? [ru(ii[0], 0, 1, 0), ru(ii[1], Du, Zu, 0), ru(ii[2], 0, 1, 1), ru(ii[3], Du, Zu, 1)] : "linear"
+       if (void 0 !== tt) return "string" === typeof tt ? hr.includes(tt) ? tt : void 0 : Qr(tt, 4) ? [Pr(tt[0], 0, 1, 0), Pr(tt[1], nr, Ur, 0), Pr(tt[2], 0, 1, 1), Pr(tt[3], nr, Ur, 1)] : "linear"
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1171` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1130) · [Before (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1171)

```diff
-         holdMs: ru(null !== (ui = ii.holdMs) && void 0 !== ui ? ui : 0, 0, Ui, 0),
+         holdMs: Pr(null !== (rt = tt.holdMs) && void 0 !== rt ? rt : 0, 0, Bt, 0),
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1208-L1209` → after: `L1167-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1167-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1167-L1168) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1208-L1209)

```diff
-     var Au = Ui(42666),
-       Mu = Ui(42322);
+     var zr = Bt(42751),
+       lr = Bt(42408);
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1217` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1176) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1217)

```diff
-       return null !== (Ui = ii.fov) && void 0 !== Ui ? Ui : ui.getDefaultFov()
+       return null !== (Bt = tt.fov) && void 0 !== Bt ? Bt : rt.getDefaultFov()
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1232` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1191) · [Before (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1232)

```diff
-         this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.jH = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.mF = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1236-L1239` → after: `L1195-L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1195-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1195-L1198) · [Before (L1236-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1236-L1239)

```diff
-           heading: (0, Fi.x)((0, oi.j)(null !== (Ri = ii.viewHeading) && void 0 !== Ri ? Ri : 0)),
-           pitch: (0, Fi.n)((0, oi.j)(null !== (Wi = ii.viewElevation) && void 0 !== Wi ? Wi : 45))
-         }, this.closestDistance = null !== (mi = ii.closestDistance) && void 0 !== mi ? mi : Math.min(6, null !== (li = ii.furthestDistance) && void 0 !== li ? li : 1 / 0), this.furthestDistance = null !== (Gi = ii.furthestDistance) && void 0 !== Gi ? Gi : Math.max(64, this.close … [truncated]
-         const Ii = (0, Fi.j)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, At.B)((0, Jt.h)(null !== (St = tt.viewHeading) && void 0 !== St ? St : 0)),
+           pitch: (0, At.n)((0, Jt.h)(null !== (Nt = tt.viewElevation) && void 0 !== Nt ? Nt : 45))
+         }, this.closestDistance = null !== (gt = tt.closestDistance) && void 0 !== gt ? gt : Math.min(6, null !== (Lt = tt.furthestDistance) && void 0 !== Lt ? Lt : 1 / 0), this.furthestDistance = null !== (Yt = tt.furthestDistance) && void 0 !== Yt ? Yt : Math.max(64, this.close … [truncated]
+         const Dt = (0, At.k)(this.base.heading, this.base.pitch, this.forward),
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1246-L1249` → after: `L1205-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1205-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1205-L1208) · [Before (L1246-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1246-L1249)

```diff
-         this.placeGoal(null !== (ei = this.settings.fov) && void 0 !== ei ? ei : this.MS.getBaseFov()), this.goal[4] = (0, Fi.A)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const Wi = null !== (Ri = this.settings.smoothMs) && void 0 !== Ri ? Ri : 400;
-         !this.started || Wi < 1 ? (bu(this.goal, this.smoothed), this.jH.fill(0), this.started = !0) : wu(this.smoothed, this.jH, this.goal, Wi, ii), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, Fi.n)(this.smoothed[5]), ui.apply(this.angles, Ui);
-         const mi = (0, Fi.j)(Ui.heading, Ui.pitch, this.forward);
+         this.placeGoal(null !== (kt = this.settings.fov) && void 0 !== kt ? kt : this.Nn.getBaseFov()), this.goal[4] = (0, At.G)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const Nt = null !== (St = this.settings.smoothMs) && void 0 !== St ? St : 400;
+         !this.started || Nt < 1 ? (or(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : Hr(this.smoothed, this.mF, this.goal, Nt, tt), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, At.n)(this.smoothed[5]), rt.apply(this.angles, Bt);
+         const gt = (0, At.k)(Bt.heading, Bt.pitch, this.forward);
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1251` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1210) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1251)

```diff
-         Ui.fov = Ju(this.settings, this.MS)
+         Bt.fov = er(this.settings, this.Nn)
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1254` → after: `L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1213) · [Before (L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1254)

```diff
-         ii instanceof Bu && (bu(ii.goal, this.goal), bu(ii.smoothed, this.smoothed), bu(ii.jH, this.jH), this.framedTargets = ii.framedTargets, this.started = ii.started)
+         tt instanceof vr && (or(tt.goal, this.goal), or(tt.smoothed, this.smoothed), or(tt.mF, this.mF), this.framedTargets = tt.framedTargets, this.started = tt.started)
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1257` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1216) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1257)

```diff
-         this.jH.fill(0), this.started = !1
+         this.mF.fill(0), this.started = !1
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1268` → after: `L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1227) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1268)

```diff
-           const ii = this.targets.aimPoint(this.MS.localPlayerId);
+           const tt = this.targets.aimPoint(this.Nn.localPlayerId);
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1284-L1287` → after: `L1243-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1243-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1243-L1246) · [Before (L1284-L1287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1284-L1287)

```diff
-         const Wi = Math.tan((0, oi.j)(ii) / 2),
-           mi = Math.atan(Wi * (!0 === this.settings.letterbox ? Mu.f : 1)),
-           li = Math.atan(Wi * this.MS.getAspectRatio()),
-           Gi = (Ri + (null !== (ui = this.settings.padding) && void 0 !== ui ? ui : 2)) / Math.sin(Math.min(mi, li));
+         const Nt = Math.tan((0, Jt.h)(tt) / 2),
+           gt = Math.atan(Nt * (!0 === this.settings.letterbox ? lr.g : 1)),
+           Lt = Math.atan(Nt * this.Nn.getAspectRatio()),
+           Yt = (St + (null !== (rt = this.settings.padding) && void 0 !== rt ? rt : 2)) / Math.sin(Math.min(gt, Lt));
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1299` → after: `L1258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1258) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1299)

```diff
-         this.limits = ii, this.yawOffset = 0, this.pitchOffset = 0, this.iK = 0, this.pointedAt = null
+         this.limits = tt, this.yawOffset = 0, this.pitchOffset = 0, this.oV = 0, this.pointedAt = null
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1302` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1261) · [Before (L1302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1302)

```diff
-         this.limits && (this.yawOffset = ii.yawOffset, this.pitchOffset = ii.pitchOffset, this.iK = ii.iK)
+         this.limits && (this.yawOffset = tt.yawOffset, this.pitchOffset = tt.pitchOffset, this.oV = tt.oV)
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1307-L1309` → after: `L1266-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1266-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1266-L1268) · [Before (L1307-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1307-L1309)

```diff
-         const ei = Number.isFinite(ui.Ry) ? ui.Ry : 0,
-           Ri = Number.isFinite(ui.Wy) ? ui.Wy : 0;
-         if (ui.pointedAt) this.iK = 0, this.pointedAt = {
+         const kt = Number.isFinite(rt.pC) ? rt.pC : 0,
+           St = Number.isFinite(rt.uC) ? rt.uC : 0;
+         if (rt.pointedAt) this.oV = 0, this.pointedAt = {
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1313` → after: `L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1272) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1313)

```diff
-         else if (0 !== ei || 0 !== Ri) this.iK = 0, this.yawOffset += ei, this.pitchOffset += Ri;
+         else if (0 !== kt || 0 !== St) this.oV = 0, this.yawOffset += kt, this.pitchOffset += St;
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1315-L1316` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1274-L1275) · [Before (L1315-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1315-L1316)

```diff
-           const ui = Math.max(0, this.iK + ii - 200) - Math.max(0, this.iK - 200);
-           if (this.iK += ii, void 0 !== Ui.returnMs && ui > 0) {
+           const rt = Math.max(0, this.oV + tt - 200) - Math.max(0, this.oV - 200);
+           if (this.oV += tt, void 0 !== Bt.returnMs && rt > 0) {
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1324` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1283) · [Before (L1324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1324)

```diff
-         if (ii.maxYaw >= 180) this.yawOffset = (0, Fi.y)(0, this.yawOffset);
+         if (tt.maxYaw >= 180) this.yawOffset = (0, At.F)(0, this.yawOffset);
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1326` → after: `L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1285) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1326)

```diff
-           const ui = (0, oi.j)(ii.maxYaw);
+           const rt = (0, Jt.h)(tt.maxYaw);
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1329` → after: `L1288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1288) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1329)

```diff
-         const ui = (0, oi.j)(ii.maxPitch);
+         const rt = (0, Jt.h)(tt.maxPitch);
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1333` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1292) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1333)

```diff
-         this.pointedAt && this.limits && (this.yawOffset = (0, Fi.y)(ii.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - ii.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
+         this.pointedAt && this.limits && (this.yawOffset = (0, At.F)(tt.heading, this.pointedAt.heading), this.pitchOffset = this.pointedAt.pitch - tt.pitch, this.pointedAt = null, this.clampOffsets(this.limits));
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1335` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1294) · [Before (L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1335)

```diff
-         this.pitchOffset = Ui - ii.pitch, ui.heading = (0, Fi.x)(ii.heading + this.yawOffset), ui.pitch = Ui
+         this.pitchOffset = Bt - tt.pitch, rt.heading = (0, At.B)(tt.heading + this.yawOffset), rt.pitch = Bt
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1338` → after: `L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1297) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1338)

```diff
-         ui.heading = (0, Fi.x)(ii.heading - this.yawOffset), ui.pitch = (0, Fi.n)(ii.pitch - this.pitchOffset)
+         rt.heading = (0, At.B)(tt.heading - this.yawOffset), rt.pitch = (0, At.n)(tt.pitch - this.pitchOffset)
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1366` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1325) · [Before (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1366)

```diff
-       for (let mi = 0; mi < 3; mi++) Wi[mi] = Ri ? ii[mi] * ei : Ui[mi] - ui[mi];
+       for (let gt = 0; gt < 3; gt++) Nt[gt] = St ? tt[gt] * kt : Bt[gt] - rt[gt];
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1389-L1392` → after: `L1348-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1348-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1348-L1351) · [Before (L1389-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1389-L1392)

```diff
-       const li = Wi ? ii : 2 * ui - Ui,
-         Gi = mi ? Ui : 2 * ui - ii,
-         Ii = Wi ? ei : Ri,
-         vi = mi ? Ri : ei,
+       const Lt = Nt ? tt : 2 * rt - Bt,
+         Yt = gt ? Bt : 2 * rt - tt,
+         Dt = Nt ? kt : St,
+         dt = gt ? St : kt,
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1411` → after: `L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1370) · [Before (L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1411)

```diff
-       return Math.abs(ii.pitch) >= Fi.c
+       return Math.abs(tt.pitch) >= At.e
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1439` → after: `L1398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1398) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1439)

```diff
-         if (Wi > 0 && "aim" !== Ii && "aim" !== vi && this.liveTangent(ii, li)) return Ui.heading = (0, Fi.x)(li.heading), void(Ui.pitch = li.pitch);
+         if (Nt > 0 && "aim" !== Dt && "aim" !== dt && this.liveTangent(tt, Lt)) return Bt.heading = (0, At.B)(Lt.heading), void(Bt.pitch = Lt.pitch);
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1441` → after: `L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1400) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1441)

```diff
-         !mi && Wi > 0 && ("tangent" === Ii && this.liveTangent(ii, li), "tangent" === vi && this.liveTangent(ii, Gi)), "none" === Ii ? (0, Fi.q)(Gi, li) : "none" === vi && (0, Fi.q)(li, Gi);
+         !gt && Nt > 0 && ("tangent" === Dt && this.liveTangent(tt, Lt), "tangent" === dt && this.liveTangent(tt, Yt)), "none" === Dt ? (0, At.r)(Yt, Lt) : "none" === dt && (0, At.r)(Lt, Yt);
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1444-L1446` → after: `L1403-L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1403-L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1403-L1405) · [Before (L1444-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1444-L1446)

```diff
-           Di = (0, Fi.A)(li.heading, Gi.heading),
-           Zi = lU(ii, Si ? (0, Fi.A)(li.heading, this.beforeAngles.heading) : 0, li.heading, Di, Pi ? (0, Fi.A)(Di, this.afterAngles.heading) : 0, Si, Pi);
-         Ui.heading = (0, Fi.x)(Zi), Ui.pitch = (0, Fi.n)(lU(ii, this.beforeAngles.pitch, li.pitch, Gi.pitch, this.afterAngles.pitch, Si, Pi))
+           Ut = (0, At.G)(Lt.heading, Yt.heading),
+           Mt = gB(tt, xt ? (0, At.G)(Lt.heading, this.beforeAngles.heading) : 0, Lt.heading, Ut, nt ? (0, At.G)(Ut, this.afterAngles.heading) : 0, xt, nt);
+         Bt.heading = (0, At.B)(Mt), Bt.pitch = (0, At.n)(gB(tt, this.beforeAngles.pitch, Lt.pitch, Yt.pitch, this.afterAngles.pitch, xt, nt))
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1458` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1417) · [Before (L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1458)

```diff
-         if (Ri.lookDirection) return (0, Fi.u)(Ri.lookDirection, ei), "aim";
+         if (St.lookDirection) return (0, At.t)(St.lookDirection, kt), "aim";
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1461` → after: `L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1420) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1461)

```diff
-           if (ii) return (0, Fi.w)(ui, ii, ei), "aim"
+           if (tt) return (0, At.x)(rt, tt, kt), "aim"
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1464` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1423) · [Before (L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1464)

```diff
-         return Wi ? ((0, Fi.q)(Wi, ei), "tangent") : "none"
+         return Nt ? ((0, At.r)(Nt, kt), "tangent") : "none"
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1471` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1430) · [Before (L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1471)

```diff
-         return Cu(Ri) > 1e-9 ? ((0, Fi.u)(Ri, ui), !0) : !(UU(Ui, ei) < Lu) && ((0, Fi.u)(RU(Ui, ei, ii.u < .5 ? ii.toTangent : ii.fromTangent, Ri), ui), !0)
+         return Rr(St) > 1e-9 ? ((0, At.t)(St, rt), !0) : !(rB(Bt, kt) < Gr) && ((0, At.t)(kB(Bt, kt, tt.u < .5 ? tt.toTangent : tt.fromTangent, St), rt), !0)
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1476` → after: `L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1435) · [Before (L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1476)

```diff
-         if (Cu(Ri) > 1e-9) return (0, Fi.u)(Ri, {
+         if (Rr(St) > 1e-9) return (0, At.t)(St, {
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1480-L1481` → after: `L1439-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1439-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1439-L1440) · [Before (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1480-L1481)

```diff
-         const Wi = null !== (ei = this.restDirectionTo(Ui, Ui + 1, ii, ui)) && void 0 !== ei ? ei : this.restDirectionTo(Ui, Ui - 1, ii, ui);
-         return Wi ? (0, Fi.u)(Wi, {
+         const Nt = null !== (kt = this.restDirectionTo(Bt, Bt + 1, tt, rt)) && void 0 !== kt ? kt : this.restDirectionTo(Bt, Bt - 1, tt, rt);
+         return Nt ? (0, At.t)(Nt, {
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1501` → after: `L1460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1460) · [Before (L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1501)

```diff
-       }(ii.lookDirection, ui.lookDirection) : (ei = ii.lookAt, Ri = ui.lookAt, "object" !== typeof ei || "object" !== typeof Ri ? ei === Ri : UU(ei, Ri) < Lu);
+       }(tt.lookDirection, rt.lookDirection) : (kt = tt.lookAt, St = rt.lookAt, "object" !== typeof kt || "object" !== typeof St ? kt === St : rB(kt, St) < Gr);
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1528` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1487) · [Before (L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1528)

```diff
-             easing: (0, Qu.r)(null !== (ui = ii.easing) && void 0 !== ui ? ui : "linear")
+             easing: (0, ir.m)(null !== (rt = tt.easing) && void 0 !== rt ? rt : "linear")
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1542-L1545` → after: `L1501-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1501-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1501-L1504) · [Before (L1542-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1542-L1545)

```diff
-             const mi = null !== ii && void 0 !== ii ? ii : WU(null !== Ui && void 0 !== Ui ? Ui : ui, ui),
-               li = null !== Ui && void 0 !== Ui ? Ui : WU(null !== ii && void 0 !== ii ? ii : ui, ui),
-               Gi = ii ? ei : Ri,
-               Ii = Ui ? Ri : ei,
+             const gt = null !== tt && void 0 !== tt ? tt : SB(null !== Bt && void 0 !== Bt ? Bt : rt, rt),
+               Lt = null !== Bt && void 0 !== Bt ? Bt : SB(null !== tt && void 0 !== tt ? tt : rt, rt),
+               Yt = tt ? kt : St,
+               Dt = Bt ? St : kt,
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1582` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1541) · [Before (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1582)

```diff
-         return Ui.index = ei, Ui.toIndex = Ri, Ui.segmentMs = Wi, Ui.u = Wi > 0 ? (0, Qu.o)((ii - ui[ei].timeMs) / Wi, ui[ei].easing) : 1, Ui.curved = this.smooth && Wi > 0, Ui.beforeIndex = this.prevNodes[ei], Ui.afterIndex = this.nextNodes[Ri], Ui.beforeMs = this.prevGaps[ei],  … [truncated]
+         return Bt.index = kt, Bt.toIndex = St, Bt.segmentMs = Nt, Bt.u = Nt > 0 ? (0, ir.l)((tt - rt[kt].timeMs) / Nt, rt[kt].easing) : 1, Bt.curved = this.smooth && Nt > 0, Bt.beforeIndex = this.prevNodes[kt], Bt.afterIndex = this.nextNodes[St], Bt.beforeMs = this.prevGaps[kt],  … [truncated]
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1596` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1555) · [Before (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1596)

```diff
-         return null !== (Ui = this.nodes[ii].keyframe.fov) && void 0 !== Ui ? Ui : ui
+         return null !== (Bt = this.nodes[tt].keyframe.fov) && void 0 !== Bt ? Bt : rt
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1601` → after: `L1560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1560) · [Before (L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1601)

```diff
-         return ei >= 0 && ei <= Ui ? ei : this.loopMs <= 0 || Ui < 2 ? -1 : ei < 0 ? Ui - 1 : 1
+         return kt >= 0 && kt <= Bt ? kt : this.loopMs <= 0 || Bt < 2 ? -1 : kt < 0 ? Bt - 1 : 1
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1609` → after: `L1568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1568) · [Before (L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1609)

```diff
-         const ei = 0 === ii ? Ui : ii;
+         const kt = 0 === tt ? Bt : tt;
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1619` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1578) · [Before (L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1619)

```diff
-         this.MS = ii, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = ui => ii.getEntityPosition(ui), this.readAimP … [truncated]
+         this.Nn = tt, this.lastFeet = new Map, this.lastAimPoints = new Map, this.lastHeadings = new Map, this.lastPitches = new Map, this.lastLookHeadings = new Map, this.readFeet = void 0, this.readAimPoint = void 0, this.readFeet = rt => tt.getEntityPosition(rt), this.readAimP … [truncated]
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1622` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1581) · [Before (L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1622)

```diff
-         return "string" !== typeof ii ? tu(ii, 3) ? ii : null : this.resolve(ii, this.readAimPoint, this.lastAimPoints)
+         return "string" !== typeof tt ? Qr(tt, 3) ? tt : null : this.resolve(tt, this.readAimPoint, this.lastAimPoints)
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1625-L1626` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1584-L1585) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1625-L1626)

```diff
-         const ui = "string" === typeof ii ? this.MS.getEntityAimPoint(ii) : ii;
-         return ui && tu(ui, 3) ? ui : null
+         const rt = "string" === typeof tt ? this.Nn.getEntityAimPoint(tt) : tt;
+         return rt && Qr(rt, 3) ? rt : null
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1632-L1633` → after: `L1591-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1591-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1591-L1592) · [Before (L1632-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1632-L1633)

```diff
-         const ui = PU(this.lastHeadings, ii, this.MS.getEntityHeading(ii));
-         return void 0 !== ui ? ui : ii === this.MS.localPlayerId ? 0 : this.heading(this.MS.localPlayerId)
+         const rt = xB(this.lastHeadings, tt, this.Nn.getEntityHeading(tt));
+         return void 0 !== rt ? rt : tt === this.Nn.localPlayerId ? 0 : this.heading(this.Nn.localPlayerId)
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1637` → after: `L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1596) · [Before (L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1637)

```diff
-         return null !== (ui = PU(this.lastPitches, ii, this.MS.getEntityPitch(ii))) && void 0 !== ui ? ui : 0
+         return null !== (rt = xB(this.lastPitches, tt, this.Nn.getEntityPitch(tt))) && void 0 !== rt ? rt : 0
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1641` → after: `L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1600) · [Before (L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1641)

```diff
-         return null !== (ui = PU(this.lastLookHeadings, ii, this.MS.getEntityLookHeading(ii))) && void 0 !== ui ? ui : this.heading(ii)
+         return null !== (rt = xB(this.lastLookHeadings, tt, this.Nn.getEntityLookHeading(tt))) && void 0 !== rt ? rt : this.heading(tt)
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1646` → after: `L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1605) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1646)

```diff
-         return ei && tu(ei, 3) ? (Ri || (Ri = [0, 0, 0], Ui.set(ii, Ri)), Ri[0] = ei[0], Ri[1] = ei[1], Ri[2] = ei[2], Ri) : Ri || (ii === this.MS.localPlayerId ? null : this.resolve(this.MS.localPlayerId, ui, Ui))
+         return kt && Qr(kt, 3) ? (St || (St = [0, 0, 0], Bt.set(tt, St)), St[0] = kt[0], St[1] = kt[1], St[2] = kt[2], St) : St || (tt === this.Nn.localPlayerId ? null : this.resolve(this.Nn.localPlayerId, rt, Bt))
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1662` → after: `L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1621) · [Before (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1662)

```diff
-           li = mi < 0 || Wi <= mi ? Wi : Wi + (mi - Wi) * Math.exp(-ei / 150);
+           Lt = gt < 0 || Nt <= gt ? Nt : Nt + (gt - Nt) * Math.exp(-kt / 150);
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1668` → after: `L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1627) · [Before (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1668)

```diff
-       aii(ii) {
+       Htt(tt) {
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1693` → after: `L1652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1652) · [Before (L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1693)

```diff
-       Number.isFinite(ii.heading) && Number.isFinite(ii.pitch) || (0, Fi.q)(ui, ii)
+       Number.isFinite(tt.heading) && Number.isFinite(tt.pitch) || (0, At.r)(rt, tt)
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1697` → after: `L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1656) · [Before (L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1697)

```diff
-       if (ui) return void(0, Fi.u)(ui, Ri);
+       if (rt) return void(0, At.t)(rt, St);
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1699` → after: `L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1658) · [Before (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1699)

```diff
-       Wi && (0, Fi.w)(ii, Wi, Ri)
+       Nt && (0, At.x)(tt, Nt, St)
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1703` → after: `L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1662) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1703)

```diff
-         this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.base = zU(ei)
+         this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.base = WB(kt)
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1708` → after: `L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1667) · [Before (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1708)

```diff
-         su(Ri.position, Ui.position), dU(Ri.position, Ri.lookDirection, null !== (ei = Ri.lookAt) && void 0 !== ei ? ei : this.MS.localPlayerId, this.targets, this.base), ui.apply(this.base, Ui), Ui.fov = Ju(Ri, this.MS)
+         Zr(St.position, Bt.position), KB(St.position, St.lookDirection, null !== (kt = St.lookAt) && void 0 !== kt ? kt : this.Nn.localPlayerId, this.targets, this.base), rt.apply(this.base, Bt), Bt.fov = er(St, this.Nn)
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1711` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1670) · [Before (L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1711)

```diff
-         ii instanceof sU && (0, Fi.q)(ii.base, this.base)
+         tt instanceof ZB && (0, At.r)(tt.base, this.base)
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1719` → after: `L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1678) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1719)

```diff
-         this.settings = ii, this.MS = ui, this.targets = Ui, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.jH = [0, 0, 0], this.started = !1, this.pull = new QU, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
+         this.settings = tt, this.Nn = rt, this.targets = Bt, this.base = void 0, this.goal = void 0, this.lastFeet = [0, 0, 0], this.foundFeet = !1, this.smoothed = [0, 0, 0], this.mF = [0, 0, 0], this.started = !1, this.pull = new iB, this.toCamera = [0, 0, 0], this.aimOrigin =  … [truncated]
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1727` → after: `L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1686) · [Before (L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1727)

```diff
-           li = null !== (Ri = mi.target) && void 0 !== Ri ? Ri : this.MS.localPlayerId,
+           Lt = null !== (St = gt.target) && void 0 !== St ? St : this.Nn.localPlayerId,
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1734-L1736` → after: `L1693-L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1693-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1693-L1695) · [Before (L1734-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1734-L1736)

```diff
-         Gi && (Si = this.foundFeet && UU(this.lastFeet, Gi) > 32 + .1 * ii, su(Gi, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (Pi = Ii ? this.targets.aimPoint(li) : null) && void 0 !== Pi ? Pi : Gi, li), vi || this.drag.orbit(this.goal, null !== (Di = this.targe … [truncated]
-         const Zi = null !== (Wi = mi.smoothMs) && void 0 !== Wi ? Wi : 0;
-         !this.started || Zi < 1 || Si ? (su(this.goal, this.smoothed), this.jH.fill(0), this.started = !0) : wu(this.smoothed, this.jH, this.goal, Zi, ii), Si && this.pull.reset(), su(this.smoothed, Ui.position);
+         Yt && (xt = this.foundFeet && rB(this.lastFeet, Yt) > 32 + .1 * tt, Zr(Yt, this.lastFeet), this.foundFeet = !0, this.placeGoal(null !== (nt = Dt ? this.targets.aimPoint(Lt) : null) && void 0 !== nt ? nt : Yt, Lt), dt || this.drag.orbit(this.goal, null !== (Ut = this.targe … [truncated]
+         const Mt = null !== (Nt = gt.smoothMs) && void 0 !== Nt ? Nt : 0;
+         !this.started || Mt < 1 || xt ? (Zr(this.goal, this.smoothed), this.mF.fill(0), this.started = !0) : Hr(this.smoothed, this.mF, this.goal, Mt, tt), xt && this.pull.reset(), Zr(this.smoothed, Bt.position);
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1748` → after: `L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1707) · [Before (L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1748)

```diff
-             Ri = (0, Fi.x)(this.eyeHeading + (0, Fi.y)(this.eyeHeading, ui) * ei),
+             St = (0, At.B)(this.eyeHeading + (0, At.F)(this.eyeHeading, rt) * kt),
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1750-L1751` → after: `L1709-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1709-L1710) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1750-L1751)

```diff
-             mi = li !== this.MS.localPlayerId && Number.isFinite(Ri) && Number.isFinite(Wi) && !Si;
-           this.eyeHeading = mi ? Ri : (0, Fi.x)(ui), this.eyePitch = mi ? Wi : Ui, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
+             gt = Lt !== this.Nn.localPlayerId && Number.isFinite(St) && Number.isFinite(Nt) && !xt;
+           this.eyeHeading = gt ? St : (0, At.B)(rt), this.eyePitch = gt ? Nt : Bt, this.base.heading = this.eyeHeading, this.base.pitch = this.eyePitch
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1754` → after: `L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1713) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1754)

```diff
-           this.eyeHeading = NaN, this.eyePitch = NaN, dU(Qi, mi.lookDirection, null !== (zi = mi.lookAt) && void 0 !== zi ? zi : li, this.targets, this.base)
+           this.eyeHeading = NaN, this.eyePitch = NaN, KB(Wt, gt.lookDirection, null !== (ft = gt.lookAt) && void 0 !== ft ? ft : Lt, this.targets, this.base)
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1756` → after: `L1715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1715) · [Before (L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1756)

```diff
-         ui.apply(vi && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Ui), Ui.fov = Ju(mi, this.MS)
+         rt.apply(dt && this.drag.turned ? this.drag.look(this.base, this.dragged) : this.base, Bt), Bt.fov = er(gt, this.Nn)
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1759` → after: `L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1718) · [Before (L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1759)

```diff
-         ii instanceof OU && bi(ii.settings.target, this.settings.target) && ((0, Fi.q)(ii.base, this.base), su(ii.goal, this.goal), su(ii.lastFeet, this.lastFeet), this.foundFeet = ii.foundFeet, su(ii.smoothed, this.smoothed), su(ii.jH, this.jH), this.started = ii.started, this.e … [truncated]
+         tt instanceof XB && et(tt.settings.target, this.settings.target) && ((0, At.r)(tt.base, this.base), Zr(tt.goal, this.goal), Zr(tt.lastFeet, this.lastFeet), this.foundFeet = tt.foundFeet, Zr(tt.smoothed, this.smoothed), Zr(tt.mF, this.mF), this.started = tt.started, this.e … [truncated]
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1762` → after: `L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1721) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1762)

```diff
-         YU(this.base, ii), this.jH.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
+         fB(this.base, tt), this.mF.fill(0), this.started = !1, this.pull.reset(), this.eyeHeading = NaN, this.eyePitch = NaN
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1774` → after: `L1733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1733) · [Before (L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1774)

```diff
-         }(this.MS, ei, mi, Wi), Wi, mi, ui);
+         }(this.Nn, kt, gt, Nt), Nt, gt, rt);
```
