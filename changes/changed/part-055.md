# Changed — Bundle Modifications Report (Part 055 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `55 / 134` (**289** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 054](part-054.md) · [Part 056 →](part-056.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/299.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/299.js` (351 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a)

#### 295. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6271-L6272` → after: `L10310-L10311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10310-L10311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10310-L10311) · [Before (L6271-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6271-L6272)

```diff
-       static CreateLathe(FF, jF, pF, HF, oF, vF, WF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureConsoleLog(VV) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(VV)
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6274-L6275` → after: `L10313-L10317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10313-L10317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10313-L10317) · [Before (L6274-L6275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6274-L6275)

```diff
-       static CreatePlane(FF, jF, pF, HF, oF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       captureBufferedConsoleLog(VV, XV, PV) {
+         !this._disposed && this._client && this._getConsoleCore().captureLog(VV, {
+           context: XV,
+           occurredAtMs: PV
+         })
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6277-L6278` → after: `L10319-L10354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10319-L10354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10319-L10354) · [Before (L6277-L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6277-L6278)

```diff
-       static CreateGround(FF, jF, pF, HF, oF, vF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _onOptOut() {
+         var VV;
+         this._stopConsoleRecorder(), null === (VV = this._consoleCore) || void 0 === VV || VV.clearQueue(), this._consoleQueue = []
+       }
+       _stopRecorderStartedByPersistedHint() {
+         this._isLogsEnabled || this._stopConsoleRecorder()
+       }
+       _startConsoleRecorder() {
+         var VV, XV = this;
+         if (this._isRecordingConsole || !(null === (VV = this._window) || void 0 === VV ? void 0 : VV.console)) return;
+         const PV = fk(this._configSource.get()).maxBufferSize;
+         let tV = !0;
+         this._consoleRecorderUnpatchers.push((() => {
+           tV = !1
+         }));
+         for (const pV of Ik) {
+ ... (20 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6280-L6281` → after: `L10356-L10418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10356-L10418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10356-L10418) · [Before (L6280-L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6280-L6281)

```diff
-       static CreateTiledGround(FF, jF, pF, HF, oF, vF, WF, tF, KF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _recordConsoleEntry(VV, XV, PV) {
+         var tV;
+         if (this._isRecordingConsole && !this._isRecordingConsoleEntry && 0 !== XV.length)
+           if (null === (tV = this._client) || void 0 === tV ? void 0 : tV.canCapture) {
+             if (PV > this._consoleBuffer.length) {
+               this._isRecordingConsoleEntry = !0;
+               try {
+                 this._consoleBuffer.push({
+                   level: VV,
+                   args: XV,
+                   occurredAtMs: Date.now(),
+                   context: this._getSdkContext()
+                 })
+               } finally {
+                 this._isRecordingConsoleEntry = !1
+               }
+ ... (47 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6283-L6284` → after: `L10420-L10421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10420-L10421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10420-L10421) · [Before (L6283-L6284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6283-L6284)

```diff
-       static CreateGroundFromHeightMap(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF, CF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       flushLogs(VV) {
+         this._client && (VV ? this._flushViaTransport(VV) : (this._core && this._core.flush().catch((VV => this._logFlushError(VV))), this._consoleCore && this._consoleCore.flush().catch((VV => this._logFlushError(VV)))))
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6286-L6287` → after: `L10423-L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10423-L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10423-L10452) · [Before (L6286-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6286-L6287)

```diff
-       static CreateTube(FF, jF, pF, HF, oF, vF, WF, tF, KF, zF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       flush() {
+         var VV = this;
+         return GP((function*() {
+           var XV, PV;
+           const tV = null === (XV = VV._core) || void 0 === XV ? void 0 : XV.flush().catch((XV => VV._logFlushError(XV))),
+             pV = null === (PV = VV._consoleCore) || void 0 === PV ? void 0 : PV.flush().catch((XV => VV._logFlushError(XV)));
+           yield tV, yield pV
+         }))()
+       }
+       _logFlushError(VV) {
+         ck(VV) || this._logger.error("PostHog logs flush failed:", VV)
+       }
+       loadIfEnabled() {
+         if (this._disposed || !this._isLogsEnabled || this._isLoaded || this._isLoading) return;
+         const VV = this._getConsoleLoader();
+         if (VV) {
+ ... (14 more added lines; see GitHub link above)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6289-L6290` → after: `L10454-L10470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10454-L10470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10454-L10470) · [Before (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6289-L6290)

```diff
-       static CreatePolyhedron(FF, jF, pF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _createHost(VV, XV) {
+         const PV = this._client;
+         return {
+           get isDisabled() {
+             return !1
+           },
+           get optedOut() {
+             return !PV.canCapture
+           },
+           getPersistedProperty: XV => XV === gP.LogsQueue ? VV() : void 0,
+           setPersistedProperty(VV, PV) {
+             VV === gP.LogsQueue && XV(null != PV ? PV : [])
+           },
+           _sendLogsBatch: VV => this._sendLogsBatch(VV),
+           getLibraryId: () => PV.library.name,
+           getLibraryVersion: () => PV.library.version
+ ... (1 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6292-L6293` → after: `L10472-L10520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10472-L10520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10472-L10520) · [Before (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6292-L6293)

```diff
-       static CreateIcoSphere(FF, jF, pF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _sendLogsBatch(VV) {
+         return new Promise((XV => {
+           if (Bg(this._consecutiveStatusZeroFailures, 3)) return void XV({
+             kind: "fatal",
+             error: Zk(void 0, "logs endpoint is unreachable, dropping batch")
+           });
+           let PV = !1;
+           const tV = VV => {
+               PV || (PV = !0, clearTimeout(pV), XV(VV))
+             },
+             pV = setTimeout((() => {
+               this._logger.warn("Logs request timed out before receiving a response"), tV({
+                 kind: "retry-later",
+                 error: Zk(void 0, "logs request timed out")
+               })
+             }), 9e4),
+ ... (33 more added lines; see GitHub link above)
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6295-L6296` → after: `L10522-L10523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10522-L10523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10522-L10523) · [Before (L6295-L6296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6295-L6296)

```diff
-       static CreateDecal(FF, jF, pF, HF, oF, vF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _trackEndpointReachability(VV, XV) {
+         (0 !== VV || XV) && (this._consecutiveStatusZeroFailures = Qg(VV, this._consecutiveStatusZeroFailures, 3, (() => this._logger.warn("Log requests are failing before receiving an HTTP response; this can happen due to network issues, CORS, browser blocking, or ad blockers. S … [truncated]
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6298-L6299` → after: `L10525-L10530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10525-L10530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10525-L10530) · [Before (L6298-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6298-L6299)

```diff
-       static CreateCapsule(FF, jF, pF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _flushViaTransport(VV) {
+         this._queue.length > 0 && this._drainQueueViaTransport(VV, this._queue, this._resolvedConfig, this._client.library.name, (VV => {
+           this._queue = VV
+         })), this._consoleQueue.length > 0 && this._drainQueueViaTransport(VV, this._consoleQueue, this._consoleResolvedConfig, gk, (VV => {
+           this._consoleQueue = VV
+         }))
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6301-L6302` → after: `L10532-L10546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10532-L10546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10532-L10546) · [Before (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6301-L6302)

```diff
-       static ExtendToGoldberg(FF) {
-         throw new Error("Import MeshBuilder to populate this function")
+       _drainQueueViaTransport(VV, XV, PV, tV, pV) {
+         if (0 === XV.length) return;
+         const fV = XV.map((VV => VV.record));
+         pV([]);
+         const IV = WI(fV, rI(PV, this._client.library.name, this._client.library.version), tV, this._client.library.version);
+         this._client.sendRequest("/i/v1/logs", {
+           method: "POST",
+           query: {
+             token: this._client.projectToken
+           },
+           body: IV,
+           compression: "best-available",
+           transport: VV,
+           timeoutMs: 6e4
+         }).catch((VV => this._logFlushError(VV)))
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6324-L6350` → after: `L10549-L10564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10549-L10564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10549-L10564) · [Before (L6324-L6350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6324-L6350)

```diff
-     let PF = !1;
- 
-     function NF() {
-       PF || (PF = !0, (0, nF.d)("BABYLON.Mesh", kF))
-     }(HF = kF.prototype).pU ?? (HF.pU = (0, BF.k)("Mesh", "pU")), (oF = kF.prototype).simplify ?? (oF.simplify = (0, BF.k)("Mesh", "simplify")), (vF = kF.prototype).thinInstanceAdd ?? (vF.thinInstanceAdd = (0, BF.k)("Mesh", "thinInstanceAdd")), (WF = kF.prototype).thinInstanceAdd … [truncated]
-   },
-   43197: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => lF
-     });
-     var HF = pF(42813),
-       oF = pF(39410),
-       vF = pF(42944),
-       WF = pF(42697),
-       tF = pF(39509),
-       KF = pF(41093),
- ... (11 more removed lines; see GitHub link above)
+     const kk = hI("[NetworkMetrics]"),
+       Lk = () => {
+         var VV;
+         return (null == yX || null === (VV = yX.performance) || void 0 === VV ? void 0 : VV.now) ? yX.performance.now() : Date.now()
+       },
+       Tk = {
+         "http:": 80,
+         "https:": 443
+       },
+       wk = new Set(["CONNECT", "DELETE", "GET", "HEAD", "OPTIONS", "PATCH", "POST", "PUT", "TRACE"]),
+       nk = (VV, XV) => {
+         var PV;
+         const tV = String(XV);
+         return {
+           method: String(VV).toUpperCase(),
+           url: (null === (PV = hg(tV)) || void 0 === PV ? void 0 : PV.href) || tV
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6352-L6395` → after: `L10566-L10628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10566-L10628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10566-L10628) · [Before (L6352-L6395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6352-L6395)

```diff
-         set(FF, jF) {
-           switch (FF.length || KF.e.Warn(`Setting vertex data kind '${jF}' with an empty array`), jF) {
-             case vF.j.PositionKind:
-               this.positions = FF;
-               break;
-             case vF.j.NormalKind:
-               this.normals = FF;
-               break;
-             case vF.j.TangentKind:
-               this.tangents = FF;
-               break;
-             case vF.j.UVKind:
-               this.uvs = FF;
-               break;
-             case vF.j.UV2Kind:
-               this.uvs2 = FF;
- ... (28 more removed lines; see GitHub link above)
+       },
+       ek = function(VV, XV, PV, tV, pV, fV) {
+         let IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         try {
+           var SV, gV;
+           const jV = pV();
+           if (!jV) return;
+           const ZV = PV || void 0,
+             cV = Lk() - tV,
+             bV = hg(XV.url);
+           if (bV && "http:" !== bV.protocol && "https:" !== bV.protocol) return;
+           const kV = {
+               url: (null == bV ? void 0 : bV.href) || XV.url,
+               method: XV.method
+             },
+             LV = YP(jV.name) ? jV.name(kV) : EP(jV.name) ? jV.name : "http.client.request.duration";
+ ... (47 more added lines; see GitHub link above)
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6397-L6398` → after: `L10630-L10666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10630-L10666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10630-L10666) · [Before (L6397-L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6397-L6398)

```diff
-         applyToMesh(FF, jF) {
-           return this._applyTo(FF, jF, !1), this
+       })) : sk,
+       Uk = (VV, XV) => {
+         var PV;
+         const tV = null == yX || null === (PV = yX.XMLHttpRequest) || void 0 === PV ? void 0 : PV.prototype;
+         if (!tV) return sk;
+         const pV = new WeakMap,
+           fV = fb(tV, "open", (VV => function() {
+             for (var XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
+             try {
+               (() => UZ.has(this))() || pV.set(this, nk(PV[0], PV[1]))
+             } catch (VV) {
+               kk.error("Failed to observe XHR open", VV)
+             }
+             return VV.apply(this, PV)
+           })),
+           IV = fb(tV, "send", (PV => function() {
+ ... (21 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6400-L6401` → after: `L10668-L10758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10668-L10758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10668-L10758) · [Before (L6400-L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6400-L6401)

```diff
-         applyToGeometry(FF, jF) {
-           return this._applyTo(FF, jF, !1), this
+       },
+       Ck = new WeakMap,
+       lk = new Set(["$comment", "$defs", "$id", "$schema", "additionalProperties", "default", "definitions", "deprecated", "description", "examples", "minProperties", "properties", "readOnly", "required", "title", "type", "writeOnly"]),
+       Ek = {
+         maxStringLength: 2048,
+         truncationSuffix: "..."
+       };
+ 
+     function Ok(VV) {
+       if (VV) return !0 === VV ? {
+         intent: !0,
+         model: !0
+       } : {
+         intent: !1 !== VV.intent,
+         model: !1 !== VV.model
+       }
+ ... (75 more added lines; see GitHub link above)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6403-L6404` → after: `L10760-L10971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10760-L10971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10760-L10971) · [Before (L6403-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6403-L6404)

```diff
-         updateMesh(FF) {
-           return this._update(FF), this
+       },
+       ak = {
+         sessionRecording: class {
+           get _config() {
+             return this._instance.config
+           }
+           get _persistence() {
+             return this._instance.persistence
+           }
+           get started() {
+             var VV;
+             return !!(null === (VV = this._lazyLoadedSessionRecording) || void 0 === VV ? void 0 : VV.isStarted)
+           }
+           get status() {
+             var VV, XV;
+             return "awaiting_config" === this._recordingStatus || "missing_config" === this._recordingStatus ? this._recordingStatus : null !== (VV = null === (XV = this._lazyLoadedSessionRecording) || void 0 === XV ? void 0 : XV.status) && void 0 !== VV ? VV : this._recordingSta … [truncated]
+ ... (196 more added lines; see GitHub link above)
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6406-L6413` → after: `L10973-L10977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10973-L10977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10973-L10977) · [Before (L6406-L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6406-L6413)

```diff
-         updateGeometry(FF) {
-           return this._update(FF), this
-         }* _applyToCoroutine(FF) {
-           let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             pF = arguments.length > 2 ? arguments[2] : void 0;
-           if (this.positions && (FF.setVerticesData(vF.j.PositionKind, this.positions, jF), pF && (yield)), this.normals && (FF.setVerticesData(vF.j.NormalKind, this.normals, jF), pF && (yield)), this.tangents && (FF.setVerticesData(vF.j.TangentKind, this.tangents, jF), pF && (yi … [truncated]
-             const HF = this.positions && this.colors.length === this.positions.length ? 3 : 4;
-             FF.setVerticesData(vF.j.ColorKind, this.colors, jF, HF), this.hasVertexAlpha && void 0 !== FF.hasVertexAlpha && (FF.hasVertexAlpha = !0), pF && (yield)
+       },
+       ik = {
+         autocapture: class extends Vb {
+           constructor(VV) {
+             super(new Xb(VV)), this.instance = VV
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6415-L6465` → after: `L10979-L11017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR10979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L10979-L11017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L10979-L11017) · [Before (L6415-L6465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6415-L6465)

```diff
-           if (this.matricesIndices && (FF.setVerticesData(vF.j.MatricesIndicesKind, this.matricesIndices, jF), pF && (yield)), this.matricesWeights && (FF.setVerticesData(vF.j.MatricesWeightsKind, this.matricesWeights, jF), pF && (yield)), this.matricesIndicesExtra && (FF.setVert … [truncated]
-             const jF = FF;
-             jF.hY = [];
-             for (const FF of this.materialInfos) new gF.e(FF.materialIndex, FF.verticesStart, FF.verticesCount, FF.indexStart, FF.indexCount, jF)
-           }
-           return this
-         }
-         _update(FF, jF, pF) {
-           return this.positions && FF.updateVerticesData(vF.j.PositionKind, this.positions, jF, pF), this.normals && FF.updateVerticesData(vF.j.NormalKind, this.normals, jF, pF), this.tangents && FF.updateVerticesData(vF.j.TangentKind, this.tangents, jF, pF), this.uvs && FF.updat … [truncated]
-         }
-         static _TransformVector3Coordinates(FF, jF) {
-           let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-             HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FF.length;
-           const vF = oF.m.wl[0],
-             WF = oF.m.wl[1];
-           for (let tF = pF; tF < pF + HF; tF += 3) oF.q.FromArrayToRef(FF, tF, vF), oF.q.TransformCoordinatesToRef(vF, jF, WF), FF[tF] = WF.x, FF[tF + 1] = WF.y, FF[tF + 2] = WF.z
- ... (35 more removed lines; see GitHub link above)
+         },
+         historyAutocapture: class {
+           constructor(VV) {
+             this._isFlushingPageview = !1, this._instance = VV, this._lastLocation = this._getCurrentLocation()
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get isEnabled() {
+             const VV = this._getCaptureOptions();
+             return !!(VV.path || VV.search || this._shouldCaptureHashChanges(VV))
+           }
+           startIfEnabled() {
+             this.isEnabled && (oI.info("History API monitoring enabled, starting..."), this.monitorHistoryChanges())
+           }
+           startIfEnabledOrStop() {
+ ... (23 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6470-L6512` → after: `L11020-L11042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11020-L11042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11020-L11042) · [Before (L6470-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6470-L6512)

```diff
-           return jF
-         }
-         merge(FF) {
-           let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             HF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-             oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-           const vF = Array.isArray(FF) ? FF.map((FF => ({
-             vertexData: FF
-           }))) : [{
-             vertexData: FF
-           }];
-           return (0, CF.k)(this._mergeCoroutine(void 0, vF, jF, !1, pF, HF, oF))
-         }* _mergeCoroutine(jF, pF) {
-           let HF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-             oF = arguments.length > 3 ? arguments[3] : void 0,
- ... (27 more removed lines; see GitHub link above)
+           _getCaptureOptions() {
+             const VV = this._instance.config.capture_pageview;
+             return "history_change" === VV ? {
+               path: !0
+             } : UP(VV) ? VV : {}
+           }
+           _shouldCaptureHashChanges() {
+             return !!(arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._getCaptureOptions()).hash && !this._instance.config.disable_capture_url_hashes
+           }
+           _hasLocationChanged(VV) {
+             const XV = this._getCaptureOptions(),
+               PV = this._lastLocation;
+             return !(!PV || !(XV.path && VV.pathname !== PV.pathname || XV.search && VV.search !== PV.search || this._shouldCaptureHashChanges(XV) && VV.hash !== PV.hash))
+           }
+           _capturePageview(VV) {
+             let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (7 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6514-L6524` → after: `L11044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11044) · [Before (L6514-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6514-L6524)

```diff
-             tF.sort(((FF, jF) => {
-               const pF = FF.vertexData.materialInfos ? FF.vertexData.materialInfos[0].materialIndex : 0,
-                 HF = jF.vertexData.materialInfos ? jF.vertexData.materialInfos[0].materialIndex : 0;
-               return pF > HF ? 1 : pF === HF ? 0 : -1
-             }));
-             for (const jF of tF) {
-               const pF = jF.vertexData;
-               if (FF = pF.materialInfos ? pF.materialInfos[0].materialIndex : 0, WF && WF.materialIndex === FF) WF.indexCount += pF.indices.length, WF.verticesCount += pF.positions.length / 3;
-               else {
-                 const jF = new iF;
-                 jF.materialIndex = FF, jF.indexStart = HF, jF.indexCount = pF.indices.length, jF.verticesStart = oF, jF.verticesCount = pF.positions.length / 3, vF.push(jF), WF = jF
+                 XV ? (this._pendingPageview = PV, Promise.resolve().then((() => this._flushPendingPageview()))) : PV()
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6526` → after: `L11046-L11048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11046-L11048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11046-L11048) · [Before (L6526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6526)

```diff
-               HF += pF.indices.length, oF += pF.positions.length / 3
+               this._lastLocation = PV
+             } catch (XV) {
+               oI.error(`Error capturing ${VV} pageview`, XV)
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6528-L6539` → after: `L11050-L11064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11050-L11064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11050-L11064) · [Before (L6528-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6528-L6539)

```diff
-             const KF = tF.splice(0, 1)[0];
-             CF = KF.vertexData, jF = KF.transform, zF = tF.map((FF => FF.vertexData)), pF = tF, this.materialInfos = vF
-           }
-           const qF = zF.reduce(((FF, jF) => FF + (jF.indices?.length ?? 0)), CF.indices?.length ?? 0);
-           let gF = WF || zF.some((FF => FF.indices === CF.indices)) ? CF.indices?.slice() : CF.indices;
-           if (qF > 0) {
-             let vF = gF?.length ?? 0;
-             if (gF || (gF = new Array(qF)), gF.length !== qF) {
-               if (Array.isArray(gF)) gF.length = qF;
-               else {
-                 const FF = HF || gF instanceof Uint32Array ? new Uint32Array(qF) : new Uint16Array(qF);
-                 FF.set(gF), gF = FF
+           }
+           _isUrlChanging(VV) {
+             var XV, PV;
+             return !(KP(VV) || !yX) && (null === (XV = hg(String(VV))) || void 0 === XV ? void 0 : XV.href) !== (null === (PV = yX.location) || void 0 === PV ? void 0 : PV.href)
+           }
+           _flushPendingPageview() {
+             const VV = this._pendingPageview;
+             if (VV) {
+               this._pendingPageview = void 0, this._isFlushingPageview = !0;
+               try {
+                 VV()
+               } catch (VV) {
+                 oI.error("Error capturing deferred pageview", VV)
+               } finally {
+                 this._isFlushingPageview = !1
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6541` → after: `L11066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11066) · [Before (L6541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6541)

```diff
-               jF && jF.determinant() < 0 && FF._FlipFaces(gF, 0, vF)
+               this._lastLocation = this._getCurrentLocation()
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6554-L6575` → after: `L11069-L11075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11069-L11075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11069-L11075) · [Before (L6554-L6575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6554-L6575)

```diff
-           return this.indices = gF, this.positions = FF._MergeElement(vF.j.PositionKind, CF.positions, jF, pF.map((FF => [FF.vertexData.positions, FF.transform]))), oF && (yield), CF.normals && (this.normals = FF._MergeElement(vF.j.NormalKind, CF.normals, jF, pF.map((FF => [FF.ve … [truncated]
-         }
-         static _MergeElement(jF, pF, HF, oF) {
-           const WF = oF.filter((FF => null !== FF[0] && void 0 !== FF[0]));
-           if (!pF && 0 == WF.length) return pF;
-           if (!pF) return this._MergeElement(jF, WF[0][0], WF[0][1], WF.slice(1));
-           const tF = WF.reduce(((FF, jF) => FF + jF[0].length), pF.length),
-             KF = jF === vF.j.PositionKind ? FF._TransformVector3Coordinates : jF === vF.j.NormalKind ? FF._TransformVector3Normals : jF === vF.j.TangentKind ? FF._TransformVector4Normals : () => {};
-           if (pF instanceof Float32Array) {
-             const FF = new Float32Array(tF);
-             FF.set(pF), HF && KF(FF, HF, 0, pF.length);
-             let jF = pF.length;
-             for (const [pF, HF] of WF) FF.set(pF, jF), HF && KF(FF, HF, jF, pF.length), jF += pF.length;
-             return FF
-           } {
-             const FF = new Array(tF);
- ... (6 more removed lines; see GitHub link above)
+           _setupPopstateListener() {
+             if (this._popstateListener) return;
+             const VV = () => {
+               this._capturePageview("popstate")
+             };
+             HI(yX, "popstate", VV), this._popstateListener = () => {
+               yX && yX.removeEventListener("popstate", VV)
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6579-L6590` → after: `L11078-L11081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11078-L11081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11078-L11081) · [Before (L6579-L6590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6579-L6590)

```diff
-         }
-         _validate() {
-           if (!this.positions) throw new qF.i("Positions are required", qF.g.MeshInvalidPositionsError);
-           const FF = (FF, jF) => {
-               const pF = (0, vF.g)(FF);
-               if (jF.length % pF !== 0) throw new Error("The " + FF + "s array count must be a multiple of " + pF);
-               return jF.length / pF
-             },
-             jF = FF(vF.j.PositionKind, this.positions),
-             pF = (pF, HF) => {
-               const oF = FF(pF, HF);
-               if (oF !== jF) throw new Error("The " + pF + "s element count (" + oF + ") does not match the positions count (" + jF + ")")
+           _setupHashchangeListener() {
+             if (this._hashchangeListener) return;
+             const VV = () => {
+               this._capturePageview("hashchange")
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6592-L6610` → after: `L11083-L11084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11083-L11084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11083-L11084) · [Before (L6592-L6610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6592-L6610)

```diff
-           this.normals && pF(vF.j.NormalKind, this.normals), this.tangents && pF(vF.j.TangentKind, this.tangents), this.uvs && pF(vF.j.UVKind, this.uvs), this.uvs2 && pF(vF.j.UV2Kind, this.uvs2), this.uvs3 && pF(vF.j.UV3Kind, this.uvs3), this.uvs4 && pF(vF.j.UV4Kind, this.uvs4),  … [truncated]
-         }
-         clone() {
-           const jF = this.serialize();
-           return FF.Parse(jF)
-         }
-         serialize() {
-           const FF = {};
-           if (this.positions && (FF.positions = Array.from(this.positions)), this.normals && (FF.normals = Array.from(this.normals)), this.tangents && (FF.tangents = Array.from(this.tangents)), this.uvs && (FF.uvs = Array.from(this.uvs)), this.uvs2 && (FF.uvs2 = Array.from(this.u … [truncated]
-             FF.materialInfos = [];
-             for (const jF of this.materialInfos) {
-               const pF = {
-                 indexStart: jF.indexStart,
-                 indexCount: jF.indexCount,
-                 materialIndex: jF.materialIndex,
-                 verticesStart: jF.verticesStart,
- ... (3 more removed lines; see GitHub link above)
+             HI(yX, "hashchange", VV), this._hashchangeListener = () => {
+               yX && yX.removeEventListener("hashchange", VV)
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6613-L6630` → after: `L11087-L11109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11087-L11109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11087-L11109) · [Before (L6613-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6613-L6630)

```diff
-           return FF
-         }
-         static ExtractFromMesh(jF, pF, HF) {
-           return FF._ExtractFrom(jF, pF, HF)
-         }
-         static ExtractFromGeometry(jF, pF, HF) {
-           return FF._ExtractFrom(jF, pF, HF)
-         }
-         static _ExtractFrom(jF, pF, HF) {
-           const oF = new FF;
-           if (jF.isVerticesDataPresent(vF.j.PositionKind) && (oF.positions = jF.getVerticesData(vF.j.PositionKind, pF, HF)), jF.isVerticesDataPresent(vF.j.NormalKind) && (oF.normals = jF.getVerticesData(vF.j.NormalKind, pF, HF)), jF.isVerticesDataPresent(vF.j.TangentKind) && (oF. … [truncated]
-             const FF = jF.geometry || jF,
-               WF = FF.getVertexBuffer(vF.j.ColorKind),
-               tF = FF.getVerticesData(vF.j.ColorKind, pF, HF);
-             if (3 === WF.getSize()) {
-               const FF = new Float32Array(4 * tF.length / 3);
- ... (2 more removed lines; see GitHub link above)
+         },
+         heatmaps: class {
+           get _config() {
+             return this.instance.config
+           }
+           constructor(VV) {
+             var XV;
+             this._enabledServerSide = !1, this._initialized = !1, this._flushInterval = null, this.instance = VV, this._enabledServerSide = !!(null === (XV = this.instance.persistence) || void 0 === XV ? void 0 : XV.props[uV]), this.rageclicks = new Ac(VV.config.rageclick)
+           }
+           initialize() {
+             this.startIfEnabled()
+           }
+           get flushIntervalMilliseconds() {
+             let VV = 5e3;
+             return UP(this._config.capture_heatmaps) && this._config.capture_heatmaps.flush_interval_milliseconds && (VV = this._config.capture_heatmaps.flush_interval_milliseconds), VV
+           }
+ ... (7 more added lines; see GitHub link above)
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6632-L6633` → after: `L11111-L11112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11111-L11112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11111-L11112) · [Before (L6632-L6633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6632-L6633)

```diff
-               if (4 !== WF.getSize()) throw new Error(`Unexpected number of color components: ${WF.getSize()}`);
-               oF.colors = tF
+               var VV;
+               clearInterval(null !== (VV = this._flushInterval) && void 0 !== VV ? VV : void 0), this._removeListeners(), this.getAndClearBuffer()
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6636-L6733` → after: `L11115-L11173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11115-L11173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11115-L11173) · [Before (L6636-L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6636-L6733)

```diff
-           return jF.isVerticesDataPresent(vF.j.MatricesIndicesKind) && (oF.matricesIndices = jF.getVerticesData(vF.j.MatricesIndicesKind, pF, HF)), jF.isVerticesDataPresent(vF.j.MatricesWeightsKind) && (oF.matricesWeights = jF.getVerticesData(vF.j.MatricesWeightsKind, pF, HF)), j … [truncated]
-         }
-         static CreateRibbon(FF) {
-           throw (0, WF.l)("ribbonBuilder")
-         }
-         static CreateBox(FF) {
-           throw (0, WF.l)("boxBuilder")
-         }
-         static CreateTiledBox(FF) {
-           throw (0, WF.l)("tiledBoxBuilder")
-         }
-         static CreateTiledPlane(FF) {
-           throw (0, WF.l)("tiledPlaneBuilder")
-         }
-         static CreateSphere(FF) {
-           throw (0, WF.l)("sphereBuilder")
- ... (82 more removed lines; see GitHub link above)
+           onRemoteConfig(VV) {
+             if (!VV.ok) return;
+             const XV = VV.config;
+             if (!("heatmaps" in XV)) return;
+             const PV = !!XV.heatmaps;
+             this.instance.persistence && this.instance.persistence.register({
+               [uV]: PV
+             }), this._enabledServerSide = PV, this.startIfEnabled()
+           }
+           getAndClearBuffer() {
+             const VV = this._buffer;
+             return this._buffer = void 0, VV
+           }
+           _onDeadClick(VV) {
+             nb(VV.originalEvent) && this._onClick(VV.originalEvent, "deadclick")
+           }
+ ... (43 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6737` → after: `L11176-L11342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11176-L11342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11176-L11342) · [Before (L6737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6737)

```diff
-           for (vF = 0; vF < pF.length / 3; vF++) gF = pF[3 * vF], iF = pF[3 * vF + 1], lF = pF[3 * vF + 2], sF = Math.sqrt(gF * gF + iF * iF + lF * lF), sF = 0 === sF ? 1 : sF, gF /= sF, iF /= sF, lF /= sF, pF[3 * vF] = gF, pF[3 * vF + 1] = iF, pF[3 * vF + 2] = lF
+           _onClick(VV) {
+             let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "click";
+             var PV;
+             if (dS(VV.target) || !nb(VV)) return;
+             const tV = this._getProperties(VV, XV);
+             (null === (PV = this.rageclicks) || void 0 === PV ? void 0 : PV.isRageClick(VV.clientX, VV.clientY, (new Date).getTime())) && pg(hS(VV), this.instance.config.rageclick) && this._capture(sp(sp({}, tV), {}, {
+               type: "rageclick"
+             })), this._capture(tV)
+           }
+           _onMouseMove(VV) {
+             !dS(VV.target) && nb(VV) && (clearTimeout(this._mouseMoveTimeout), this._mouseMoveTimeout = setTimeout((() => {
+               this._capture(this._getProperties(VV, "mousemove"))
+             }), 500))
+           }
+           _capture(VV) {
+             if (!yX) return;
+ ... (151 more added lines; see GitHub link above)
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6739-L6749` → after: `L11344-L11358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11344-L11358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11344-L11358) · [Before (L6739-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6739-L6749)

```diff
-         static _ComputeSides(jF, pF, HF, vF, WF, tF, KF) {
-           const zF = HF.length,
-             CF = vF.length;
-           let qF, gF;
-           switch (jF = jF || FF.DEFAULTSIDE) {
-             case FF.FRONTSIDE:
-               break;
-             case FF.BACKSIDE:
-               for (qF = 0; qF < zF; qF += 3) {
-                 const FF = HF[qF];
-                 HF[qF] = HF[qF + 2], HF[qF + 2] = FF
+       },
+       zk = {
+         exceptionObserver: class {
+           constructor(VV) {
+             var XV;
+             this._startCapturing = () => {
+               var VV;
+               if (!yX || !this.isEnabled || !(null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.errorWrappingFunctions)) return;
+               const XV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapOnError,
+                 PV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapUnhandledRejection,
+                 tV = SP.__PosthogExtensions__.errorWrappingFunctions.wrapConsoleError;
+               try {
+                 !this._unwrapOnError && this._config.capture_unhandled_errors && (this._unwrapOnError = XV(this.captureException.bind(this))), !this._unwrapUnhandledRejection && this._config.capture_unhandled_rejections && (this._unwrapUnhandledRejection = PV(this.captureExceptio … [truncated]
+               } catch (VV) {
+                 Pb.error("failed to start", VV), this._stopCapturing()
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6751-L6763` → after: `L11360-L11538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11360-L11538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11360-L11538) · [Before (L6751-L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6751-L6763)

```diff
-               for (gF = 0; gF < CF; gF++) vF[gF] = -vF[gF];
-               break;
-             case FF.DOUBLESIDE: {
-               const FF = pF.length,
-                 jF = FF / 3;
-               for (let HF = 0; HF < FF; HF++) pF[FF + HF] = pF[HF];
-               for (qF = 0; qF < zF; qF += 3) HF[qF + zF] = HF[qF + 2] + jF, HF[qF + 1 + zF] = HF[qF + 1] + jF, HF[qF + 2 + zF] = HF[qF] + jF;
-               for (gF = 0; gF < CF; gF++) vF[CF + gF] = -vF[gF];
-               const iF = WF.length;
-               let lF;
-               for (lF = 0; lF < iF; lF++) WF[lF + iF] = WF[lF];
-               for (tF = tF || new oF.r(0, 0, 1, 1), KF = KF || new oF.r(0, 0, 1, 1), lF = 0, qF = 0; qF < iF / 2; qF++) WF[lF] = tF.x + (tF.z - tF.x) * WF[lF], WF[lF + 1] = tF.y + (tF.w - tF.y) * WF[lF + 1], WF[lF + iF] = KF.x + (KF.z - KF.x) * WF[lF + iF], WF[lF + iF + 1] = KF.y … [truncated]
-               break
+             }, this._instance = VV, this._remoteEnabled = !!(null === (XV = this._instance.persistence) || void 0 === XV ? void 0 : XV.props[vV]), this._rateLimiter = new AP(sp(sp({}, function() {
+               let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
+               var XV, PV, tV, pV;
+               return {
+                 refillRate: null !== (XV = null !== (PV = VV.exceptionRateLimiterRefillRate) && void 0 !== PV ? PV : VV.__exceptionRateLimiterRefillRate) && void 0 !== XV ? XV : 1,
+                 bucketSize: null !== (tV = null !== (pV = VV.exceptionRateLimiterBucketSize) && void 0 !== pV ? pV : VV.__exceptionRateLimiterBucketSize) && void 0 !== tV ? tV : 10
+               }
+             }(this._instance.config.error_tracking)), {}, {
+               refillInterval: 1e4,
+               _logger: Pb
+             })), this._config = this._requiredConfig(), this.startIfEnabledOrStop()
+           }
+           _requiredConfig() {
+             const VV = this._instance.config.capture_exceptions;
+             let XV = {
+               capture_unhandled_errors: !1,
+ ... (163 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6766-L6800` → after: `L11541-L11580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11541-L11580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11541-L11580) · [Before (L6766-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6766-L6800)

```diff
-         }
-         static Parse(jF) {
-           const pF = new FF,
-             HF = jF.positions;
-           HF && pF.set(HF, vF.j.PositionKind);
-           const oF = jF.normals;
-           oF && pF.set(oF, vF.j.NormalKind);
-           const WF = jF.tangents;
-           WF && pF.set(WF, vF.j.TangentKind);
-           const KF = jF.uvs;
-           KF && pF.set(KF, vF.j.UVKind);
-           const zF = jF.uvs2;
-           zF && pF.set(zF, vF.j.UV2Kind);
-           const CF = jF.uvs3;
-           CF && pF.set(CF, vF.j.UV3Kind);
-           const qF = jF.uvs4;
- ... (19 more removed lines; see GitHub link above)
+           sendExceptionEvent(VV) {
+             try {
+               const XV = VV.$exception_list;
+               if (this._isExceptionList(XV)) {
+                 if (this._matchesSuppressionRule(XV)) return this._addDroppedExceptionStep("Exception dropped: matched a suppression rule"), void yb.info("Skipping exception capture because a suppression rule matched");
+                 if (!this._captureExtensionExceptions && this._isExtensionException(XV)) return this._addDroppedExceptionStep("Exception dropped: thrown by a browser extension"), void yb.info("Skipping exception capture because it was thrown by an extension");
+                 if (!this._captureExtensionExceptions && this._isInjectedBrowserScriptException(XV)) return this._addDroppedExceptionStep("Exception dropped: thrown by an injected browser script"), void yb.info("Skipping exception capture because it was thrown by an injected brow … [truncated]
+                 if (!this._instance.config.error_tracking.__capturePostHogExceptions && this._isPostHogException(XV)) return this._addDroppedExceptionStep("Exception dropped: thrown by the PostHog SDK"), void yb.info("Skipping exception capture because it was thrown by the PostHo … [truncated]
+               }
+               const PV = this._exceptionStepsConfig.enabled && KP(VV.$exception_steps) ? this._addBufferedExceptionSteps(VV) : VV,
+                 tV = function() {
+                   if ("u" > typeof process) {
+                     var VV;
+                     const XV = null === (VV = {
+                       NODE_ENV: "production",
+                       PUBLIC_URL: "",
+ ... (24 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6803` → after: `L11583-L11688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11583-L11688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11583-L11688) · [Before (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6803)

```diff
-           return pF
+           _addBufferedExceptionSteps(VV) {
+             try {
+               const XV = this._exceptionStepsBuffer.getAttachable();
+               return 0 === XV.length ? VV : sp(sp({}, VV), {}, {
+                 $exception_steps: XV
+               })
+             } catch (pV) {
+               return yb.error("Failed to read buffered exception steps. Capturing exception without steps.", pV), VV
+             }
+           }
+           _addDroppedExceptionStep(VV) {
+             this._exceptionStepsConfig.enabled && this._exceptionStepsBuffer.add({
+               [Sf]: VV,
+               [gf]: (new Date).toISOString()
+             })
+           }
+ ... (90 more added lines; see GitHub link above)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L6938-L7013` → after: `L11691-L11710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11691-L11710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11691-L11710) · [Before (L6938-L7013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L6938-L7013)

```diff
-       enumerable: !0,
-       configurable: !0
-     }), WF.b.prototype._thinInstanceCreateMatrixBuffer = function(FF, jF) {
-       let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-       const HF = new tF.b(this.Gl(), jF, !pF, 16, !1, !0);
-       for (let oF = 0; oF < 4; oF++) this.setVerticesBuffer(HF.createVertexBuffer(FF + oF, 4 * oF, 4));
-       return HF
-     }, WF.b.prototype.wjF = function(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         HF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-       if (pF = pF || 16, "matrix" === FF) this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = null, this._thinInstanceDataStorage.matrixBufferSize = jF ? jF.length : 32 * pF, this._thinInstanceDataStorage.matrixData = jF, this._thin … [truncated]
-       else if ("previousMatrix" === FF) this._thinInstanceDataStorage.previousMatrixBuffer?.dispose(), this._thinInstanceDataStorage.previousMatrixBuffer = null, this._thinInstanceDataStorage.previousMatrixData = jF, null !== jF && (this._thinInstanceDataStorage.previousMatrixBuf … [truncated]
-       else if ("splatIndex" === FF && jF) {
-         this._thinInstanceInitializeUserStorage(), this._thinInstanceDataStorage.instancesCount = jF.length / pF, this._userThinInstanceBuffersStorage.data[FF] = jF, this._userThinInstanceBuffersStorage.strides[FF] = pF, this._userThinInstanceBuffersStorage.sizes[FF] = jF.length;
-         const HF = new tF.b(this.Gl(), jF, !0, 16, !1, !0);
-         this._thinInstanceDataStorage.matrixBuffer = HF;
- ... (60 more removed lines; see GitHub link above)
+       uk = sp({
+         productTours: class {
+           get _persistence() {
+             return this._instance.persistence
+           }
+           constructor(VV) {
+             this._productTourManager = null, this._cachedTours = null, this._instance = VV
+           }
+           initialize() {
+             this.loadIfEnabled()
+           }
+           onRemoteConfig(VV) {
+             if (!VV.ok) return;
+             const XV = VV.config;
+             if ("productTours" in XV) {
+               var PV, tV;
+ ... (4 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7015-L7348` → after: `L11712-L11806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11712-L11806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11712-L11806) · [Before (L7015-L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7015-L7348)

```diff
-             return !(!isFinite(JF.x) || !isFinite(DF.x)) && (FF.KU().reConstruct(DF, hF), FF.rawBoundingInfo = new vF.d(JF, RF), function(FF, jF) {
-               FF.length = 0;
-               for (let pF = 0; pF < jF.boundingBox.vectors.length; ++pF) FF.push(jF.boundingBox.vectors[pF].clone())
-             }(jF, FF.rawBoundingInfo), FF._updateBoundingInfo(), !0)
-           }(this, WF, pF)) return;
-         oF && this.bakedVertexAnimationManager?.isEnabled && zF(this) ? this.refreshBoundingInfo({
-           applySkeleton: jF,
-           applyMorph: pF,
-           applyBakedVertexAnimation: !0,
-           updatePositionsArray: !1
-         }) : this.refreshBoundingInfo(jF, pF);
-         const FF = this.KU();
-         this.rawBoundingInfo = new vF.d(FF.minimum, FF.maximum)
-       }
-       const lF = this.KU(),
-         sF = this._thinInstanceDataStorage.matrixData;
- ... (318 more removed lines; see GitHub link above)
+           }
+           loadIfEnabled() {
+             !this._productTourManager && sb(this._instance) && this._loadScript((() => this._startProductTours()))
+           }
+           _loadScript(VV) {
+             var XV, PV, tV;
+             (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.generateProductTours) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "product-tours … [truncated]
+               XV ? eb.error("Could not load product tours script", XV) : VV()
+             }))
+           }
+           _startProductTours() {
+             var VV;
+             !this._productTourManager && (null === (VV = SP.__PosthogExtensions__) || void 0 === VV ? void 0 : VV.generateProductTours) && (this._productTourManager = SP.__PosthogExtensions__.generateProductTours(this._instance, !0))
+           }
+           getProductTours(VV) {
+             let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+ ... (79 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7350-L7356` → after: `L11808-L11831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11808-L11831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11808-L11831) · [Before (L7350-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7350-L7356)

```diff
-         rotate(jF, pF, HF) {
-           let oF;
-           if (jF.normalize(), this.rotationQuaternion || (this.rotationQuaternion = this.rotation.toQuaternion(), this.rotation.OjF(0)), HF && 0 !== HF) {
-             if (this.parent) {
-               const FF = this.parent.getWorldMatrix(),
-                 HF = qF.m.Matrix[0];
-               FF.invertToRef(HF), jF = qF.q.TransformNormal(jF, HF), FF.determinant() < 0 && (pF *= -1)
+       }, dk),
+       vk = {
+         siteApps: class {
+           constructor(VV) {
+             this._instance = VV, this._siteAppElementPatchCount = 0, this._bufferedInvocations = [], this.apps = {}
+           }
+           get isEnabled() {
+             return !!this._instance.config.opt_in_site_apps
+           }
+           _eventCollector(VV, XV) {
+             if (!XV) return;
+             const PV = this.globalsForEvent(XV);
+             this._bufferedInvocations.push(PV), this._bufferedInvocations.length > 1e3 && (this._bufferedInvocations = this._bufferedInvocations.slice(10))
+           }
+           get siteAppLoaders() {
+             var VV;
+ ... (8 more added lines; see GitHub link above)
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7381-L7413` → after: `L11834-L11862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11834-L11862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11834-L11862) · [Before (L7381-L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7381-L7413)

```diff
-           return this
-         }
-         addRotation(FF, jF, pF) {
-           let HF;
-           this.rotationQuaternion ? HF = this.rotationQuaternion : (HF = qF.m.Quaternion[1], qF.f.RotationYawPitchRollToRef(this.rotation.y, this.rotation.x, this.rotation.z, HF));
-           const oF = qF.m.Quaternion[0];
-           return qF.f.RotationYawPitchRollToRef(jF, FF, pF, oF), HF.multiplyInPlace(oF), this.rotationQuaternion || HF.toEulerAnglesToRef(this.rotation), this
-         }
-         _getEffectiveParent() {
-           return this.parent
-         }
-         isWorldMatrixCameraDependent() {
-           return this._infiniteDistance && !this.parent || this._billboardMode !== FF.BILLBOARDMODE_NONE
-         }
-         computeWorldMatrix() {
-           let jF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
- ... (17 more removed lines; see GitHub link above)
+           globalsForEvent(VV) {
+             var XV, PV, tV, pV, fV, IV, SV;
+             if (!VV) throw new Error("Event payload is required");
+             const gV = {},
+               jV = this._instance.get_property("$groups") || [],
+               ZV = this._instance.get_property("$stored_group_properties") || {};
+             for (const [kV, LV] of Object.entries(ZV)) gV[kV] = {
+               id: jV[kV],
+               type: kV,
+               properties: LV
+             };
+             const {
+               $set_once: cV,
+               $set: bV
+             } = VV;
+             return {
+ ... (13 more added lines; see GitHub link above)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7415-L7478` → after: `L11864-L11933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11864-L11933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11864-L11933) · [Before (L7415-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7415-L7478)

```diff
-           } else tF = FF._TmpRotation, qF.f.RotationYawPitchRollToRef(this._rotation.y, this._rotation.x, this._rotation.z, tF);
-           if (this._usePivotMatrix) {
-             const FF = qF.m.Matrix[1];
-             qF.e.ScalingToRef(WF.x, WF.y, WF.z, FF);
-             const jF = qF.m.Matrix[0];
-             tF.toRotationMatrix(jF), this._pivotMatrix.multiplyToRef(FF, qF.m.Matrix[4]), qF.m.Matrix[4].multiplyToRef(jF, this._localMatrix), this._postMultiplyPivotMatrix && this._localMatrix.multiplyToRef(this._pivotMatrixInverse, this._localMatrix), this._localMatrix.addTrans … [truncated]
-           } else qF.e.ComposeToRef(WF, tF, KF, this._localMatrix);
-           if (vF && vF.getWorldMatrix) {
-             if (jF && vF.computeWorldMatrix(jF), this.billboardMode) {
-               if (this._transformToBoneReferal) {
-                 const FF = this.parent;
-                 FF.getSkeleton().prepare(), FF.getFinalMatrix().multiplyToRef(this._transformToBoneReferal.getWorldMatrix(), qF.m.Matrix[7])
-               } else qF.m.Matrix[7].wT(vF.getWorldMatrix());
-               const jF = qF.m.wl[5],
-                 pF = qF.m.wl[6],
-                 HF = qF.m.Quaternion[0];
- ... (48 more removed lines; see GitHub link above)
+           }
+           _prepareElementForSiteApp(VV) {
+             var XV;
+             const PV = null === (XV = VV.tagName) || void 0 === XV ? void 0 : XV.toLowerCase();
+             return "style" === PV && this._instance.config.prepare_external_dependency_stylesheet ? this._instance.config.prepare_external_dependency_stylesheet(VV) || (Ub.error("prepare_external_dependency_stylesheet returned null"), null) : "script" === PV && this._instance.con … [truncated]
+           }
+           _patchSiteAppElementInsertionMethods() {
+             var VV, XV, PV, tV, pV, fV, IV, SV;
+             if (!this._instance.config.prepare_external_dependency_stylesheet && !this._instance.config.prepare_external_dependency_script) return () => {};
+             const gV = null == mX ? void 0 : mX.defaultView,
+               jV = null == gV || null === (VV = gV.Node) || void 0 === VV ? void 0 : VV.prototype;
+             if (!gV || !jV) return () => {};
+             if (this._siteAppElementPatchCount++, this._restoreSiteAppElementPatches) return this._releaseSiteAppElementPatches();
+             const ZV = [],
+               cV = this,
+               bV = new WeakSet,
+ ... (54 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7481-L7504` → after: `L11936-L11943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11936-L11943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11936-L11943) · [Before (L7481-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7481-L7504)

```diff
-           this.Xq.FpF(1, 1, 1), this.position.FpF(0, 0, 0), this.rotation.FpF(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = qF.f.Identity()), this._worldMatrix = qF.e.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(FF) {
-           return this.onAfterWorldMatrixUpdateObservable.add(FF), this
-         }
-         unregisterAfterWorldMatrixUpdate(FF) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(FF), this
-         }
-         getPositionInCameraSpace() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return FF || (FF = this.TE().activeCamera), qF.q.TransformCoordinates(this.getAbsolutePosition(), FF.getViewMatrix())
-         }
-         getDistanceToCamera() {
-           let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return FF || (FF = this.TE().activeCamera), this.getAbsolutePosition().subtract(FF.globalPosition).length()
- ... (8 more removed lines; see GitHub link above)
+           _runWithPreparedSiteAppElements(VV) {
+             let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+             const PV = this._patchSiteAppElementInsertionMethods();
+             try {
+               const tV = VV(PV);
+               return XV && PV(), tV
+             } catch (VV) {
+               throw PV(), VV
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7507` → after: `L11946-L12017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR11946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L11946-L12017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L11946-L12017) · [Before (L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7507)

```diff
-           return oF
+           setupSiteApp(VV) {
+             const XV = this.apps[VV.id],
+               PV = () => {
+                 var PV;
+                 !XV.errored && this._bufferedInvocations.length && (Ub.info(`Processing ${this._bufferedInvocations.length} events for site app with id ${VV.id}`), this._bufferedInvocations.forEach((VV => this._runWithPreparedSiteAppElements((() => {
+                   var PV;
+                   return null === (PV = XV.processEvent) || void 0 === PV ? void 0 : PV.call(XV, VV)
+                 })))), XV.processedBuffer = !0), Object.values(this.apps).every((VV => VV.processedBuffer || VV.errored)) && (null === (PV = this._stopBuffering) || void 0 === PV || PV.call(this))
+               };
+             let tV = !1;
+             const pV = pV => {
+               XV.errored = !pV, XV.loaded = !0, Ub.info(`Site app with id ${VV.id} ${pV?"loaded":"errored"}`), tV && PV()
+             };
+             try {
+               const {
+                 processEvent: PV
+ ... (56 more added lines; see GitHub link above)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7509-L7511` → after: `L12019-L12053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12019-L12053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12019-L12053) · [Before (L7509-L7511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7509-L7511)

```diff
-         serialize(FF) {
-           const jF = zF.b.Serialize(this, FF);
-           return jF.type = this.getClassName(), jF.uniqueId = this.uniqueId, this.parent && this.parent._serializeAsParent(jF), jF.localMatrix = this.getPivotMatrix().RvF(), jF.isEnabled = this.isEnabled(), this._isWorldMatrixFrozen && (jF.pB = !0), zF.b.AppendSerializedAnimation … [truncated]
+       },
+       Dk = {
+         tracingHeaders: class {
+           constructor(VV) {
+             this._instance = VV, this._restoreXHRPatch = void 0, this._restoreFetchPatch = void 0, this._hostnamesForPatch = void 0, this._startCapturing = () => {
+               const VV = this._syncHostnamesForPatch();
+               var XV, PV;
+               VV ? (lP(this._restoreXHRPatch) && (this._restoreXHRPatch = null === (XV = SP.__PosthogExtensions__) || void 0 === XV || null === (XV = XV.tracingHeadersPatchFns) || void 0 === XV ? void 0 : XV._patchXHR(VV, (() => this._instance.get_distinct_id()), this._instance.s … [truncated]
+             }
+           }
+           initialize() {
+             this.startIfEnabledOrStop()
+           }
+           _loadScript(VV) {
+             var XV, PV, tV;
+             (null === (XV = SP.__PosthogExtensions__) || void 0 === XV ? void 0 : XV.tracingHeadersPatchFns) ? VV(): null === (PV = SP.__PosthogExtensions__) || void 0 === PV || null === (tV = PV.loadExternalDependency) || void 0 === tV || tV.call(PV, this._instance, "tracing-hea … [truncated]
+ ... (19 more added lines; see GitHub link above)
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7513-L7515` → after: `L12055-L12084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12055-L12084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12055-L12084) · [Before (L7513-L7515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7513-L7515)

```diff
-         getChildTransformNodes(jF, pF) {
-           const HF = [];
-           return this._getDescendants(HF, jF, (jF => (!pF || pF(jF)) && jF instanceof FF)), HF
+       },
+       Bk = sp({
+         surveys: class extends Fb {
+           constructor(VV) {
+             var XV;
+             super(new ib(VV), (XV = VV, {
+               get projectToken() {
+                 return XV.config.token
+               },
+               kv: new ab(XV)
+             })), this._instance = VV
+           }
+           _sendSurveysRequest(VV, XV) {
+             const PV = XV.query ? FZ(VV, XV.query) : VV;
+             return new Promise((VV => {
+               var tV;
+ ... (14 more added lines; see GitHub link above)
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7517-L7521` → after: `L12086-L12090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12086-L12090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12086-L12090) · [Before (L7517-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7517-L7521)

```diff
-         dispose(FF) {
-           let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this.TE().stopAnimation(this), this.TE().removeTransformNode(this), this._parentContainer) {
-             const FF = this._parentContainer.transformNodes.indexOf(this);
-             FF > -1 && this._parentContainer.transformNodes.splice(FF, 1), this._parentContainer = null
+       }, dk),
+       Qk = {
+         toolbar: class {
+           constructor(VV) {
+             this.instance = VV
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7523-L7525` → after: `L12092-L12093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12092-L12093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12092-L12093) · [Before (L7523-L7525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7523-L7525)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), FF) {
-             const FF = this.getChildTransformNodes(!0);
-             for (const jF of FF) jF.parent = null, jF.computeWorldMatrix(!0)
+           _setToolbarState(VV) {
+             SP.ph_toolbar_state = VV
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7527-L7557` → after: `L12095-L12124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12095-L12124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12095-L12124) · [Before (L7527-L7557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7527-L7557)

```diff
-           super.dispose(FF, jF)
-         }
-         normalizeToUnitCube() {
-           let FF = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             pF = arguments.length > 2 ? arguments[2] : void 0,
-             HF = null,
-             oF = null;
-           jF && (this.rotationQuaternion ? (oF = this.rotationQuaternion.clone(), this.rotationQuaternion.FpF(0, 0, 0, 1)) : this.rotation && (HF = this.rotation.clone(), this.rotation.FpF(0, 0, 0)));
-           const vF = this.getHierarchyBoundingVectors(FF, pF),
-             WF = vF.max.subtract(vF.min),
-             tF = Math.max(WF.x, WF.y, WF.z);
-           if (0 === tF) return this;
-           const KF = 1 / tF;
-           return this.Xq.scaleInPlace(KF), jF && (this.rotationQuaternion && oF ? this.rotationQuaternion.wT(oF) : this.rotation && HF && this.rotation.wT(HF)), this
-         }
- ... (15 more removed lines; see GitHub link above)
+           _getToolbarState() {
+             var VV;
+             return null !== (VV = SP.ph_toolbar_state) && void 0 !== VV ? VV : 0
+           }
+           initialize() {
+             return this.maybeLoadToolbar()
+           }
+           maybeLoadToolbar() {
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             var tV, pV;
+             if (mI(this.instance.config)) return !1;
+             if (!yX || !mX) return !1;
+             VV = null !== (tV = VV) && void 0 !== tV ? tV : yX.location, PV = null !== (pV = PV) && void 0 !== pV ? pV : yX.history;
+             try {
+ ... (14 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7559-L7570` → after: `L12126-L12152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12126-L12152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12126-L12152) · [Before (L7559-L7570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7559-L7570)

```diff
-           },
-           metadata: zF
-         }, yF, JF), (0, tF.i)(null, null, pF, {
-           kind: "field",
-           name: "_rotation",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_rotation" in FF,
-             get: FF => FF._rotation,
-             set: (FF, jF) => {
-               FF._rotation = jF
+           }
+           _callLoadToolbar(VV) {
+             const XV = SP.ph_load_toolbar || SP.ph_load_editor;
+             !KP(XV) && YP(XV) ? XV(VV, this.instance) : vb.warn("No toolbar load function found")
+           }
+           loadToolbar(VV) {
+             const XV = !!(null == mX ? void 0 : mX.getElementById("__POSTHOG_TOOLBAR__"));
+             if (!yX || XV) return !1;
+             const PV = "custom" === this.instance.requestRouter.region && this.instance.config.advanced_disable_toolbar_metrics,
+               tV = sp(sp({
+                 token: this.instance.config.token
+               }, VV), {}, {
+                 apiURL: this.instance.requestRouter.endpointFor("ui")
+               }, PV ? {
+                 instrument: !1
+               } : {});
+ ... (11 more added lines; see GitHub link above)
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7572-L7583` → after: `L12154-L12207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12154-L12207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12154-L12207) · [Before (L7572-L7583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7572-L7583)

```diff
-           },
-           metadata: zF
-         }, RF, DF), (0, tF.i)(null, null, HF, {
-           kind: "field",
-           name: "_rotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_rotationQuaternion" in FF,
-             get: FF => FF._rotationQuaternion,
-             set: (FF, jF) => {
-               FF._rotationQuaternion = jF
+             return !0
+           }
+           _loadEditor(VV) {
+             return this.loadToolbar(VV)
+           }
+           maybeLoadEditor() {
+             let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : void 0,
+               XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : void 0,
+               PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : void 0;
+             return this.maybeLoadToolbar(VV, XV, PV)
+           }
+         }
+       },
+       hk = sp({
+         experiments: class VV {
+           get _config() {
+ ... (38 more added lines; see GitHub link above)
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7585-L7596` → after: `L12209-L12217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12209-L12217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12209-L12217) · [Before (L7585-L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7585-L7596)

```diff
-           },
-           metadata: zF
-         }, hF, bF), (0, tF.i)(null, null, oF, {
-           kind: "field",
-           name: "_scaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_scaling" in FF,
-             get: FF => FF._scaling,
-             set: (FF, jF) => {
-               FF._scaling = jF
+           }
+           previewWebExperiment() {
+             const XV = VV.getWindowLocation();
+             if (null == XV ? void 0 : XV.search) {
+               const PV = qg(null == XV ? void 0 : XV.search, "__experiment_id"),
+                 tV = qg(null == XV ? void 0 : XV.search, "__experiment_variant");
+               PV && tV && (VV._logInfo(`previewing web experiments ${PV} && ${tV}`), this.getWebExperiments((VV => {
+                 this._showPreviewWebExperiment(parseInt(PV), tV, VV)
+               }), !1, !0))
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7598-L7609` → after: `L12219-L12248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12219-L12248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12219-L12248) · [Before (L7598-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7598-L7609)

```diff
-           },
-           metadata: zF
-         }, OF, YF), (0, tF.i)(null, null, vF, {
-           kind: "field",
-           name: "_billboardMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_billboardMode" in FF,
-             get: FF => FF._billboardMode,
-             set: (FF, jF) => {
-               FF._billboardMode = jF
+           }
+           loadIfEnabled() {
+             this._config.disable_web_experiments || this.getWebExperimentsAndEvaluateDisplayLogic()
+           }
+           getWebExperiments(VV, XV, PV) {
+             if (this._config.disable_web_experiments && !PV) return VV([]);
+             const tV = this._instance.get_property("$web_experiments");
+             if (tV && !XV) return VV(tV);
+             this._instance._send_request({
+               url: this._instance.requestRouter.endpointFor("api", `/api/web_experiments/?token=${this._config.token}`),
+               method: "GET",
+               timestampMode: "query",
+               callback: XV => VV(200 === XV.statusCode && XV.json && XV.json.experiments || [])
+             })
+           }
+           _showPreviewWebExperiment(XV, PV, tV) {
+ ... (14 more added lines; see GitHub link above)
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7611-L7622` → after: `L12250-L12265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12250-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12250-L12265) · [Before (L7611-L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7611-L7622)

```diff
-           },
-           metadata: zF
-         }, XF, QF), (0, tF.i)(null, null, WF, {
-           kind: "field",
-           name: "scalingDeterminant",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "scalingDeterminant" in FF,
-             get: FF => FF.scalingDeterminant,
-             set: (FF, jF) => {
-               FF.scalingDeterminant = jF
+             return !1
+           }
+           static getWindowLocation() {
+             return null == yX ? void 0 : yX.location
+           }
+           static _matchUTMConditions(VV) {
+             var XV;
+             if (KP(VV.conditions) || KP(null === (XV = VV.conditions) || void 0 === XV ? void 0 : XV.utm)) return !0;
+             const PV = yg();
+             if (PV.utm_source) {
+               var tV, pV, fV, IV, SV, gV, jV, ZV;
+               const XV = !(null === (tV = VV.conditions) || void 0 === tV || null === (tV = tV.utm) || void 0 === tV ? void 0 : tV.utm_campaign) || (null === (pV = VV.conditions) || void 0 === pV || null === (pV = pV.utm) || void 0 === pV ? void 0 : pV.utm_campaign) == PV.utm_cam … [truncated]
+                 cV = !(null === (fV = VV.conditions) || void 0 === fV || null === (fV = fV.utm) || void 0 === fV ? void 0 : fV.utm_source) || (null === (IV = VV.conditions) || void 0 === IV || null === (IV = IV.utm) || void 0 === IV ? void 0 : IV.utm_source) == PV.utm_source,
+                 bV = !(null === (SV = VV.conditions) || void 0 === SV || null === (SV = SV.utm) || void 0 === SV ? void 0 : SV.utm_medium) || (null === (gV = VV.conditions) || void 0 === gV || null === (gV = gV.utm) || void 0 === gV ? void 0 : gV.utm_medium) == PV.utm_medium,
+                 kV = !(null === (jV = VV.conditions) || void 0 === jV || null === (jV = jV.utm) || void 0 === jV ? void 0 : jV.utm_term) || (null === (ZV = VV.conditions) || void 0 === ZV || null === (ZV = ZV.utm) || void 0 === ZV ? void 0 : ZV.utm_term) == PV.utm_term;
+               return XV && bV && kV && cV
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7624-L7635` → after: `L12267-L12533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12267-L12533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12267-L12533) · [Before (L7624-L7635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7624-L7635)

```diff
-           },
-           metadata: zF
-         }, mF, IF), (0, tF.i)(null, null, iF, {
-           kind: "field",
-           name: "_infiniteDistance",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "_infiniteDistance" in FF,
-             get: FF => FF._infiniteDistance,
-             set: (FF, jF) => {
-               FF._infiniteDistance = jF
+             return !1
+           }
+           static _logInfo(VV) {
+             for (var XV = arguments.length, PV = new Array(XV > 1 ? XV - 1 : 0), tV = 1; tV < XV; tV++) PV[tV - 1] = arguments[tV];
+             oI.info(`[WebExperiments] ${VV}`, PV)
+           }
+           _applyTransforms(XV, PV, tV) {
+             this._is_bot() ? VV._logInfo(Xk) : "control" !== PV ? tV.forEach((tV => {
+               if (tV.selector) {
+                 var pV;
+                 VV._logInfo(`applying transform of variant ${PV} for experiment ${XV} `, tV);
+                 const fV = null === (pV = document) || void 0 === pV ? void 0 : pV.querySelectorAll(tV.selector);
+                 null == fV || fV.forEach((VV => {
+                   const XV = VV;
+                   tV.html && (XV.innerHTML = tV.html), tV.css && XV.setAttribute("style", tV.css)
+                 }))
+ ... (251 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7637-L7648` → after: `L12535-L12557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12535-L12557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12535-L12557) · [Before (L7637-L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7637-L7648)

```diff
-           },
-           metadata: zF
-         }, MF, TF), (0, tF.i)(null, null, lF, {
-           kind: "field",
-           name: "ignoreNonUniformScaling",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "ignoreNonUniformScaling" in FF,
-             get: FF => FF.ignoreNonUniformScaling,
-             set: (FF, jF) => {
-               FF.ignoreNonUniformScaling = jF
+             return this._core.flush().catch((VV => this._logger.error("PostHog metrics flush failed:", VV)))
+           }
+           reset() {
+             var VV;
+             null === (VV = this._core) || void 0 === VV || VV.reset()
+           }
+           dispose() {
+             var VV, XV;
+             this._disposed = !0, null === (VV = this._stopNetworkMetrics) || void 0 === VV || VV.call(this), this._stopNetworkMetrics = void 0, null === (XV = this._core) || void 0 === XV || XV.reset()
+           }
+           _createHost() {
+             const VV = this._instance,
+               XV = this;
+             return {
+               get isDisabled() {
+                 return !1
+ ... (7 more added lines; see GitHub link above)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7650-L7661` → after: `L12559-L12765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12559-L12765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12559-L12765) · [Before (L7650-L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7650-L7661)

```diff
-           },
-           metadata: zF
-         }, LF, xF), (0, tF.i)(null, null, sF, {
-           kind: "field",
-           name: "reIntegrateRotationIntoRotationQuaternion",
-           static: !1,
-           private: !1,
-           access: {
-             has: FF => "reIntegrateRotationIntoRotationQuaternion" in FF,
-             get: FF => FF.reIntegrateRotationIntoRotationQuaternion,
-             set: (FF, jF) => {
-               FF.reIntegrateRotationIntoRotationQuaternion = jF
+           }
+           _sendMetricsBatch(VV, XV) {
+             return new Promise((PV => {
+               let tV = !1;
+               const pV = VV => {
+                   tV || (tV = !0, clearTimeout(fV), PV(VV))
+                 },
+                 fV = setTimeout((() => pV({
+                   kind: "retry-later",
+                   error: new Error("metrics request timed out")
+                 })), 9e4);
+               this._instance._send_request(sp(sp({
+                 method: "POST",
+                 url: this._metricsUrl(),
+                 data: VV,
+                 compression: "best-available",
+ ... (191 more added lines; see GitHub link above)
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7663-L7680` → after: `L12767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12767) · [Before (L7663-L7680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7663-L7680)

```diff
-           },
-           metadata: zF
-         }, fF, aF), zF && Object.defineProperty(FF, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: zF
-         })
-       })(), FF.BILLBOARDMODE_NONE = 0, FF.BILLBOARDMODE_X = 1, FF.BILLBOARDMODE_Y = 2, FF.BILLBOARDMODE_Z = 4, FF.BILLBOARDMODE_ALL = 7, FF.BILLBOARDMODE_USE_POSITION = 128, FF.BillboardUseParentOrientation = !1, FF._TmpRotation = qF.f.Zero(), FF._TmpScaling = qF.q.Zero(), FF._Tm … [truncated]
-     })();
- 
-     function ZF(FF, jF, pF) {
-       const HF = zF.b.Parse((() => new sF(FF.name, jF)), FF, jF, pF);
-       if (FF.localMatrix ? HF.setPreTransformMatrix(qF.e.FromArray(FF.localMatrix)) : FF.pivotMatrix && HF.setPivotMatrix(qF.e.FromArray(FF.pivotMatrix)), HF.gR(FF.isEnabled), HF._waitingParsedUniqueId = FF.uniqueId, void 0 !== FF.parentId && (HF._waitingParentId = FF.parentId),  … [truncated]
-         for (let jF = 0; jF < FF.animations.length; jF++) {
-           const pF = FF.animations[jF],
- ... (2 more removed lines; see GitHub link above)
+           }
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7724-L7739` → after: `L12770-L12773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12770-L12773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12770-L12773) · [Before (L7724-L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7724-L7739)

```diff
-       vF()
-     }
- 
-     function WF(FF, jF) {
-       let pF;
-       return vF(FF, HF, (FF => pF = FF), (FF => {
-         throw FF
-       }), jF), pF
-     }
-     async function tF(FF, jF, pF) {
-       return await new Promise(((HF, oF) => {
-         vF(FF, jF, HF, oF, pF)
-       }))
-     }
- 
-     function KF(FF, jF) {
+     Mc.__defaultExtensionClasses = sp({}, sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp(sp({}, dk), ak), ik), zk), uk), vk), Bk), Dk), Qk), hk), qk), Gk), Jk), Nk));
+     const Rk = function() {
+       fV.SDK_DIST_CHANNEL = "npm";
+       const VV = Fc[hc] = new Mc;
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/299.js` (Changed code · before: `L7741-L7749` → after: `L12775-L12783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7aR12775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-aed411673daf0907f8c1123a6da6b42ff92bf56a9d633e3acc54021d633c7f7a) · [After (L12775-L12783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/299.js#L12775-L12783) · [Before (L7741-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/299.js#L7741-L7749)

```diff
-         return WF(FF(...arguments), jF)
-       }
-     }
-     pF.d(jF, {
-       c: () => oF,
-       e: () => KF,
-       i: () => tF,
-       k: () => WF
-     })
+         function VV() {
+           VV.done || (VV.done = !0, oZ = !1, GI(Fc, (function(VV) {
+             VV._dom_loaded()
+           })))
+         }(null == mX ? void 0 : mX.addEventListener) ? "complete" === mX.readyState ? VV() : HI(mX, "DOMContentLoaded", VV, {
+           capture: !1
+         }): yX && oI.error("Browser doesn't support `document.addEventListener` so PostHog couldn't be initialized")
+       }(), VV
+     }()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/300.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/300.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03)

#### 1. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/300.js#L4-L9)

```diff
-   42944: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => tF,
-       f: () => sF,
-       g: () => zF,
-       j: () => KF
+   43135: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       playDocsSound: () => gV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L11-L616` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/300.js#L8-L12) · [Before (L11-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/300.js#L11-L616)

```diff
-     var HF = pF(42737),
-       oF = pF(41093),
-       vF = pF(42878),
-       WF = pF(42787);
-     class tF {
-       get BX() {
-         return this._isDisposed
-       }
-       constructor(FF, jF, pF) {
-         let oF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           vF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           tF = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           KF = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           zF = arguments.length > 7 ? arguments[7] : void 0,
-           CF = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, WF.e)(), FF && FF.TE ? this._engine = FF.TE().Gl() : this._engine = FF, this._updatable = pF, this._instanced = tF, this._divisor = zF || 1, this._label = CF, jF instanceof HF.b ? (this._data = null, this._buffer = jF) … [truncated]
- ... (590 more removed lines; see GitHub link above)
+     var tV = PV(6303),
+       pV = PV(39215),
+       fV = PV(1351),
+       IV = PV(39218);
+     const SV = new Map;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L618-L906` → after: `L14-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/300.js#L14-L48) · [Before (L618-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/300.js#L618-L906)

```diff
-     function yF(FF, jF) {
-       if (jF) {
-         const {
-           requestAnimationFrame: pF
-         } = jF;
-         if ("function" === typeof pF) return pF(FF)
-       }
-       if ((0, sF.l)()) {
-         const {
-           requestAnimationFrame: pF
-         } = jF || window;
-         if ("function" === typeof pF) return pF(FF)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(FF);
-       return setTimeout(FF, 16)
-     }
-     class JF {
- ... (273 more removed lines; see GitHub link above)
+     function gV(VV, XV, PV, gV, jV) {
+       let ZV, cV = 0;
+       if (XV) ZV = new tV.Howl({
+         src: [`${fV.clientSideServerUrls.staticUrl}/sounds/music/${VV}.mp3`],
+         html5: !0,
+         volume: PV
+       });
+       else {
+         const XV = (0, pV.y)(VV);
+         cV = XV.ms / 1e3, ZV = SV.get(VV), ZV || (ZV = new tV.Howl({
+           src: [...XV.src],
+           volume: 1
+         }), SV.set(VV, ZV))
+       }
+       const bV = XV ? ZV.play() : ZV.play(IV.e);
+       ZV.volume(PV, bV), gV > 0 && ZV.seek(gV, bV);
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/300.js` (Changed code · before: `L908-L1047` → after: `L50-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-2ea2b7e94ea7bba263137dcf756239ecd6557726188ec6a9fda1621cf2ba3d03) · [After (L50-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/300.js#L50-L71) · [Before (L908-L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/300.js#L908-L1047)

```diff
-         if (mF) {
-           const jF = async FF => {
-             (await mF).loadData(FF, OF, ((FF, jF, pF, vF, WF, tF) => {
-               tF ? MF("TextureLoader failed to load data") : zF(OF, QF, HF, {
-                 width: FF,
-                 height: jF
-               }, OF.invertY, !pF, vF, (() => (WF(), !1)), oF)
-             }), yF)
-           };
-           if (qF) {
-             const FF = async FF => {
-               try {
-                 await jF(FF)
-               } catch (pF) {
-                 MF("Failed to parse texture data", pF)
-               }
- ... (124 more removed lines; see GitHub link above)
+       return ZV.on("play", wV, bV), ZV.once("end", nV, bV), ZV.once("loaderror", sV), ZV.once("playerror", eV, bV), {
+         pause: () => {
+           ZV.pause(bV)
+         },
+         resume: () => {
+           ZV.play(bV)
+         },
+         seek: VV => {
+           const XV = kV(),
+             PV = Math.max(VV, 0);
+           ZV.seek(XV > 0 ? Math.min(PV, XV) : PV, bV)
+         },
+         jU: () => {
+           const VV = ZV.seek(bV);
+           return "number" === typeof VV ? Math.max(0, VV) : 0
+         },
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/301.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/301.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/301.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/301.js#L2)

```diff
- export const ids = [301, 687];
+ export const ids = [301];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/301.js#L4-L6)

```diff
-   42669: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => HF
+   43148: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       default: () => MV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L8-L10` → after: `L8-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L8-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L609) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/301.js#L8-L10)

```diff
-     class HF {
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersRepository : HF.ShadersRepositoryWGSL
+     PV(7903);
+     var tV = PV(70),
+       pV = PV(43156),
+       fV = PV(43428),
+       IV = PV(43537),
+       SV = PV(43570),
+       gV = PV(43591),
+       jV = PV(40082),
+       ZV = PV(39964),
+       cV = PV(43713),
+       bV = PV(43771),
+       kV = (PV(43797), PV(1379)),
+       LV = PV(219),
+       TV = PV(1338),
+       wV = PV(24),
+       nV = PV(4359),
+ ... (586 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L12-L13` → after: `L611-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L611-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/301.js#L611-L657) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/301.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.ShadersStore : HF.ShadersStoreWGSL
+       IV.sort(((VV, XV) => fV[XV] - fV[VV]));
+       const SV = new Float32Array(3 * PV.count),
+         gV = new Float32Array(4 * PV.count);
+       IV.forEach(((VV, XV) => {
+         SV.set(PV.Sw.subarray(3 * VV, 3 * VV + 3), 3 * XV), gV.set(PV.colours.subarray(4 * VV, 4 * VV + 4), 4 * XV)
+       })), xV(VV.translucentCells, SV, gV, PV.count), VV.needsRender = !0
+     }
+ 
+     function mV(VV, XV) {
+       const PV = (PV, tV, pV) => new ZV.hL(0 === PV ? VV[0] : XV[0], 0 === tV ? VV[1] : XV[1], 0 === pV ? VV[2] : XV[2]),
+         tV = [];
+       for (const pV of [0, 1])
+         for (const VV of [0, 1]) tV.push([PV(0, pV, VV), PV(1, pV, VV)], [PV(pV, 0, VV), PV(pV, 1, VV)], [PV(pV, VV, 0), PV(pV, VV, 1)]);
+       return tV
+     }
+ 
+ ... (31 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L15-L16` → after: `L659-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/301.js#L659-L669) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/301.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? HF.IncludesShadersStore : HF.IncludesShadersStoreWGSL
+     }
+ 
+     function tX(VV, XV, PV) {
+       const tV = fX(VV),
+         pV = fX(PV),
+         fV = IX(VV.position, SX(XV, -1)),
+         IV = [0, 1, 2].reduce(((VV, XV) => IX(VV, SX(pV[XV], gX(fV, tV[XV])))), [0, 0, 0]);
+       return {
+         position: IX(XV, IV),
+         heading: PV.heading,
+         pitch: PV.pitch
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/301.js` (Changed code · before: `L19-L31` → after: `L672-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-3f64cd330b81c23a046407b4e98f41ce82b5461b7b156d8716770a567c2760f9) · [After (L672-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/301.js#L672-L696) · [Before (L19-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/301.js#L19-L31)

```diff
-     HF.ShadersRepository = "src/Shaders/", HF.ShadersStore = {}, HF.IncludesShadersStore = {}, HF.ShadersRepositoryWGSL = "src/ShadersWGSL/", HF.ShadersStoreWGSL = {}, HF.IncludesShadersStoreWGSL = {}
-   },
-   65710: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       postprocessVertexShader: () => WF
-     });
-     var HF = pF(42669);
-     const oF = "postprocessVertexShader",
-       vF = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     HF.c.ShadersStore[oF] || (HF.c.ShadersStore[oF] = vF);
-     const WF = {
-       name: oF,
-       shader: vF
+ 
+     function pX(VV) {
+       return SX(IX(VV.min, VV.max), .5)
+     }
+ 
+     function fX(VV) {
+       const XV = VX(VV),
+         PV = XX(VV.heading);
+       return [XV, PV, jX(XV, PV)]
+     }
+ 
+     function IX(VV, XV) {
+       return [VV[0] + XV[0], VV[1] + XV[1], VV[2] + XV[2]]
+     }
+ 
+     function SX(VV, XV) {
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/302.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/302.js` (97 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L4)

```diff
-   42878: (FF, jF, pF) => {
+   43544: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L8-L12` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L7) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L8-L12)

```diff
-       f: () => KF,
-       h: () => iF,
-       l: () => zF,
-       o: () => tF,
-       s: () => CF
+       g: () => sV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L14-L116` → after: `L9-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L9-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L9-L52) · [Before (L14-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L14-L116)

```diff
-     var HF = pF(41093),
-       oF = pF(42882);
- 
-     function vF(FF, jF, pF, HF) {
-       switch (jF) {
-         case 5120: {
-           let jF = FF.getInt8(pF);
-           return HF && (jF = Math.max(jF / 127, -1)), jF
-         }
-         case 5121: {
-           let jF = FF.getUint8(pF);
-           return HF && (jF /= 255), jF
-         }
-         case 5122: {
-           let jF = FF.getInt16(pF, !0);
-           return HF && (jF = Math.max(jF / 32767, -1)), jF
- ... (87 more removed lines; see GitHub link above)
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(43448),
+       IV = PV(39997),
+       SV = PV(39969),
+       gV = PV(43549),
+       jV = PV(41666),
+       ZV = PV(40011),
+       cV = PV(43221),
+       bV = PV(40991),
+       kV = PV(40643),
+       LV = PV(43296),
+       TV = PV(43358);
+     let wV = (() => {
+       var VV;
+       let XV, PV, ZV, wV, nV, eV, sV, YV, UV, CV, lV, EV, OV, FV, KV, rV, WV, dV, aV = gV.e,
+ ... (28 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L118-L217` → after: `L54-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L54-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L54-L614) · [Before (L118-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L118-L217)

```diff
-       }
-     }
- 
-     function zF(FF, jF, pF, oF, vF, WF, zF, CF) {
-       const qF = jF * tF(pF),
-         gF = zF * jF;
-       if (5126 !== pF || vF !== qF) {
-         const HF = new Float32Array(gF);
-         return KF(FF, oF, vF, jF, pF, gF, WF, ((FF, pF) => {
-           for (let oF = 0; oF < jF; oF++) HF[pF + oF] = FF[oF]
-         })), HF
-       }
-       if (!(FF instanceof Array || FF instanceof Float32Array) || 0 !== oF || FF.length !== gF) {
-         if (FF instanceof Array) {
-           const jF = oF / 4;
-           return FF.slice(jF, jF + gF)
- ... (84 more removed lines; see GitHub link above)
+         set position(VV) {
+           this._position = VV
+         }
+         set upVector(VV) {
+           this._upVector = VV
+         }
+         get upVector() {
+           return this._upVector
+         }
+         get screenArea() {
+           let XV, PV;
+           if (this.mode === VV.PERSPECTIVE_CAMERA) this.fovMode === VV.FOVMODE_VERTICAL_FIXED ? (PV = 2 * this.minZ * Math.tan(this.fov / 2), XV = this.QL().getAspectRatio(this) * PV) : (XV = 2 * this.minZ * Math.tan(this.fov / 2), PV = XV / this.QL().getAspectRatio(this));
+           else {
+             const VV = this.QL().getRenderWidth() / 2,
+               tV = this.QL().getRenderHeight() / 2;
+             XV = (this.orthoRight ?? VV) - (this.orthoLeft ?? -VV), PV = (this.orthoTop ?? tV) - (this.orthoBottom ?? -tV)
+ ... (545 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L220-L225` → after: `L617-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L617-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L617-L624) · [Before (L220-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L220-L225)

```diff
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(FF)) {
-         for (let oF = 0; oF < jF; oF++)
-           if (FF[pF + oF] - HF > 65535) return !0;
-         return !1
+       const PV = VV.type,
+         tV = wV.GetConstructorFromName(PV, VV.name, XV, VV.interaxial_distance, VV.isStereoscopicSideBySide),
+         pV = TV.b.Parse(tV, VV, XV);
+       if (void 0 !== VV.parentId && (pV._waitingParentId = VV.parentId), void 0 !== VV.parentInstanceIndex && (pV._waitingParentInstanceIndex = VV.parentInstanceIndex), pV.inputs && (pV.inputs.parse(VV), pV._setupInputs()), VV.upVector && (pV.upVector = SV.o.FromArray(VV.upVector … [truncated]
+         const XV = VV.interaxial_distance ? {
+           interaxialDistance: VV.interaxial_distance
+         } : {};
+         pV.setCameraRigMode(VV.cameraRigMode, XV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L227` → after: `L626-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L626-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L626-L634) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L227)

```diff
-       return 4 === FF.BYTES_PER_ELEMENT
+       if (VV.animations) {
+         for (let XV = 0; XV < VV.animations.length; XV++) {
+           const PV = VV.animations[XV],
+             tV = (0, ZV.d)("BABYLON.Animation");
+           tV && pV.animations.push(tV.Parse(PV))
+         }
+         gV.e.ParseAnimationRanges(pV, VV, XV)
+       }
+       return VV.autoAnimate && XV.beginAnimation(pV, VV.autoAnimateFrom, VV.autoAnimateTo, VV.autoAnimateLoop, VV.autoAnimateSpeed || 1), void 0 !== VV.isEnabled && pV.bC(VV.isEnabled), pV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L230-L234` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L638-L639) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L230-L234)

```diff
-     function iF(FF) {
-       const jF = FF.buffer;
-       if (jF instanceof ArrayBuffer) return FF;
-       const pF = new ArrayBuffer(FF.byteLength);
-       return new Uint8Array(pF).set(new Uint8Array(jF, FF.byteOffset, FF.byteLength)), pF
+     function sV() {
+       eV || (eV = !0, wV.Parse = nV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L237` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L642) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L237)

```diff
-   42699: (FF, jF, pF) => {
+   43560: (VV, XV, PV) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L239-L243` → after: `L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L644) · [Before (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L239-L243)

```diff
-       c: () => YF,
-       g: () => bF,
-       k: () => OF,
-       h: () => LF,
-       n: () => xF
+       b: () => pV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L246-L247` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L648-L649) · [Before (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L246-L247)

```diff
-       constructor() {
-         this.children = []
+       constructor(VV, XV, PV) {
+         this._cameraPosition = XV, this._behavior = PV, this.activeInput = !1, this.speed = 1, this.B5 = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L249-L250` → after: `L651-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L651-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L651-L656) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L249-L250)

```diff
-       isValid(FF) {
-         return !0
+       computeCurrentFrameDeltas() {
+         const VV = this._scene.QL().getDeltaTime(),
+           XV = this._getEffectiveDeltaMs(VV);
+         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
+         this.panDeltaCurrentFrame.KXV(0), this.rotationDeltaCurrentFrame.KXV(0), this.zoomDeltaCurrentFrame = 0;
+         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.IPV(this._calculateCurrentVelocity(this._p … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L252-L274` → after: `L658-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L658-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L658-L659) · [Before (L252-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L252-L274)

```diff
-       process(FF, jF, pF) {
-         let HF = "";
-         if (this.line) {
-           let pF = this.line;
-           const oF = jF.processor;
-           if (oF) {
-             oF.lineProcessor && (pF = oF.lineProcessor(pF, jF.isFragment, jF.processingContext));
-             const HF = jF.processor?.attributeKeywordName ?? "attribute",
-               vF = jF.isFragment && jF.processor?.varyingFragmentKeywordName ? jF.processor?.varyingFragmentKeywordName : !jF.isFragment && jF.processor?.varyingVertexKeywordName ? jF.processor?.varyingVertexKeywordName : "varying";
-             if (!jF.isFragment && oF.attributeProcessor && this.line.startsWith(HF)) pF = oF.attributeProcessor(this.line, FF, jF.processingContext);
-             else if (oF.varyingProcessor && (oF.varyingCheck?.(this.line, jF.isFragment) || !oF.varyingCheck && this.line.startsWith(vF))) pF = oF.varyingProcessor(this.line, jF.isFragment, FF, jF.processingContext);
-             else if (oF.uniformProcessor && oF.uniformRegexp && oF.uniformRegexp.test(this.line)) jF.lookForClosingBracketForUniformBuffer || (pF = oF.uniformProcessor(this.line, jF.isFragment, FF, jF.processingContext));
-             else if (oF.uniformBufferProcessor && oF.uniformBufferRegexp && oF.uniformBufferRegexp.test(this.line)) jF.lookForClosingBracketForUniformBuffer || (pF = oF.uniformBufferProcessor(this.line, jF.isFragment, jF.processingContext), jF.lookForClosingBracketForUniformBuffe … [truncated]
-             else if (oF.textureProcessor && oF.textureRegexp && oF.textureRegexp.test(this.line)) pF = oF.textureProcessor(this.line, jF.isFragment, FF, jF.processingContext);
-             else if ((oF.uniformProcessor || oF.uniformBufferProcessor) && this.line.startsWith("uniform") && !jF.lookForClosingBracketForUniformBuffer) {
-               /uniform\s+(?:(?:highp)?|(?:lowp)?)\s*(\S+)\s+(\S+)\s*;/.test(this.line) ? oF.uniformProcessor && (pF = oF.uniformProcessor(this.line, jF.isFragment, FF, jF.processingContext)) : oF.uniformBufferProcessor && (pF = oF.uniformBufferProcessor(this.line, jF.isFragment,  … [truncated]
- ... (7 more removed lines; see GitHub link above)
+       resetRotationVelocity() {
+         this._rotationVelocity.KXV(0), this.rotationAccumulatedPixels.KXV(0)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L276-L279` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L661-L662) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L276-L279)

```diff
-     }
-     class oF {
-       constructor() {
-         this._lines = []
+       resetPanVelocity() {
+         this._panVelocity.KXV(0), this.panAccumulatedPixels.KXV(0)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L281-L282` → after: `L664-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L664-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L664-L665) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L281-L282)

```diff
-       get currentLine() {
-         return this._lines[this.lineIndex]
+       resetZoomVelocity() {
+         this._zoomVelocity = 0, this.zoomAccumulatedPixels = 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L284-L285` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L667-L668) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L284-L285)

```diff
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+       get isInterpolating() {
+         return !!this._behavior?.isInterpolating
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L287-L311` → after: `L670-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L670-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L670-L674) · [Before (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L287-L311)

```diff
-       set lines(FF) {
-         this._lines.length = 0;
-         for (const jF of FF) {
-           if (!jF || "\r" === jF) continue;
-           if ("#" === jF[0]) {
-             this._lines.push(jF);
-             continue
-           }
-           const FF = jF.trim();
-           if (!FF) continue;
-           if (FF.startsWith("//")) {
-             this._lines.push(jF);
-             continue
-           }
-           const pF = FF.indexOf(";");
-           if (-1 === pF) this._lines.push(FF);
- ... (9 more removed lines; see GitHub link above)
+       getFrameIndependentDecay(VV) {
+         const XV = this._scene.QL().getDeltaTime(),
+           PV = this._getEffectiveDeltaMs(XV),
+           tV = 1e3 / this.referenceFrameRate;
+         return Math.pow(VV, PV / tV)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L313-L320` → after: `L676-L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L676-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L676-L679) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L313-L320)

```diff
-     }
-     class vF extends HF {
-       process(FF, jF, pF) {
-         for (let HF = 0; HF < this.children.length; HF++) {
-           const oF = this.children[HF];
-           if (oF.isValid(FF)) return oF.process(FF, jF, pF)
-         }
-         return ""
+       getFrameIndependentInputScale(VV) {
+         const XV = 1 - VV;
+         if (XV <= 0) return 1;
+         return (1 - this.getFrameIndependentDecay(VV)) / XV
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L322-L325` → after: `L681-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L681-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L681-L694) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L322-L325)

```diff
-     }
-     class WF extends HF {
-       isValid(FF) {
-         return this.testExpression.isTrue(FF)
+       _getEffectiveDeltaMs(VV) {
+         return VV > 0 ? VV : this._prevFrameTimeMs > 0 ? this._prevFrameTimeMs : 1e3 / this.referenceFrameRate
+       }
+       _calculateCurrentVelocity(VV, XV, PV) {
+         let tV = VV;
+         const pV = this._scene.QL().getDeltaTime(),
+           fV = this._getEffectiveDeltaMs(pV);
+         if (0 === fV) return tV;
+         const IV = this.getFrameIndependentDecay(PV);
+         if (tV *= IV, 0 !== XV || this.activeInput) {
+           const VV = 1 - PV;
+           tV += XV / fV * (VV > 0 ? (1 - IV) / VV : 1)
+         } else Math.abs(tV) < 1e-6 && (tV = 0);
+         return tV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L329-L330` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L703-L704) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L329-L330)

```diff
-       isTrue(FF) {
-         return !0
+       constructor(VV, XV) {
+         this.inputMap = [], this.handlers = VV, this._createDefaultEntries = XV, this.resetInputMap()
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L332-L379` → after: `L706-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L706-L709) · [Before (L332-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L332-L379)

```diff
-       static postfixToInfix(FF) {
-         const jF = [];
-         for (const pF of FF)
-           if (void 0 === tF._OperatorPriority[pF]) jF.push(pF);
-           else {
-             const FF = jF[jF.length - 1],
-               HF = jF[jF.length - 2];
-             jF.length -= 2, jF.push(`(${HF}${pF}${FF})`)
-           } return jF[jF.length - 1]
-       }
-       static infixToPostfix(FF) {
-         const jF = tF._InfixToPostfixCache.get(FF);
-         if (jF) return jF.accessTime = Date.now(), jF.result;
-         if (!FF.includes("&&") && !FF.includes("||") && !FF.includes(")") && !FF.includes("(")) return [FF];
-         const pF = [];
-         let HF = -1;
- ... (32 more removed lines; see GitHub link above)
+       resolveInteraction(VV, XV) {
+         for (const PV of this.inputMap)
+           if (PV.source === VV && this._entryMatches(PV, XV)) return PV;
+         return null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L381-L391` → after: `L711-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L711-L712) · [Before (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L381-L391)

```diff
-     }
-     tF.InfixToPostfixCacheLimitSize = 5e4, tF.InfixToPostfixCacheCleanupSize = 25e3, tF._InfixToPostfixCache = new Map, tF._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, tF._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class KF extends tF {
-       constructor(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = FF, this.not = jF
+       resetInputMap() {
+         this.inputMap = this._createDefaultEntries?.() ?? []
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L393-L395` → after: `L714-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L714-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L714-L719) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L393-L395)

```diff
-       isTrue(FF) {
-         let jF = void 0 !== FF[this.define];
-         return this.not && (jF = !jF), jF
+       getEntry(VV, XV, PV) {
+         const tV = this.inputMap;
+         for (let pV = 0; pV < tV.length; pV++) {
+           const fV = tV[pV];
+           if (fV.source === VV && fV.interaction === XV && this._entryConditionsMatch(fV, PV)) return fV
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L397-L400` → after: `L721-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L721-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L721-L728) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L397-L400)

```diff
-     }
-     class zF extends tF {
-       isTrue(FF) {
-         return this.leftOperand.isTrue(FF) || this.rightOperand.isTrue(FF)
+       getEntries(VV, XV, PV) {
+         const tV = [],
+           pV = this.inputMap;
+         for (let fV = 0; fV < pV.length; fV++) {
+           const IV = pV[fV];
+           IV.source === VV && IV.interaction === XV && this._entryConditionsMatch(IV, PV) && tV.push(IV)
+         }
+         return tV
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L402-L405` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L730-L737) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L402-L405)

```diff
-     }
-     class CF extends tF {
-       isTrue(FF) {
-         return this.leftOperand.isTrue(FF) && this.rightOperand.isTrue(FF)
+       addEntry(VV) {
+         const XV = this._entrySpecificity(VV);
+         let PV = this.inputMap.length;
+         for (let tV = 0; tV < this.inputMap.length; tV++)
+           if (this._entrySpecificity(this.inputMap[tV]) < XV) {
+             PV = tV;
+             break
+           } this.inputMap.splice(PV, 0, VV)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L407-L410` → after: `L739-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L739-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L739-L745) · [Before (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L407-L410)

```diff
-     }
-     class qF extends tF {
-       constructor(FF, jF, pF) {
-         super(), this.define = FF, this.operand = jF, this.testValue = pF
+       setInteraction(VV, XV, PV) {
+         const tV = this.resolveInteraction(VV, XV);
+         return tV && this._entryCoversAllConditionsOf(tV, XV) ? (tV.interaction = PV, !0) : (this.addEntry({
+           source: VV,
+           ...XV ?? {},
+           interaction: PV
+         }), !0)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L412-L413` → after: `L747-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L747-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L747-L759) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L412-L413)

```diff
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
+       _entryCoversAllConditionsOf(VV, XV) {
+         if (!XV) return !0;
+         const PV = VV;
+         for (const tV of Object.keys(XV)) {
+           const VV = XV[tV];
+           if (void 0 !== VV)
+             if ("modifiers" === tV) {
+               const XV = PV.modifiers ?? {};
+               for (const PV of Object.keys(VV))
+                 if (void 0 !== VV[PV] && void 0 === XV[PV]) return !1
+             } else if (void 0 === PV[tV]) return !1
+         }
+         return !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L415-L437` → after: `L761-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L761-L766) · [Before (L415-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L415-L437)

```diff
-       isTrue(FF) {
-         let jF = !1;
-         const pF = parseInt(void 0 != FF[this.define] ? FF[this.define] : this.define),
-           HF = parseInt(void 0 != FF[this.testValue] ? FF[this.testValue] : this.testValue);
-         if (isNaN(pF) || isNaN(HF)) return !1;
-         switch (this.operand) {
-           case ">":
-             jF = pF > HF;
-             break;
-           case "<":
-             jF = pF < HF;
-             break;
-           case "<=":
-             jF = pF <= HF;
-             break;
-           case ">=":
- ... (7 more removed lines; see GitHub link above)
+       setInteractions(VV, XV, PV) {
+         let tV = 0;
+         const pV = this.inputMap;
+         for (let fV = 0; fV < pV.length; fV++) {
+           const IV = pV[fV];
+           IV.source === VV && this._entryMatches(IV, XV) && (IV.interaction = PV, tV++)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L441-L536` → after: `L770-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L770-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L770-L779) · [Before (L441-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L441-L536)

```diff
-     }
-     var gF = pF(42697),
-       iF = pF(42691);
-     const lF = /defined\s*?\((.+?)\)/g,
-       sF = /defined\s*?\[(.+?)\]/g,
-       ZF = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       yF = /__decl__/,
-       JF = /light\{X\}.(\w*)/g,
-       RF = /\{X\}/g,
-       DF = [],
-       hF = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
- 
-     function bF(FF) {
-       FF.processor && FF.processor.initializeShaders && FF.processor.initializeShaders(FF.processingContext)
-     }
- 
- ... (80 more removed lines; see GitHub link above)
+       _entryMatches(VV, XV) {
+         switch (VV.source) {
+           case "pointer":
+             return (void 0 === VV.button || VV.button === XV?.button) && this._matchModifiers(VV.modifiers, XV?.modifiers);
+           case "wheel":
+             return this._matchModifiers(VV.modifiers, XV?.modifiers);
+           case "touch":
+             return void 0 === VV.touchCount || VV.touchCount === XV?.touchCount;
+           case "keyboard":
+             return (void 0 === VV.key || (Array.isArray(VV.key) ? -1 !== VV.key.indexOf(XV?.key ?? -1) : VV.key === XV?.key)) && this._matchModifiers(VV.modifiers, XV?.modifiers)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L539-L573` → after: `L782-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L782-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L782-L794) · [Before (L539-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L539-L573)

```diff
-     }
- 
-     function IF(FF, jF, pF) {
-       for (; FF.canRead;) {
-         FF.lineIndex++;
-         const oF = FF.currentLine;
-         if (oF.indexOf("#") >= 0) {
-           const HF = hF.exec(oF);
-           if (HF && HF.length) {
-             switch (HF[0]) {
-               case "#ifdef": {
-                 const HF = new vF;
-                 jF.children.push(HF);
-                 const WF = QF(oF, 6);
-                 HF.children.push(WF), mF(FF, HF, WF, pF);
-                 break
- ... (19 more removed lines; see GitHub link above)
+       _entryConditionsMatch(VV, XV) {
+         if (!XV) return !0;
+         switch (VV.source) {
+           case "pointer":
+             return (!("button" in XV) || VV.button === XV.button) && (!("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers));
+           case "wheel":
+             return !("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers);
+           case "touch":
+             return !("touchCount" in XV) || VV.touchCount === XV.touchCount;
+           case "keyboard":
+             if ("key" in XV) {
+               if (void 0 === VV.key) return void 0 === XV.key;
+               if (void 0 === XV.key || (Array.isArray(VV.key) ? -1 === VV.key.indexOf(XV.key) : VV.key !== XV.key)) return !1
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L575-L581` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L796) · [Before (L575-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L575-L581)

```diff
-             continue
-           }
-         }
-         const WF = new HF;
-         if (WF.line = oF, jF.children.push(WF), "#" === oF[0] && "d" === oF[1]) {
-           const FF = oF.replace(";", "").split(" ");
-           WF.additionalDefineKey = FF[1], 3 === FF.length && (WF.additionalDefineValue = FF[2])
+             return !("modifiers" in XV) || this._entryModifiersMatch(VV.modifiers, XV.modifiers)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L584-L598` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L799-L801) · [Before (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L584-L598)

```diff
-       return !1
-     }
- 
-     function MF(FF, jF, pF, vF) {
-       const WF = new HF,
-         tF = new oF;
-       return tF.lineIndex = -1, tF.lines = FF.split("\n"), IF(tF, WF, vF), WF.process(jF, pF, vF)
-     }
- 
-     function TF(FF, jF) {
-       const pF = FF.defines,
-         HF = {};
-       for (const oF of pF) {
-         const FF = oF.replace("#define", "").replace(";", "").trim().split(" ");
-         HF[FF[0]] = FF.length > 1 ? FF[1] : ""
+       _entrySpecificity(VV) {
+         let XV = 0;
+         return "button" in VV && void 0 !== VV.button && XV++, "key" in VV && void 0 !== VV.key && XV++, "touchCount" in VV && void 0 !== VV.touchCount && XV++, "modifiers" in VV && VV.modifiers && XV++, XV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L600-L643` → after: `L803-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L803-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L803-L804) · [Before (L600-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L600-L643)

```diff
-       return 0 === FF.processor?.shaderLanguage && (HF.GL_ES = "true"), HF.__VERSION__ = FF.version, HF[FF.platformName] = "true", (0, iF.k)(HF, jF?.isNDCHalfZRange, jF?.yvF, jF?.useExactSrgbConversions), HF
-     }
- 
-     function LF(FF, jF, pF) {
-       let HF;
-       for (DF.length = 0; null !== (HF = ZF.exec(FF));) DF.push(HF);
-       let oF = [FF],
-         vF = !1;
-       for (const tF of DF) {
-         let FF = tF[1];
-         if (-1 !== FF.indexOf("__decl__") && (FF = FF.replace(yF, ""), jF.supportsUniformBuffers && (FF = FF.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), FF += "Declaration"), !jF.includesShadersStore[FF]) {
-           const HF = jF.shadersRepository + "ShadersInclude/" + FF + ".fx";
-           return void xF.loadFile(HF, (HF => {
-             jF.includesShadersStore[FF] = HF, LF(oF.join(""), jF, pF)
-           }))
-         } {
- ... (28 more removed lines; see GitHub link above)
+       _matchModifiers(VV, XV) {
+         return !VV || (void 0 === VV.ctrl || VV.ctrl === (XV?.ctrl ?? !1)) && ((void 0 === VV.shift || VV.shift === (XV?.shift ?? !1)) && (void 0 === VV.alt || VV.alt === (XV?.alt ?? !1)))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L645-L651` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L806-L808) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L645-L651)

```diff
-       DF.length = 0;
-       const WF = oF.join("");
-       vF ? LF(WF.toString(), jF, pF) : pF(WF)
-     }
-     const xF = {
-       loadFile: (FF, jF, pF, HF, oF, vF) => {
-         throw (0, gF.l)("FileTools")
+       _entryModifiersMatch(VV, XV) {
+         if (!XV) return !VV;
+         return void 0 !== XV.ctrl || void 0 !== XV.shift || void 0 !== XV.alt ? (void 0 === XV.ctrl || VV?.ctrl === XV.ctrl) && ((void 0 === XV.shift || VV?.shift === XV.shift) && (void 0 === XV.alt || VV?.alt === XV.alt)) : !VV || void 0 === VV.ctrl && void 0 === VV.shift && voi … [truncated]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L655` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L812) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L655)

```diff
-   42691: (FF, jF, pF) => {
+   43542: (VV, XV, PV) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L658-L661` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L815) · [Before (L658-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L658-L661)

```diff
-       h: () => vF,
-       k: () => tF,
-       l: () => WF,
-       o: () => KF
+       h: () => TV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L663-L680` → after: `L817-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L817-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L817-L853) · [Before (L663-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L663-L680)

```diff
-     var HF = pF(42697);
-     const oF = {};
- 
-     function vF(FF, jF) {
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (jF ? jF + "\n" : "") + FF
-     }
- 
-     function WF(FF, jF, pF, vF, WF, tF, KF) {
-       const zF = KF || oF.loadFile;
-       if (!zF) throw (0, HF.l)("FileTools");
-       return zF(FF, jF, pF, vF, WF, tF)
-     }
- 
-     function tF(FF, jF, pF, HF) {
-       if (FF) return jF ? FF.IS_NDC_HALF_ZRANGE = "" : delete FF.IS_NDC_HALF_ZRANGE, pF ? FF.USE_REVERSE_DEPTHBUFFER = "" : delete FF.USE_REVERSE_DEPTHBUFFER, void(HF ? FF.USE_EXACT_SRGB_CONVERSIONS = "" : delete FF.USE_EXACT_SRGB_CONVERSIONS);
-       {
- ... (2 more removed lines; see GitHub link above)
+     var tV = PV(43335),
+       pV = PV(43343),
+       fV = PV(43544),
+       IV = PV(39969),
+       SV = PV(39975),
+       gV = PV(43552),
+       jV = PV(43549),
+       ZV = PV(43560),
+       cV = PV(43563);
+     class bV extends ZV.b {
+       constructor(VV, XV, PV) {
+         super(VV, XV, PV), this.input = new cV.c({
+           translate: (VV, XV, PV) => {
+             this.panAccumulatedPixels.x += VV, this.panAccumulatedPixels.y += XV, this.panAccumulatedPixels.z += PV
+           },
+           rotate: (VV, XV) => {
+ ... (21 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L684-L727` → after: `L1070-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1070-L1071) · [Before (L684-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L684-L727)

```diff
-     function KF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         HF = arguments.length > 3 ? arguments[3] : void 0;
-       switch (FF) {
-         case 3: {
-           const FF = new Int8Array(jF);
-           return HF && FF.set(new Int8Array(HF)), FF
-         }
-         case 0: {
-           const FF = new Uint8Array(jF);
-           return HF && FF.set(new Uint8Array(HF)), FF
-         }
-         case 4: {
-           const FF = "number" !== typeof jF ? new Int16Array(jF) : new Int16Array(pF ? jF / 2 : jF);
-           return HF && FF.set(new Int16Array(HF)), FF
-         }
- ... (28 more removed lines; see GitHub link above)
+     function nV() {
+       wV || (wV = !0, jV.e.AddNodeConstructor("TargetCamera", ((VV, XV) => () => new TV(VV, IV.o.Zero(), XV))))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L730` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1074) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L730)

```diff
-   42697: (FF, jF, pF) => {
+   43291: (VV, XV, PV) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L732-L735` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1076) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L732-L735)

```diff
-       d: () => zF,
-       h: () => CF,
-       k: () => KF,
-       l: () => oF
+       d: () => fV
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L737-L759` → after: `L1078-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1078-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1078-L1079) · [Before (L737-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L737-L759)

```diff
-     const HF = {};
- 
-     function oF(FF) {
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !HF[FF]) return HF[FF] = !0, `${FF} needs to be imported before as it contains a side-effect required by your code.`
-     }
-     const vF = {};
-     let WF = !1,
-       tF = 0;
- 
-     function KF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const HF = function() {
-         if ((pF || WF) && 0 === tF) {
-           const pF = `${FF}.${jF}`;
-           vF[pF] || (vF[pF] = !0, console.warn(`[Babylon.js] ${pF}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
-         }
- ... (7 more removed lines; see GitHub link above)
+     var tV = PV(43238);
+     let pV = !1;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L779` → after: `L1082-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1082-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1082-L1096) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L779)

```diff
-       return "undefined" !== typeof window
+       pV || (pV = !0, tV.d.prototype.getInputElement = function() {
+         return this._renderingCanvas
+       }, tV.d.prototype.getRenderingCanvasClientRect = function() {
+         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
+       }, tV.d.prototype.getInputElementClientRect = function() {
+         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
+       }, tV.d.prototype.getAspectRatio = function(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const PV = VV.viewport;
+         return this.getRenderWidth(XV) * PV.width / (this.getRenderHeight(XV) * PV.height)
+       }, tV.d.prototype.getScreenAspectRatio = function() {
+         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
+       }, tV.d.prototype._verifyPointerLock = function() {
+         this._onPointerLockChange?.()
+       })
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L783` → after: `L1124-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1124-L1144) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L783)

```diff
-       return "undefined" !== typeof navigator
+       pV || (pV = !0, tV.d.prototype.getRenderPassNames = function() {
+         return this._renderPassNames
+       }, tV.d.prototype.getCurrentRenderPassName = function() {
+         return this._renderPassNames[this.currentRenderPassId]
+       }, tV.d.prototype.createRenderPassId = function(VV) {
+         const XV = ++tV.d._RenderPassIdCounter;
+         return this._renderPassNames[XV] = VV ?? "NONAME", XV
+       }, tV.d.prototype.releaseRenderPassId = function(VV) {
+         this._renderPassNames[VV] = void 0;
+         for (let XV = 0; XV < this.scenes.length; ++XV) {
+           const PV = this.scenes[XV];
+           for (let XV = 0; XV < PV.meshes.length; ++XV) {
+             const tV = PV.meshes[XV];
+             if (tV._releaseRenderPassId(VV), tV.YF)
+               for (let XV = 0; XV < tV.YF.length; ++XV) {
+                 tV.YF[XV]._removeDrawWrapper(VV)
+ ... (5 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L787-L794` → after: `L1161-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1161-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1161-L1173) · [Before (L787-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L787-L794)

```diff
-       return "undefined" !== typeof document
-     }
- 
-     function WF(FF) {
-       let jF = "",
-         pF = FF.firstChild;
-       for (; pF;) 3 === pF.nodeType && (jF += pF.textContent), pF = pF.nextSibling;
-       return jF
+       pV || (pV = !0, tV.ThinEngine.prototype.setAlphaMode = function(VV) {
+         let XV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         if (this._alphaMode[PV] === VV) {
+           if (!XV) {
+             const XV = 0 === VV;
+             this.depthCullingState.depthMask !== XV && (this.depthCullingState.depthMask = XV)
+           }
+           return
+         }
+         const tV = 0 === VV;
+         this._alphaState.setAlphaBlend(!tV, PV), this._alphaState.setAlphaMode(VV, PV), XV || (this.depthCullingState.depthMask = tV), this._alphaMode[PV] = VV
+       })
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L803-L822` → after: `L1176-L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1176-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1176-L1283) · [Before (L803-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L803-L822)

```diff
-   42867: (FF, jF, pF) => {
-     pF.d(jF, {
-       d: () => HF,
-       g: () => oF,
-       i: () => vF
-     });
-     class HF extends Error {}
-     HF._setPrototypeOf = Object.setPrototypeOf || ((FF, jF) => (FF.__proto__ = jF, FF));
-     const oF = {
-       MeshInvalidPositionsError: 0,
-       UnsupportedTextureError: 1e3,
-       GLTFLoaderUnexpectedMagicError: 2e3,
-       SceneLoaderError: 3e3,
-       LoadFileError: 4e3,
-       RequestFileError: 4001,
-       ReadFileError: 4002
- ... (4 more removed lines; see GitHub link above)
+   43309: (VV, XV, PV) => {
+     var tV = PV(43171),
+       pV = PV(41666),
+       fV = PV(43178),
+       IV = PV(43311),
+       SV = PV(43282);
+     class gV extends IV.e {
+       setDepthStencilTexture(VV) {
+         let XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (super.setDepthStencilTexture(VV, XV), !VV) return;
+         const PV = this._engine,
+           tV = this._context,
+           pV = VV._hardwareTexture;
+         if (pV && VV._autoMSAAManagement && this._MSAAFramebuffer) {
+           const XV = PV._currentFramebuffer;
+           PV._bindUnboundFramebuffer(this._MSAAFramebuffer), tV.framebufferRenderbuffer(tV.FRAMEBUFFER, (0, SV.d)(VV.format) ? tV.DEPTH_STENCIL_ATTACHMENT : tV.DEPTH_ATTACHMENT, tV.RENDERBUFFER, pV.getMSAARenderBuffer()), PV._bindUnboundFramebuffer(XV)
+ ... (92 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L826` → after: `L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1363) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L826)

```diff
-   42853: (FF, jF, pF) => {
+   43156: (VV, XV, PV) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L828-L837` → after: `L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1365) · [Before (L828-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L828-L837)

```diff
-       e: () => TF,
-       f: () => RF,
-       j: () => QF,
-       m: () => IF,
-       q: () => YF,
-       u: () => bF,
-       y: () => OF,
-       B: () => VF,
-       E: () => XF,
-       H: () => DF
+       d: () => tV.d
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L839-L855` → after: `L1367-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1367-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1367-L1404) · [Before (L839-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L839-L855)

```diff
-     var HF = pF(42860),
-       oF = pF(42680),
-       vF = pF(39429);
-     class WF {}
-     WF.FilesToLoad = {};
-     var tF = pF(42867),
-       KF = pF(42869),
-       zF = pF(39427),
-       CF = pF(42691),
-       qF = pF(42699),
-       gF = pF(41093),
-       iF = pF(42701),
-       lF = pF(42878);
-     const sF = new RegExp(/^data:([^,]+\/[^,]+)?;base64,/i);
-     class ZF extends tF.i {
-       constructor(FF, jF) {
- ... (1 more removed lines; see GitHub link above)
+     var tV = PV(43165);
+     (0, PV(43298).d)();
+     var pV = PV(43178);
+     let fV = !1;
+     ! function() {
+       if (fV) return;
+       fV = !0;
+       const VV = new WeakMap,
+         XV = new WeakMap,
+         PV = new WeakMap,
+         tV = new WeakMap;
+       pV.ThinEngine.prototype.getAlphaToCoverage = function() {
+         return VV.get(this) ?? !1
+       }, pV.ThinEngine.prototype.setAlphaToCoverage = function(PV) {
+         (VV.get(this) !== PV || this._gl && XV.get(this) !== this._gl) && (VV.set(this, PV), this._gl && (PV ? this._gl.enable(this._gl.SAMPLE_ALPHA_TO_COVERAGE) : this._gl.disable(this._gl.SAMPLE_ALPHA_TO_COVERAGE), XV.set(this, this._gl)))
+       }, Object.defineProperty(pV.ThinEngine.prototype, "currentSampleCount", {
+ ... (22 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L857-L860` → after: `L1406-L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1406-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1406-L1417) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L857-L860)

```diff
-     }
-     class yF extends tF.i {
-       constructor(FF, jF) {
-         super(FF, tF.g.RequestFileError), this.request = jF, this.name = "RequestFileError", tF.d._setPrototypeOf(this, yF.prototype)
+ 
+       function XV(VV) {
+         return function(XV, PV, tV, pV, fV, SV, gV, jV) {
+           let ZV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             cV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0;
+           const bV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             kV = VV ? 10 : 11,
+             LV = new IV.e(this, kV);
+           LV.baseWidth = PV, LV.baseHeight = tV, LV.baseDepth = pV, LV.width = PV, LV.height = tV, LV.depth = pV, LV.format = fV, LV.type = cV, LV.generateMipMaps = SV, LV.samplingMode = jV, VV ? LV.is3D = !0 : LV.is2DArray = !0, this._doNotHandleContextLost || (LV._bufferView =  … [truncated]
+           const TV = this._getSamplingParameters(jV, SV);
+           return this._gl.texParameteri(bV, this._gl.TEXTURE_MAG_FILTER, TV.mag), this._gl.texParameteri(bV, this._gl.TEXTURE_MIN_FILTER, TV.min), SV && this._gl.generateMipmap(bV), this._bindTextureDirectly(bV, null), this._internalTexturesCache.push(LV), LV
+         }
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L862-L865` → after: `L1419-L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1419-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1419-L1429) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L862-L865)

```diff
-     }
-     class JF extends tF.i {
-       constructor(FF, jF) {
-         super(FF, tF.g.ReadFileError), this.file = jF, this.name = "ReadFileError", tF.d._setPrototypeOf(this, JF.prototype)
+ 
+       function PV(VV) {
+         return function(XV, PV, tV, pV) {
+           let fV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+             IV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+           const SV = VV ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
+             gV = this._getWebGLTextureType(IV),
+             jV = this._getInternalFormat(tV),
+             ZV = this._getRGBABufferInternalSizedFormat(IV, tV);
+           this._bindTextureDirectly(SV, XV, !0), this._unpackFlipY(void 0 === pV || !!pV), this._doNotHandleContextLost || (XV._bufferView = PV, XV.format = tV, XV.invertY = pV, XV._compression = fV), XV.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), fV && … [truncated]
+         }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L867-L914` → after: `L1431-L1465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1431-L1465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1431-L1465) · [Before (L867-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L867-L914)

```diff
-     }
-     const RF = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (pF, HF, oF) => 0 !== HF.status || oF >= FF || -1 !== pF.indexOf("file:") ? -1 : Math.pow(2, oF) * jF
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: FF => FF,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: FF => FF,
-         CleanUrl: FF => FF = FF.replace(/#/gm, "%23")
-       },
- ... (32 more removed lines; see GitHub link above)
+       jV || (jV = !0, pV.ThinEngine.prototype.updateRawTexture = function(VV, XV, PV, tV) {
+         let pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+           fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
+           IV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+         if (!VV) return;
+         const SV = this._getRGBABufferInternalSizedFormat(fV, PV, IV),
+           gV = this._getInternalFormat(PV),
+           jV = this._getWebGLTextureType(fV);
+         this._bindTextureDirectly(this._gl.TEXTURE_2D, VV, !0), this._unpackFlipY(void 0 === tV || !!tV), this._doNotHandleContextLost || (VV._bufferView = XV, VV.format = PV, VV.type = fV, VV.invertY = tV, VV._compression = pV), VV.width % 4 !== 0 && this._gl.pixelStorei(this._g … [truncated]
+       }, pV.ThinEngine.prototype.createRawTexture = function(VV, XV, PV, tV, pV, fV, SV) {
+         let gV = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+           jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+           ZV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10];
+         const cV = new IV.e(this, 3);
+         cV.baseWidth = XV, cV.baseHeight = PV, cV.width = XV, cV.height = PV, cV.format = tV, cV.generateMipMaps = pV, cV.samplingMode = SV, cV.invertY = fV, cV._compression = gV, cV.type = jV, cV._useSRGBBuffer = this._getUseSRGBBuffer(ZV, !pV), this._doNotHandleContextLost || ( … [truncated]
+         const bV = this._getSamplingParameters(SV, pV);
+ ... (19 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L917-L992` → after: `L1479-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1479-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1479-L1493) · [Before (L917-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L917-L992)

```diff
-         if (FF instanceof ArrayBuffer || ArrayBuffer.isView(FF))
-           if ("undefined" !== typeof Blob && "undefined" !== typeof URL) {
-             let jF;
-             jF = FF instanceof ArrayBuffer ? FF : (0, lF.h)(FF), vF = URL.createObjectURL(new Blob([jF], {
-               type: tF
-             })), gF = !0
-           } else vF = `data:${tF};base64,` + (0, KF.k)(FF);
-         else FF instanceof Blob ? (vF = URL.createObjectURL(FF), gF = !0) : (vF = RF.CleanUrl(FF), vF = RF.PreprocessUrl(vF));
-         const iF = jF => {
-           if (pF) {
-             const HF = vF || FF.toString();
-             pF(`Error while trying to load image: ${0===HF.indexOf("http")||HF.length<=128?HF:HF.slice(0,128)+"..."}`, jF)
-           }
-         };
-         if (qF?._features.forceBitmapOverHTMLImageElement) return YF(vF, (HF => {
-           qF.createImageBitmap(new Blob([HF], {
- ... (60 more removed lines; see GitHub link above)
+         cV === jV.RGB && (cV = jV.RGBA, kV = !0), this._bindTextureDirectly(jV.TEXTURE_CUBE_MAP, XV, !0), this._unpackFlipY(void 0 === fV || !!fV), XV.width % 4 !== 0 && jV.pixelStorei(jV.UNPACK_ALIGNMENT, 1);
+         for (let gV = 0; gV < 6; gV++) {
+           let tV = PV[gV];
+           IV ? jV.compressedTexImage2D(jV.TEXTURE_CUBE_MAP_POSITIVE_X + gV, SV, this.getCaps().s3tc[IV], XV.width, XV.height, 0, tV) : (kV && (tV = VV(tV, XV.width, XV.height, pV)), jV.texImage2D(jV.TEXTURE_CUBE_MAP_POSITIVE_X + gV, SV, bV, XV.width, XV.height, 0, cV, ZV, tV))
+         }(!this.needPOTTextures || (0, gV.d)(XV.width) && (0, gV.d)(XV.height)) && XV.generateMipMaps && 0 === SV && this._gl.generateMipmap(this._gl.TEXTURE_CUBE_MAP), this._bindTextureDirectly(this._gl.TEXTURE_CUBE_MAP, null), XV.isReady = !0
+       }, pV.ThinEngine.prototype.createRawCubeTextureFromUrl = function(XV, PV, tV, pV, fV, IV, SV, gV) {
+         let jV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+           ZV = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : null,
+           cV = arguments.length > 10 && void 0 !== arguments[10] ? arguments[10] : 3,
+           bV = arguments.length > 11 && void 0 !== arguments[11] && arguments[11];
+         const kV = this._gl,
+           LV = this.createRawCubeTexture(null, tV, pV, fV, !IV, bV, cV, null);
+         PV?.addPendingData(LV), LV.url = XV, LV.isReady = !1, this._internalTexturesCache.push(LV);
+         const TV = (VV, XV) => {
+             PV?.removePendingData(LV), ZV && ZV(VV ? VV.status + " " + VV.statusText : "Failed to parse texture data", XV)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L994-L1007` → after: `L1495-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1495-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1495-L1512) · [Before (L994-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L994-L1007)

```diff
-           XF = () => {
-             oF && oF.loadImage(vF, sF)
-           };
-         if (!JF && !bF && oF && oF.enableTexturesOffline) oF.open(XF, OF);
-         else {
-           if (-1 !== vF.indexOf("file:")) {
-             const FF = decodeURIComponent(vF.substring(5).toLowerCase());
-             if (WF.FilesToLoad[FF] && "undefined" !== typeof URL) {
-               try {
-                 let jF;
-                 try {
-                   jF = URL.createObjectURL(WF.FilesToLoad[FF])
-                 } catch (QF) {
-                   jF = URL.createObjectURL(WF.FilesToLoad[FF])
+           wV = async XV => {
+             if (!LV._hardwareTexture) return;
+             const tV = SV(XV);
+             if (!tV) return;
+             const IV = tV instanceof Promise ? await tV : tV,
+               ZV = LV.width;
+             if (gV) {
+               const XV = this._getWebGLTextureType(fV);
+               let PV = this._getInternalFormat(pV);
+               const tV = this._getRGBABufferInternalSizedFormat(fV);
+               let SV = !1;
+               PV === kV.RGB && (PV = kV.RGBA, SV = !0), this._bindTextureDirectly(kV.TEXTURE_CUBE_MAP, LV, !0), this._unpackFlipY(!1);
+               const jV = gV(IV);
+               for (let pV = 0; pV < jV.length; pV++) {
+                 const IV = ZV >> pV;
+                 for (let gV = 0; gV < 6; gV++) {
+ ... (2 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1013-L1024` → after: `L1515-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1515-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1515-L1517) · [Before (L1013-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1013-L1024)

```diff
-               return sF
-             }
-           }
-           OF()
-         }
-         return sF
-       },
-       OF = (FF, jF, pF, HF, oF) => {
-         const WF = new FileReader,
-           tF = {
-             onCompleteObservable: new vF.d,
-             abort: () => WF.abort()
+               this._bindTextureDirectly(kV.TEXTURE_CUBE_MAP, null)
+             } else this.updateRawCubeTexture(LV, IV, pV, fV, bV);
+             LV.isReady = !0, PV?.removePendingData(LV), LV.onLoadedObservable.notifyObservers(LV), LV.onLoadedObservable.clear(), jV && jV()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1026-L1042` → after: `L1519-L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1519-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1519-L1650) · [Before (L1026-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1026-L1042)

```diff
-         return WF.onloadend = () => tF.onCompleteObservable.notifyObservers(tF), oF && (WF.onerror = () => {
-           oF(new JF(`Unable to read ${FF.name}`, FF))
-         }), WF.onload = FF => {
-           jF(FF.target.result)
-         }, pF && (WF.onprogress = pF), HF ? WF.readAsArrayBuffer(FF) : WF.readAsText(FF), tF
-       },
-       YF = (FF, jF, pF, HF, oF, KF, zF) => {
-         if (FF.name) return OF(FF, jF, pF, oF, KF ? FF => {
-           KF(void 0, FF)
-         } : void 0);
-         const CF = FF;
-         if (-1 !== CF.indexOf("file:")) {
-           let FF = decodeURIComponent(CF.substring(5).toLowerCase());
-           0 === FF.indexOf("./") && (FF = FF.substring(2));
-           const HF = WF.FilesToLoad[FF];
-           if (HF) return OF(HF, jF, pF, oF, KF ? FF => KF(void 0, new ZF(FF.message, FF.file)) : void 0)
- ... (1 more removed lines; see GitHub link above)
+         return this._loadFile(XV, (VV => {
+           wV(VV).catch((VV => {
+             TV(void 0, VV)
+           }))
+         }), void 0, PV?.offlineProvider, !0, TV), LV
+       }, pV.ThinEngine.prototype.createRawTexture2DArray = XV(!1), pV.ThinEngine.prototype.createRawTexture3D = XV(!0), pV.ThinEngine.prototype.updateRawTexture2DArray = PV(!1), pV.ThinEngine.prototype.updateRawTexture3D = PV(!0))
+     }();
+     var ZV = PV(43212);
+     let cV = !1;
+     cV || (cV = !0, pV.ThinEngine.prototype._readTexturePixelsSync = function(VV, XV, PV) {
+       let tV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1,
+         pV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0,
+         fV = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+         IV = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         SV = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+         gV = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 0,
+ ... (116 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1044-L1060` → after: `L1652-L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1652-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1652-L1668) · [Before (L1044-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1044-L1060)

```diff
-           match: qF,
-           type: lF
-         } = MF(CF);
-         if (qF) {
-           const FF = {
-             onCompleteObservable: new vF.d,
-             abort: () => () => {}
-           };
-           try {
-             const FF = oF ? TF(CF) : LF(CF);
-             jF(FF, void 0, lF)
-           } catch (tF) {
-             KF ? KF(void 0, tF) : gF.e.Error(tF.message || "Failed to parse the Data URL")
-           }
-           return iF.e.SetImmediate((() => {
-             FF.onCompleteObservable.notifyObservers(FF)
- ... (1 more removed lines; see GitHub link above)
+           DDSTools: bV
+         } = await PV.e(642).then((() => PV(55517))), kV = [];
+         for (let PV = 0; PV < 3; PV++) {
+           const fV = 1 - PV / 2,
+             cV = pV,
+             LV = Math.log2(ZV) * tV + pV,
+             TV = cV + (LV - cV) * fV,
+             nV = Math.round(Math.min(Math.max(TV, 0), LV)),
+             eV = new IV.e(this, 2);
+           if (eV.type = gV.type, eV.format = gV.format, eV.width = Math.pow(2, Math.max(Math.log2(ZV) - nV, 0)), eV.height = eV.width, eV.isCube = !0, eV._cachedWrapU = 0, eV._cachedWrapV = 0, this._bindTextureDirectly(jV.TEXTURE_CUBE_MAP, eV, !0), eV.samplingMode = 2, jV.texPara … [truncated]
+             const XV = VV.info,
+               PV = VV.data;
+             this._unpackFlipY(XV.isCompressed), bV.UploadDDSLevels(this, eV, PV, XV, !0, 6, nV)
+           } else SV.d.Warn("DDS is the only prefiltered cube map supported so far.");
+           this._bindTextureDirectly(jV.TEXTURE_CUBE_MAP, null);
+           const sV = new wV.b(XV);
+ ... (1 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1062-L1066` → after: `L1670-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1670-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1670-L1709) · [Before (L1062-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1062-L1066)

```diff
-         return XF(CF, ((FF, pF) => {
-           jF(FF, pF?.responseURL, pF?.getResponseHeader("content-type"))
-         }), pF, HF, oF, KF ? FF => {
-           KF(FF.request, new ZF(FF.message, FF.request))
-         } : void 0, zF)
+         gV._lodTextureHigh = kV[2], gV._lodTextureMid = kV[1], gV._lodTextureLow = kV[0], fV && fV(gV)
+       }), gV, jV, ZV, cV, tV, pV, null, void 0, !1, bV)
+     });
+     var eV = PV(43260);
+     let sV = !1;
+     sV || (sV = !0, pV.ThinEngine.prototype.createUniformBuffer = function(VV, XV) {
+       const PV = this._gl.createBuffer();
+       if (!PV) throw new Error("Unable to create uniform buffer");
+       const tV = new eV.c(PV);
+       return this.bindUniformBuffer(tV), VV instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, VV, this._gl.STATIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(VV), this._gl.STATIC_DRAW), this.bindUniformBuffer(null), tV.references = 1 … [truncated]
+     }, pV.ThinEngine.prototype.createDynamicUniformBuffer = function(VV, XV) {
+       const PV = this._gl.createBuffer();
+       if (!PV) throw new Error("Unable to create dynamic uniform buffer");
+       const tV = new eV.c(PV);
+       return this.bindUniformBuffer(tV), VV instanceof Float32Array ? this._gl.bufferData(this._gl.UNIFORM_BUFFER, VV, this._gl.DYNAMIC_DRAW) : this._gl.bufferData(this._gl.UNIFORM_BUFFER, new Float32Array(VV), this._gl.DYNAMIC_DRAW), this.bindUniformBuffer(null), tV.references = … [truncated]
+     }, pV.ThinEngine.prototype.updateUniformBuffer = function(VV, XV, PV, tV) {
+ ... (24 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1068-L1138` → after: `L1711-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1711-L1712) · [Before (L1068-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1068-L1138)

```diff
-       XF = (FF, jF, pF, WF, tF, KF, CF) => {
-         null !== WF && (WF ?? (WF = zF.e.LastCreatedScene?.offlineProvider)), FF = RF.CleanUrl(FF), FF = RF.PreprocessUrl(FF);
-         const qF = RF.BaseUrl + FF;
-         let iF = !1;
-         const lF = {
-             onCompleteObservable: new vF.d,
-             abort: () => iF = !0
-           },
-           sF = () => {
-             let FF, vF = new HF.e,
-               WF = null;
-             const zF = () => {
-               vF && (pF && vF.removeEventListener("progress", pF), FF && vF.removeEventListener("readystatechange", FF), vF.removeEventListener("loadend", sF))
-             };
-             let sF = () => {
-               zF(), lF.onCompleteObservable.notifyObservers(lF), lF.onCompleteObservable.clear(), pF = void 0, FF = null, sF = null, KF = void 0, CF = void 0, jF = void 0
- ... (55 more removed lines; see GitHub link above)
+       set: function(VV) {
+         this._loadingScreen = VV
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1140-L1169` → after: `L1714-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1714-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1714-L1718) · [Before (L1140-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1140-L1169)

```diff
-       QF = FF => {
-         const {
-           match: jF,
-           type: pF
-         } = MF(FF);
-         if (jF) return pF || void 0;
-         const HF = FF.lastIndexOf(".");
-         switch (FF.substring(HF + 1).toLowerCase()) {
-           case "glb":
-             return "model/gltf-binary";
-           case "bin":
-             return "application/octet-stream";
-           case "hV":
-             return "model/gltf+json";
-           case "jpg":
-           case "jpeg":
- ... (14 more removed lines; see GitHub link above)
+       enumerable: !0,
+       configurable: !0
+     }), Object.defineProperty(UV.d.prototype, "loadingUIText", {
+       set: function(VV) {
+         this.loadingScreen.loadingUIText = VV
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1171-L1234` → after: `L1720-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1720-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1720-L1728) · [Before (L1171-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1171-L1234)

```diff
-       mF = () => "undefined" !== typeof location && "file:" === location.protocol,
-       IF = FF => sF.test(FF),
-       MF = FF => {
-         const jF = sF.exec(FF);
-         if (null === jF || 0 === jF.length) return {
-           match: !1,
-           type: ""
-         };
-         return {
-           match: !0,
-           type: jF[0].replace("data:", "").replace(";base64,", "")
-         }
-       };
- 
-     function TF(FF) {
-       return (0, KF.e)(FF.split(",")[1])
- ... (48 more removed lines; see GitHub link above)
+       enumerable: !0,
+       configurable: !0
+     }), Object.defineProperty(UV.d.prototype, "loadingUIBackgroundColor", {
+       set: function(VV) {
+         this.loadingScreen.loadingUIBackgroundColor = VV
+       },
+       enumerable: !0,
+       configurable: !0
+     })), (0, PV(43291).d)();
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1236-L1239` → after: `L1730-L1828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1730-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1730-L1828) · [Before (L1236-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1236-L1239)

```diff
- 
-     function VF() {
-       aF || (aF = !0, fF(TF, LF, RF, IF, mF, YF, bF, OF, XF, DF), CF.d.loadFile = YF, CF.d.loadImage = bF, qF.n.loadFile = YF)
-     }
+     lV || (lV = !0, UV.d.prototype.getInputElement = function() {
+       return this._renderingCanvas
+     }, UV.d.prototype.getDepthFunction = function() {
+       return this._depthCullingState.depthFunc
+     }, UV.d.prototype.setDepthFunction = function(VV) {
+       this._depthCullingState.depthFunc = VV
+     }, UV.d.prototype.setDepthFunctionToGreater = function() {
+       this.setDepthFunction(516)
+     }, UV.d.prototype.setDepthFunctionToGreaterOrEqual = function() {
+       this.setDepthFunction(518)
+     }, UV.d.prototype.setDepthFunctionToLess = function() {
+       this.setDepthFunction(513)
+     }, UV.d.prototype.setDepthFunctionToLessOrEqual = function() {
+       this.setDepthFunction(515)
+     }, UV.d.prototype.getDepthWrite = function() {
+       return this._depthCullingState.depthMask
+ ... (83 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1241` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1830) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1241)

```diff
-   42882: (FF, jF, pF) => {
+   43165: (VV, XV, PV) => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1243-L1245` → after: `L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1832) · [Before (L1243-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1243-L1245)

```diff
-       c: () => tF,
-       g: () => vF,
-       k: () => WF
+       d: () => UV
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1247` → after: `L1834-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1834-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1834-L1917) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1247)

```diff
-     let HF = null;
+     var tV = PV(43171),
+       pV = PV(39991),
+       fV = PV(43178),
+       IV = PV(43247);
+     class SV {
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 30;
+         this._enabled = !0, this._rollingFrameTime = new gV(VV)
+       }
+       sampleFrame() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IV.d.Now;
+         if (this._enabled) {
+           if (null != this._lastFrameTimeMs) {
+             const XV = VV - this._lastFrameTimeMs;
+             this._rollingFrameTime.add(XV)
+           }
+ ... (68 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1249` → after: `L1919-L1940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1919-L1940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1919-L1940) · [Before (L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1249)

```diff
-     function oF() {
+     function LV(VV) {
+       const XV = function(VV) {
+         if (!(0, kV.f)() || !document.body) return null;
+         const XV = document.createElement("span");
+         XV.textContent = "Hg", XV.style.font = VV;
+         const PV = document.createElement("div");
+         PV.style.display = "inline-block", PV.style.width = "1px", PV.style.height = "0px", PV.style.verticalAlign = "bottom";
+         const tV = document.createElement("div");
+         let pV, fV;
+         tV.style.whiteSpace = "nowrap", tV.appendChild(XV), tV.appendChild(PV), document.body.appendChild(tV);
+         try {
+           fV = PV.getBoundingClientRect().top - XV.getBoundingClientRect().top, PV.style.verticalAlign = "baseline", pV = PV.getBoundingClientRect().top - XV.getBoundingClientRect().top
+         } finally {
+           document.body.removeChild(tV)
+         }
+         const IV = {
+ ... (6 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1251-L1283` → after: `L1942-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1942-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1942-L1977) · [Before (L1251-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1251-L1283)

```diff
-       const FF = new ArrayBuffer(4),
-         jF = new Float32Array(FF),
-         pF = new Uint32Array(FF),
-         oF = new Uint32Array(512),
-         vF = new Uint32Array(512);
-       for (let HF = 0; HF < 256; ++HF) {
-         const FF = HF - 127;
-         FF < -24 ? (oF[HF] = 0, oF[256 | HF] = 32768, vF[HF] = 24, vF[256 | HF] = 24) : FF < -14 ? (oF[HF] = 1024 >> -FF - 14, oF[256 | HF] = 1024 >> -FF - 14 | 32768, vF[HF] = -FF - 1, vF[256 | HF] = -FF - 1) : FF <= 15 ? (oF[HF] = FF + 15 << 10, oF[256 | HF] = FF + 15 << 10 | 3 … [truncated]
-       }
-       const WF = new Uint32Array(2048),
-         tF = new Uint32Array(64),
-         KF = new Uint32Array(64);
-       for (let HF = 1; HF < 1024; ++HF) {
-         let FF = HF << 13,
-           jF = 0;
-         for (; 0 === (8388608 & FF);) FF <<= 1, jF -= 8388608;
- ... (17 more removed lines; see GitHub link above)
+       const PV = function(VV) {
+         let XV = null;
+         try {
+           "undefined" !== typeof OffscreenCanvas ? XV = new OffscreenCanvas(64, 64) : (0, kV.f)() && "function" === typeof document.createElement && (XV = document.createElement("canvas"), XV.width = 64, XV.height = 64);
+           const PV = XV?.getContext("2d");
+           if (!PV) return null;
+           PV.font = VV;
+           const tV = PV.measureText("Hg"),
+             pV = Number(tV.actualBoundingBoxAscent ?? tV.fontBoundingBoxAscent),
+             fV = Number(tV.actualBoundingBoxDescent ?? tV.fontBoundingBoxDescent),
+             IV = {
+               ascent: pV,
+               height: pV + fV,
+               descent: fV
+             };
+           return TV(IV) ? IV : null
+ ... (20 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1288-L1292` → after: `L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1981) · [Before (L1288-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1288-L1292)

```diff
-       const jF = oF();
-       jF.floatView[0] = FF;
-       const pF = jF.uint32View[0],
-         HF = pF >> 23 & 511;
-       return jF.baseTable[HF] + ((8388607 & pF) >> jF.shiftTable[HF])
+       return Number.isFinite(VV.ascent) && Number.isFinite(VV.height) && Number.isFinite(VV.descent) && VV.height > 0
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1296-L1337` → after: `L1985-L1989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1985-L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1985-L1989) · [Before (L1296-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1296-L1337)

```diff
-       const jF = oF();
-       return jF.uint32View[0] = jF.mantissaTable[jF.offsetTable[FF >> 10] + (1023 & FF)] + jF.exponentTable[FF >> 10], jF.floatView[0]
-     }
-   },
-   42869: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => vF,
-       h: () => oF,
-       k: () => HF
-     });
-     const HF = FF => {
-         const jF = ArrayBuffer.isView(FF) ? new Uint8Array(FF.buffer, FF.byteOffset, FF.byteLength) : new Uint8Array(FF);
-         return "function" === typeof jF.toBase64 ? jF.toBase64() : function(FF) {
-           const jF = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let pF, HF, oF, vF, WF, tF, KF, zF = "",
-             CF = 0;
- ... (26 more removed lines; see GitHub link above)
+       if (VV.requestPointerLock) {
+         const XV = VV.requestPointerLock();
+         XV instanceof Promise ? XV.then((() => {
+           VV.focus()
+         })).catch((() => {})) : VV.focus()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1340-L1345` → after: `L1992-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L1992-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L1992-L2276) · [Before (L1340-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1340-L1345)

```diff
- 
-     function vF(FF, jF, pF) {
-       try {
-         if (FF()) return jF(), !0
-       } catch (HF) {
-         return pF?.(HF), !0
+     var nV = PV(43289),
+       eV = PV(43232),
+       sV = PV(43291),
+       YV = PV(43296);
+     class UV extends fV.ThinEngine {
+       static get NpmPackage() {
+         return bV.d.NpmPackage
+       }
+       static get Version() {
+         return bV.d.Version
+       }
+       static get Instances() {
+         return pV.c.Instances
+       }
+       static get LastCreatedEngine() {
+         return pV.c.LastCreatedEngine
+ ... (269 more added lines; see GitHub link above)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1360` → after: `L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2281) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1360)

```diff
-   42860: (FF, jF, pF) => {
+   43311: (VV, XV, PV) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1365-L1366` → after: `L2287-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2287-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2287-L2288) · [Before (L1365-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1365-L1366)

```diff
-       constructor() {
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
+       get depthStencilTexture() {
+         return this._depthStencilTexture
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1368-L1369` → after: `L2290-L2291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2290-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2290-L2291) · [Before (L1368-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1368-L1369)

```diff
-       static get IsCustomRequestAvailable() {
-         return Object.keys(HF.CustomRequestHeaders).length > 0 || HF.CustomRequestModifiers.length > 0
+       setDepthStencilTexture(VV) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = VV, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, V … [truncated]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1371-L1372` → after: `L2293-L2294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2293-L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2293-L2294) · [Before (L1371-L1372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1371-L1372)

```diff
-       static _CleanUrl(FF) {
-         return FF = (FF = FF.replace("file:http:", "http:")).replace("file:https:", "https:")
+       get depthStencilTextureWithStencil() {
+         return this._depthStencilTextureWithStencil
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1374-L1375` → after: `L2296-L2297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2296-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2296-L2297) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1374-L1375)

```diff
-       static _ShouldSkipRequestModifications(FF) {
-         return HF.SkipRequestModificationForBabylonCDN && (FF.includes("preview.babylonjs.com") || FF.includes("cdn.babylonjs.com"))
+       get isCube() {
+         return this._isCube
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1377-L1391` → after: `L2299-L2453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2299-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2299-L2453) · [Before (L1377-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1377-L1391)

```diff
-       static _CollectCustomizations(FF) {
-         const jF = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (HF._ShouldSkipRequestModifications(FF)) return {
-           url: FF,
-           headers: jF
-         };
-         for (const oF in HF.CustomRequestHeaders) {
-           const FF = HF.CustomRequestHeaders[oF];
-           FF && (jF[oF] = FF)
-         }
-         const pF = {
-           setRequestHeader: (FF, pF) => {
-             jF[FF] = pF
+       get isMulti() {
+         return this._isMulti
+       }
+       get is2DArray() {
+         return this.layers > 0
+       }
+       get is3D() {
+         return this.depth > 0
+       }
+       get size() {
+         return this.width
+       }
+       get width() {
+         return this._size.width ?? this._size
+       }
+       get height() {
+ ... (139 more added lines; see GitHub link above)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1393-L1397` → after: `L2455-L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2455-L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2455-L2466) · [Before (L1393-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1393-L1397)

```diff
-         };
-         for (const oF of HF.CustomRequestModifiers) {
-           if (HF._ShouldSkipRequestModifications(FF)) break;
-           const jF = oF(pF, FF);
-           "string" === typeof jF && (FF = jF)
+         } else {
+           const XV = {};
+           if (XV.generateDepthBuffer = this._generateDepthBuffer, XV.generateMipMaps = this.texture?.generateMipMaps ?? !1, XV.generateStencilBuffer = this._generateStencilBuffer, XV.samplingMode = this.texture?.samplingMode, XV.type = this.texture?.type, XV.format = this.texture … [truncated]
+           else {
+             const PV = {
+               width: this.width,
+               height: this.height,
+               layers: this.is2DArray || this.is3D ? this.texture?.depth : void 0
+             };
+             VV = this._engine.createRenderTargetTexture(PV, XV)
+           }
+           VV.texture && (VV.texture.isReady = !0)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1399-L1416` → after: `L2468-L2484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2468-L2484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2468-L2484) · [Before (L1399-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1399-L1416)

```diff
-         return {
-           url: FF,
-           headers: jF
-         }
-       }
-       static async FetchAsync(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const pF = jF.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: oF,
-             headers: vF
-           } = HF._CollectCustomizations(HF._CleanUrl(FF), jF.headers ?? {});
-           return await fetch(oF, {
-             method: pF,
-             headers: vF,
- ... (2 more removed lines; see GitHub link above)
+         return VV
+       }
+       _swapRenderTargetWrapper(VV) {
+         if (this._textures && VV._textures)
+           for (let XV = 0; XV < this._textures.length; ++XV) this._textures[XV]._swapAndDie(VV._textures[XV], !1), VV._textures[XV].isReady = !0;
+         this._depthStencilTexture && VV._depthStencilTexture && (this._depthStencilTexture._swapAndDie(VV._depthStencilTexture), VV._depthStencilTexture.isReady = !0), this._textures = null, this._depthStencilTexture = null
+       }
+       _rebuild() {
+         const VV = this._cloneRenderTargetWrapper();
+         if (VV) {
+           if (this._depthStencilTexture) {
+             const XV = this._depthStencilTexture.samplingMode,
+               PV = this._depthStencilTexture.format,
+               tV = 2 === XV || 3 === XV || 11 === XV;
+             VV.createDepthStencilTexture(this._depthStencilTexture._comparisonFunction, tV, this._depthStencilTextureWithStencil, this._depthStencilTexture.samples, PV, this._depthStencilTextureLabel)
+           }
+ ... (1 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1442-L1443` → after: `L2487-L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2487-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2487-L2493) · [Before (L1442-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1442-L1443)

```diff
-       get requestURL() {
-         return this._requestURL
+       releaseTextures() {
+         if (this._textures)
+           for (let VV = 0; VV < this._textures.length; ++VV) this._textures[VV].dispose();
+         this._textures = null
+       }
+       dispose() {
+         arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (this._depthStencilTexture?.dispose(), this._depthStencilTexture = null, this.releaseTextures()), this._engine._releaseRenderTargetWrapper(this)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1445-L1446` → after: `L2495-L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2495-L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2495-L2506) · [Before (L1445-L1446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1445-L1446)

```diff
-       get onprogress() {
-         return this._xhr.onprogress
+     }
+   },
+   43743: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => tV
+     });
+     class tV {
+       static get ForceFullSceneLoadingForIncremental() {
+         return tV._ForceFullSceneLoadingForIncremental
+       }
+       static set ForceFullSceneLoadingForIncremental(VV) {
+         tV._ForceFullSceneLoadingForIncremental = VV
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1448-L1449` → after: `L2508-L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2508-L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2508-L2509) · [Before (L1448-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1448-L1449)

```diff
-       set onprogress(FF) {
-         this._xhr.onprogress = FF
+       static get ShowLoadingScreen() {
+         return tV._ShowLoadingScreen
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1451-L1452` → after: `L2511-L2512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2511-L2512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2511-L2512) · [Before (L1451-L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1451-L1452)

```diff
-       get readyState() {
-         return this._xhr.readyState
+       static set ShowLoadingScreen(VV) {
+         tV._ShowLoadingScreen = VV
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1454-L1455` → after: `L2514-L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2514-L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2514-L2515) · [Before (L1454-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1454-L1455)

```diff
-       get status() {
-         return this._xhr.status
+       static get loggingLevel() {
+         return tV._LoggingLevel
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1457-L1458` → after: `L2517-L2518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2517-L2518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2517-L2518) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       static set loggingLevel(VV) {
+         tV._LoggingLevel = VV
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1460-L1461` → after: `L2520-L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2520-L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2520-L2521) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       static get CleanBoneMatrixWeights() {
+         return tV._CleanBoneMatrixWeights
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1463-L1464` → after: `L2523-L2558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2523-L2558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2523-L2558) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       static set CleanBoneMatrixWeights(VV) {
+         tV._CleanBoneMatrixWeights = VV
+       }
+     }
+     tV._ForceFullSceneLoadingForIncremental = !1, tV._ShowLoadingScreen = !0, tV._CleanBoneMatrixWeights = !1, tV._LoggingLevel = 0
+   },
+   43426: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => IV
+     });
+     var tV = PV(41666);
+     const pV = new Map;
+ 
+     function fV(VV, XV) {
+       (function(VV) {
+         return pV.delete(VV)
+ ... (20 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1466-L1467` → after: `L2560-L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2560-L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2560-L2561) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+       set PPV(VV) {
+         this._subMaterials = VV, this._hookArray(VV)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1469-L1470` → after: `L2563-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2563-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2563-L2564) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       getChildren() {
+         return this.PPV
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1472-L1473` → after: `L2566-L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2566-L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2566-L2567) · [Before (L1472-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1472-L1473)

```diff
-       set responseType(FF) {
-         this._xhr.responseType = FF
+       constructor(VV, XV) {
+         super(VV, XV, !0), this._waitingSubMaterialsUniqueIds = [], this.xJ().addMultiMaterial(this), this.PPV = [], this._storeEffectOnSubMeshes = !0
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1475-L1476` → after: `L2569-L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2569-L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2569-L2581) · [Before (L1475-L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1475-L1476)

```diff
-       get timeout() {
-         return this._xhr.timeout
+       _hookArray(VV) {
+         var XV = this;
+         const PV = VV.push;
+         VV.push = function() {
+           for (var tV = arguments.length, pV = new Array(tV), fV = 0; fV < tV; fV++) pV[fV] = arguments[fV];
+           const IV = PV.apply(VV, pV);
+           return XV._markAllSubMeshesAsTexturesDirty(), IV
+         };
+         const tV = VV.splice;
+         VV.splice = (XV, PV) => {
+           const pV = tV.call(VV, XV, PV ?? VV.length);
+           return this._markAllSubMeshesAsTexturesDirty(), pV
+         }
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1478-L1479` → after: `L2583-L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2583-L2584) · [Before (L1478-L1479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1478-L1479)

```diff
-       set timeout(FF) {
-         this._xhr.timeout = FF
+       getSubMaterial(VV) {
+         return VV < 0 || VV >= this.PPV.length ? this.xJ().defaultMaterial : this.PPV[VV]
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1481-L1482` → after: `L2586-L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2586-L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2586-L2587) · [Before (L1481-L1482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1481-L1482)

```diff
-       addEventListener(FF, jF, pF) {
-         this._xhr.addEventListener(FF, jF, pF)
+       getActiveTextures() {
+         return super.getActiveTextures().concat(...this.PPV.map((VV => VV ? VV.getActiveTextures() : [])))
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1484-L1485` → after: `L2589-L2593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2589-L2593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2589-L2593) · [Before (L1484-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1484-L1485)

```diff
-       removeEventListener(FF, jF, pF) {
-         this._xhr.removeEventListener(FF, jF, pF)
+       hasTexture(VV) {
+         if (super.hasTexture(VV)) return !0;
+         for (let XV = 0; XV < this.PPV.length; XV++)
+           if (this.PPV[XV]?.hasTexture(VV)) return !0;
+         return !1
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1487-L1488` → after: `L2595-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2595-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2595-L2596) · [Before (L1487-L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1487-L1488)

```diff
-       abort() {
-         this._xhr.abort()
+       getClassName() {
+         return "MultiMaterial"
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1490-L1491` → after: `L2598-L2609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2598-L2609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2598-L2609) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1490-L1491)

```diff
-       send(FF) {
-         this._xhr.send(FF)
+       isReadyForSubMesh(VV, XV, PV) {
+         for (let tV = 0; tV < this.PPV.length; tV++) {
+           const pV = this.PPV[tV];
+           if (pV) {
+             if (pV._storeEffectOnSubMeshes) {
+               if (!pV.isReadyForSubMesh(VV, XV, PV)) return !1;
+               continue
+             }
+             if (!pV.isReady(VV)) return !1
+           }
+         }
+         return !0
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1493-L1499` → after: `L2611-L2618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2611-L2618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2611-L2618) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1493-L1499)

```diff
-       open(FF, jF, pF) {
-         const {
-           url: oF,
-           headers: vF
-         } = HF._CollectCustomizations(jF, pF);
-         this._requestURL = HF._CleanUrl(oF), this._xhr.open(FF, this._requestURL, !0);
-         for (const HF in vF) this._xhr.setRequestHeader(HF, vF[HF])
+       clone(VV, XV) {
+         const PV = new IV(VV, this.xJ());
+         for (let tV = 0; tV < this.PPV.length; tV++) {
+           let pV;
+           const fV = this.PPV[tV];
+           pV = XV && fV ? fV.clone(VV + "-" + fV.name) : this.PPV[tV], PV.PPV.push(pV)
+         }
+         return PV
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1501-L1502` → after: `L2620-L2627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2620-L2627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2620-L2627) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1501-L1502)

```diff
-       setRequestHeader(FF, jF) {
-         this._xhr.setRequestHeader(FF, jF)
+       serialize() {
+         const VV = {};
+         VV.name = this.name, VV.id = this.id, VV.uniqueId = this.uniqueId, pV.b && (VV.tags = pV.b.GetTags(this)), VV.materialsUniqueIds = [], VV.materials = [];
+         for (let XV = 0; XV < this.PPV.length; XV++) {
+           const PV = this.PPV[XV];
+           PV ? (VV.materialsUniqueIds.push(PV.uniqueId), VV.materials.push(PV.id)) : (VV.materialsUniqueIds.push(null), VV.materials.push(null))
+         }
+         return VV
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1504-L1505` → after: `L2629-L2638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2629-L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2629-L2638) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1504-L1505)

```diff
-       getResponseHeader(FF) {
-         return this._xhr.getResponseHeader(FF)
+       dispose(VV, XV, PV) {
+         const tV = this.xJ();
+         if (!tV) return;
+         if (PV)
+           for (let fV = 0; fV < this.PPV.length; fV++) {
+             const PV = this.PPV[fV];
+             PV && PV.dispose(VV, XV)
+           }
+         const pV = tV.multiMaterials.indexOf(this);
+         pV >= 0 && tV.multiMaterials.splice(pV, 1), super.dispose(VV, XV)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/302.js` (Changed code · before: `L1508` → after: `L2641-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1R2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-f5a6a87d88366ae523064337fdc9832b1dc42ae918af542583d756e71eed79e1) · [After (L2641-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/302.js#L2641-L7749) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/302.js#L1508)

```diff
-     HF.CustomRequestHeaders = {}, HF.CustomRequestModifiers = new Array, HF.SkipRequestModificationForBabylonCDN = !0
+     let SV = !1;
+ 
+     function gV(VV, XV) {
+       const PV = new IV(VV.name, XV);
+       if (PV.id = VV.id, PV._loadedUniqueId = VV.uniqueId, pV.b && pV.b.AddTagsTo(PV, VV.tags), VV.materialsUniqueIds) PV._waitingSubMaterialsUniqueIds = VV.materialsUniqueIds;
+       else
+         for (const tV of VV.materials) PV.PPV.push(XV.getLastMaterialById(tV));
+       return PV
+     }
+ 
+     function jV() {
+       SV || (SV = !0, IV.ParseMultiMaterial = gV, (0, fV.g)("BABYLON.MultiMaterial", IV))
+     }
+   },
+   43552: (VV, XV, PV) => {
+     PV.d(XV, {
+ ... (5093 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 1. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L4)

```diff
-   42915: (FF, jF, pF) => {
+   43483: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L6)

```diff
-       e: () => vF
+       b: () => SV,
+       f: () => TV,
+       g: () => jV,
+       k: () => gV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L8-L9` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L11-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L8-L9)

```diff
-     var HF = pF(41093),
-       oF = pF(39443);
+     var tV = PV(43267),
+       pV = PV(41666),
+       fV = PV(43405),
+       IV = PV(43305);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L11-L19` → after: `L16-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L16-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L16-L70) · [Before (L11-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L11-L19)

```diff
-       static Instantiate(FF) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[FF]) return this.RegisteredExternalClasses[FF];
-         const jF = (0, oF.c)(FF);
-         if (jF) return jF;
-         HF.e.Warn(FF + " not found, you may have missed an import.");
-         const pF = FF.split(".");
-         let vF = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let HF = 0, oF = pF.length; HF < oF; HF++) vF = vF[pF[HF]];
-         return "function" !== typeof vF ? null : vF
+       get WK() {
+         return this._isDisposed
+       }
+       constructor(VV, XV, PV) {
+         let pV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           fV = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           SV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           gV = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+           jV = arguments.length > 7 ? arguments[7] : void 0,
+           ZV = arguments.length > 8 ? arguments[8] : void 0;
+         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, IV.d)(), VV && VV.xJ ? this._engine = VV.xJ().QL() : this._engine = VV, this._updatable = PV, this._instanced = SV, this._divisor = jV || 1, this._label = ZV, XV instanceof tV.b ? (this._data = null, this._buffer = XV) … [truncated]
+       }
+       createVertexBuffer(VV, XV, PV, tV, pV) {
+         let fV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           IV = arguments.length > 6 ? arguments[6] : void 0;
+         const SV = fV ? XV : XV * Float32Array.BYTES_PER_ELEMENT,
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L30-L31` → after: `L74-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L74-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L74-L129) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L30-L31)

```diff
-       static get Now() {
-         return (0, HF.l)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
+       get WK() {
+         return this._isDisposed
+       }
+       get instanceDivisor() {
+         return this._instanceDivisor
+       }
+       set instanceDivisor(VV) {
+         const XV = 0 != VV;
+         this._instanceDivisor = VV, XV !== this._instanced && (this._instanced = XV, this._computeHashCode())
+       }
+       get _maxVerticesCount() {
+         const VV = this.getData();
+         return VV ? Array.isArray(VV) ? VV.length / (this.byteStride / 4) - this.byteOffset / 4 : (VV.byteLength - this.byteOffset) / this.byteStride : 0
+       }
+       constructor(VV, XV, PV, tV, pV, IV, cV, bV, kV, LV) {
+         let TV, wV = arguments.length > 10 && void 0 !== arguments[10] && arguments[10],
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L34-L35` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L182) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L34-L35)

```diff
-   },
-   42745: (FF, jF, pF) => {
+ 
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L37-L41` → after: `L184-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L184-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L184-L205) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L37-L41)

```diff
-       let jF = 1;
-       do {
-         jF *= 2
-       } while (jF < FF);
-       return jF === FF
+       switch (VV) {
+         case gV.UVKind:
+         case gV.UV2Kind:
+         case gV.UV3Kind:
+         case gV.UV4Kind:
+         case gV.UV5Kind:
+         case gV.UV6Kind:
+           return 2;
+         case gV.NormalKind:
+         case gV.PositionKind:
+           return 3;
+         case gV.ColorKind:
+         case gV.ColorInstanceKind:
+         case gV.MatricesIndicesKind:
+         case gV.MatricesIndicesExtraKind:
+         case gV.MatricesWeightsKind:
+ ... (6 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L44-L45` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L208-L209) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L44-L45)

```diff
-     function oF(FF, jF, pF) {
-       return FF * (1 - pF) + jF * pF
+     function ZV(VV) {
+       return VV instanceof Int8Array ? gV.BYTE : VV instanceof Uint8Array ? gV.UNSIGNED_BYTE : VV instanceof Int16Array ? gV.SHORT : VV instanceof Uint16Array ? gV.UNSIGNED_SHORT : VV instanceof Int32Array ? gV.INT : VV instanceof Uint32Array ? gV.UNSIGNED_INT : gV.FLOAT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L49-L51` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L213) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L49-L51)

```diff
-       const jF = WF(FF),
-         pF = tF(FF);
-       return jF - FF > FF - pF ? pF : jF
+       return (0, fV.q)(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L54-L55` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L216-L219) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L54-L55)

```diff
-     function WF(FF) {
-       return FF--, FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, FF |= FF >> 16, ++FF
+     function bV(VV, XV, PV, tV, pV, IV, SV, gV) {
+       (0, fV.g)(VV, XV, PV, tV, pV, IV, SV, ((VV, XV) => {
+         for (let PV = 0; PV < tV; PV++) gV(VV[PV], XV + PV)
+       }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L58-L59` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L222-L223) · [Before (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L58-L59)

```diff
-     function tF(FF) {
-       return FF |= FF >> 1, FF |= FF >> 2, FF |= FF >> 4, FF |= FF >> 8, (FF |= FF >> 16) - (FF >> 1)
+     function kV(VV, XV, PV, tV, pV, IV, SV, gV) {
+       return (0, fV.n)(VV, XV, PV, tV, pV, IV, SV, gV)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L62-L72` → after: `L228-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L228-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L228-L241) · [Before (L62-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L62-L72)

```diff
-     function KF(FF, jF) {
-       let pF;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           pF = tF(FF);
-           break;
-         case 2:
-           pF = vF(FF);
-           break;
-         default:
-           pF = WF(FF)
+     function TV() {
+       LV || (LV = !0, gV.DeduceStride = jV, gV.GetDataType = ZV, gV.GetTypeByteLength = cV, gV.ForEach = bV, gV.GetFloatData = kV)
+     }
+   },
+   43267: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => tV
+     });
+     class tV {
+       get underlyingResource() {
+         return null
+       }
+       constructor() {
+         this.references = 0, this.yc = 0, this.is32Bits = !1, this.uniqueId = tV._Counter++
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L77-L82` → after: `L248-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L248-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L248-L310) · [Before (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L77-L82)

```diff
-       b: () => tF,
-       f: () => KF,
-       h: () => HF,
-       i: () => oF,
-       m: () => vF
-     })
+       d: () => fV
+     });
+     var tV = PV(39969),
+       pV = PV(43483);
+     class fV {
+       constructor() {
+         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
+       }
+       getNormal() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
+           XV = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!this.pickedMesh || XV && !this.pickedMesh.isVerticesDataPresent(pV.k.NormalKind)) return null;
+         let PV, fV = this.pickedMesh.EfV();
+         0 === fV?.length && (fV = null);
+         const IV = tV.l.hL[0],
+           SV = tV.l.hL[1],
+ ... (47 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L84` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L312) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L84)

```diff
-   42910: (FF, jF, pF) => {
+   43305: (VV, XV, PV) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L86-L89` → after: `L314-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L314-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L314-L332) · [Before (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L86-L89)

```diff
-       e: () => RF,
-       h: () => hF,
-       l: () => yF,
-       m: () => JF
+       d: () => fV
+     });
+     var tV = PV(43178);
+     let pV = !1;
+ 
+     function fV() {
+       pV || (pV = !0, tV.ThinEngine.prototype.updateDynamicIndexBuffer = function(VV, XV) {
+         let PV;
+         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(VV), PV = VV.is32Bits ? XV instanceof Uint32Array ? XV : new Uint32Array(XV) : XV instanceof Uint16Array ? XV : new Uint16Array(XV), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, PV, … [truncated]
+       }, tV.ThinEngine.prototype.updateDynamicVertexBuffer = function(VV, XV, PV, tV) {
+         this.bindArrayBuffer(VV), void 0 === PV && (PV = 0);
+         const pV = XV.byteLength || XV.length;
+         void 0 === tV || tV >= pV && 0 === PV ? XV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, new Float32Array(XV)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, XV) : XV instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, PV, new Floa … [truncated]
+       })
+     }
+   },
+ ... (3 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L105-L106` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L335-L336) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L105-L106)

```diff
-       static get BaseUrl() {
-         return gF.f.BaseUrl
+       get underlyingResource() {
+         return this._webGLTexture
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L108-L109` → after: `L338-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L338-L342) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L108-L109)

```diff
-       static set BaseUrl(FF) {
-         gF.f.BaseUrl = FF
+       constructor() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           XV = arguments.length > 1 ? arguments[1] : void 0;
+         if (this._MSAARenderBuffers = null, this._context = XV, !VV && (VV = XV.createTexture(), !VV)) throw new Error("Unable to create webGL texture");
+         this.set(VV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L111-L112` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L344-L346) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L111-L112)

```diff
-       static get CleanUrl() {
-         return gF.f.CleanUrl
+       setUsage() {}
+       set(VV) {
+         this._webGLTexture = VV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L114-L115` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L348-L349) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L114-L115)

```diff
-       static set CleanUrl(FF) {
-         gF.f.CleanUrl = FF
+       reset() {
+         this._webGLTexture = null, this._MSAARenderBuffers = null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L117-L118` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L351-L352) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L117-L118)

```diff
-       static IsAbsoluteUrl(FF) {
-         return 0 === FF.indexOf("//") || -1 !== FF.indexOf("://") && (-1 !== FF.indexOf(".") && (-1 !== FF.indexOf("/") && (!(FF.indexOf(":") > FF.indexOf("/")) && (FF.indexOf("://") < FF.indexOf(".") || (0 === FF.indexOf("data:") || 0 === FF.indexOf("blob:"))))))
+       addMSAARenderBuffer(VV) {
+         this._MSAARenderBuffers || (this._MSAARenderBuffers = []), this._MSAARenderBuffers.push(VV)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L120-L121` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L354-L358) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L120-L121)

```diff
-       static set ScriptBaseUrl(FF) {
-         gF.f.ScriptBaseUrl = FF
+       releaseMSAARenderBuffers() {
+         if (this._MSAARenderBuffers) {
+           for (const VV of this._MSAARenderBuffers) this._context.deleteRenderbuffer(VV);
+           this._MSAARenderBuffers = null
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L123-L124` → after: `L360-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L360-L362) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L123-L124)

```diff
-       static get ScriptBaseUrl() {
-         return gF.f.ScriptBaseUrl
+       getMSAARenderBuffer() {
+         let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._MSAARenderBuffers?.[VV] ?? null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L126-L127` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L364-L365) · [Before (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L126-L127)

```diff
-       static set CDNBaseUrl(FF) {
-         HF.ScriptBaseUrl = FF, HF.AssetBaseUrl = FF
+       release() {
+         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L129-L130` → after: `L367-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L367-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L367-L382) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L129-L130)

```diff
-       static set ScriptPreprocessUrl(FF) {
-         gF.f.ScriptPreprocessUrl = FF
+     }
+   },
+   43238: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => eV
+     });
+     var tV = PV(39997),
+       pV = PV(43181),
+       fV = PV(39991),
+       IV = PV(41666),
+       SV = PV(39985),
+       gV = PV(43247);
+     class jV {
+       constructor() {
+         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, VV && this.reset()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L132-L133` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L384-L385) · [Before (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L132-L133)

```diff
-       static get ScriptPreprocessUrl() {
-         return gF.f.ScriptPreprocessUrl
+       get isDirty() {
+         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L135-L136` → after: `L387-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L387-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L387-L388) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L135-L136)

```diff
-       static get DefaultRetryStrategy() {
-         return gF.f.DefaultRetryStrategy
+       get zOffset() {
+         return this._zOffset
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L138-L139` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L390-L391) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L138-L139)

```diff
-       static set DefaultRetryStrategy(FF) {
-         gF.f.DefaultRetryStrategy = FF
+       set zOffset(VV) {
+         this._zOffset !== VV && (this._zOffset = VV, this._isZOffsetDirty = !0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L141-L142` → after: `L393-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L393-L394) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L141-L142)

```diff
-       static get CorsBehavior() {
-         return gF.f.CorsBehavior
+       get zOffsetUnits() {
+         return this._zOffsetUnits
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L144-L145` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L396-L397) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L144-L145)

```diff
-       static set CorsBehavior(FF) {
-         gF.f.CorsBehavior = FF
+       set zOffsetUnits(VV) {
+         this._zOffsetUnits !== VV && (this._zOffsetUnits = VV, this._isZOffsetDirty = !0)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L147-L148` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L399-L400) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L147-L148)

```diff
-       static get UseFallbackTexture() {
-         return qF.e.UseFallbackTexture
+       get cullFace() {
+         return this._cullFace
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L150-L151` → after: `L402-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L402-L403) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L150-L151)

```diff
-       static set UseFallbackTexture(FF) {
-         qF.e.UseFallbackTexture = FF
+       set cullFace(VV) {
+         this._cullFace !== VV && (this._cullFace = VV, this._isCullFaceDirty = !0)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L153-L154` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L405-L406) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return lF.e.RegisteredExternalClasses
+       get cull() {
+         return this._cull
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L156-L157` → after: `L408-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L408-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L408-L409) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(FF) {
-         lF.e.RegisteredExternalClasses = FF
+       set cull(VV) {
+         this._cull !== VV && (this._cull = VV, this._isCullDirty = !0)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L159-L160` → after: `L411-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L411-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L411-L412) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return qF.e.FallbackTexture
+       get depthFunc() {
+         return this._depthFunc
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L162-L163` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L414-L415) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L162-L163)

```diff
-       static set fallbackTexture(FF) {
-         qF.e.FallbackTexture = FF
+       set depthFunc(VV) {
+         this._depthFunc !== VV && (this._depthFunc = VV, this._isDepthFuncDirty = !0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L165-L167` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L417-L418) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L165-L167)

```diff
-       static FetchToRef(FF, jF, pF, HF, oF, vF) {
-         const WF = 4 * ((Math.abs(FF) * pF % pF | 0) + (Math.abs(jF) * HF % HF | 0) * pF);
-         vF.r = oF[WF] / 255, vF.g = oF[WF + 1] / 255, vF.b = oF[WF + 2] / 255, vF.a = oF[WF + 3] / 255
+       get depthMask() {
+         return this._depthMask
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L169-L170` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L420-L421) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L169-L170)

```diff
-       static Mix(FF, jF, pF) {
-         return 0
+       set depthMask(VV) {
+         this._depthMask !== VV && (this._depthMask = VV, this._isDepthMaskDirty = !0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L172-L173` → after: `L423-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L423-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L423-L424) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L172-L173)

```diff
-       static Instantiate(FF) {
-         return lF.e.Instantiate(FF)
+       get depthTest() {
+         return this._depthTest
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L175-L176` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L426-L427) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L175-L176)

```diff
-       static SetImmediate(FF) {
-         iF.e.SetImmediate(FF)
+       set depthTest(VV) {
+         this._depthTest !== VV && (this._depthTest = VV, this._isDepthTestDirty = !0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L178-L179` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L429-L430) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L178-L179)

```diff
-       static IsExponentOfTwo(FF) {
-         return !0
+       get frontFace() {
+         return this._frontFace
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L181-L182` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L432-L433) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L181-L182)

```diff
-       static FloatRound(FF) {
-         return Math.fround(FF)
+       set frontFace(VV) {
+         this._frontFace !== VV && (this._frontFace = VV, this._isFrontFaceDirty = !0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L184-L186` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L435-L436) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L184-L186)

```diff
-       static GetFilename(FF) {
-         const jF = FF.lastIndexOf("/");
-         return jF < 0 ? FF : FF.substring(jF + 1)
+       reset() {
+         this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._is … [truncated]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L188-L191` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L438-L439) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L188-L191)

```diff
-       static GetFolderPath(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const pF = FF.lastIndexOf("/");
-         return pF < 0 ? jF ? FF : "" : FF.substring(0, pF + 1)
+       apply(VV) {
+         this.isDirty && (this._isCullDirty && (this.cull ? VV.enable(VV.CULL_FACE) : VV.disable(VV.CULL_FACE), this._isCullDirty = !1), this._isCullFaceDirty && (VV.cullFace(this.cullFace), this._isCullFaceDirty = !1), this._isDepthMaskDirty && (VV.depthMask(this.depthMask), this … [truncated]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L193-L194` → after: `L441-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L441-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L441-L444) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L193-L194)

```diff
-       static ToDegrees(FF) {
-         return 180 * FF / Math.PI
+     }
+     class ZV {
+       get isDirty() {
+         return this._isStencilTestDirty || this._isStencilMaskDirty || this._isStencilFuncDirty || this._isStencilOpDirty
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L196-L197` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L446-L447) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L196-L197)

```diff
-       static ToRadians(FF) {
-         return FF * Math.PI / 180
+       get func() {
+         return this._func
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L199-L203` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L449-L450) · [Before (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L199-L203)

```diff
-       static SmoothAngleChange(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
-         const HF = this.ToRadians(FF),
-           oF = this.ToRadians(jF);
-         return this.ToDegrees(Math.atan2((1 - pF) * Math.sin(oF) + pF * Math.sin(HF), (1 - pF) * Math.cos(oF) + pF * Math.cos(HF)))
+       set func(VV) {
+         this._func !== VV && (this._func = VV, this._isStencilFuncDirty = !0)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L205-L206` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L452-L453) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L205-L206)

```diff
-       static MakeArray(FF, jF) {
-         return !0 === jF || void 0 !== FF && null != FF ? Array.isArray(FF) ? FF : [FF] : null
+       get backFunc() {
+         return this._func
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L208-L209` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L455-L456) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L208-L209)

```diff
-       static GetPointerPrefix(FF) {
-         return (0, vF.l)() && !window.PointerEvent ? "mouse" : "pointer"
+       set backFunc(VV) {
+         this._backFunc !== VV && (this._backFunc = VV, this._isStencilFuncDirty = !0)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L211-L212` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L458-L459) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L211-L212)

```diff
-       static SetCorsBehavior(FF, jF) {
-         (0, gF.H)(FF, jF)
+       get funcRef() {
+         return this._funcRef
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L214-L215` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L461-L462) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L214-L215)

```diff
-       static SetReferrerPolicyBehavior(FF, jF) {
-         jF.referrerPolicy = FF
+       set funcRef(VV) {
+         this._funcRef !== VV && (this._funcRef = VV, this._isStencilFuncDirty = !0)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L217-L218` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L464-L465) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L217-L218)

```diff
-       static get PreprocessUrl() {
-         return gF.f.PreprocessUrl
+       get funcMask() {
+         return this._funcMask
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L220-L221` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L467-L468) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L220-L221)

```diff
-       static set PreprocessUrl(FF) {
-         gF.f.PreprocessUrl = FF
+       set funcMask(VV) {
+         this._funcMask !== VV && (this._funcMask = VV, this._isStencilFuncDirty = !0)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L223-L224` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L470-L471) · [Before (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L223-L224)

```diff
-       static LoadImage(FF, jF, pF, HF, oF, vF) {
-         return (0, gF.u)(FF, jF, pF, HF, oF, vF)
+       get opStencilFail() {
+         return this._opStencilFail
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L226-L227` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L473-L474) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L226-L227)

```diff
-       static LoadFile(FF, jF, pF, HF, oF, vF) {
-         return (0, gF.q)(FF, jF, pF, HF, oF, vF)
+       set opStencilFail(VV) {
+         this._opStencilFail !== VV && (this._opStencilFail = VV, this._isStencilOpDirty = !0)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L229-L237` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L476-L477) · [Before (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L229-L237)

```diff
-       static async LoadFileAsync(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return await new Promise(((pF, HF) => {
-           (0, gF.q)(FF, (FF => {
-             pF(FF)
-           }), void 0, void 0, jF, ((FF, jF) => {
-             HF(jF)
-           }))
-         }))
+       get opDepthFail() {
+         return this._opDepthFail
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L239-L245` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L479-L480) · [Before (L239-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L239-L245)

```diff
-       static GetAssetUrl(FF) {
-         if (!FF) return "";
-         if (HF.AssetBaseUrl && FF.startsWith(HF._DefaultAssetsUrl)) {
-           const jF = HF.AssetBaseUrl.endsWith("/") ? HF.AssetBaseUrl.slice(0, -1) : HF.AssetBaseUrl;
-           return FF.replace(HF._DefaultAssetsUrl, jF)
-         }
-         return FF
+       set opDepthFail(VV) {
+         this._opDepthFail !== VV && (this._opDepthFail = VV, this._isStencilOpDirty = !0)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L247-L257` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L482-L483) · [Before (L247-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L247-L257)

```diff
-       static GetBabylonScriptURL(FF, jF) {
-         if (!FF) return "";
-         if (FF.startsWith(HF._DefaultCdnUrl))
-           if (HF.ScriptBaseUrl) {
-             const jF = HF.ScriptBaseUrl.endsWith("/") ? HF.ScriptBaseUrl.slice(0, -1) : HF.ScriptBaseUrl;
-             FF = FF.replace(HF._DefaultCdnUrl, jF)
-           } else if (HF._CdnVersion) {
-           const jF = `${HF._DefaultCdnUrl}/v${HF._CdnVersion}`;
-           FF.startsWith(jF) || (FF = FF.replace(HF._DefaultCdnUrl, jF))
-         }
-         return FF = HF.ScriptPreprocessUrl(FF), jF && !HF.IsAbsoluteUrl(FF) && (FF = HF.GetAbsoluteUrl(FF)), FF
+       get opStencilDepthPass() {
+         return this._opStencilDepthPass
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L259-L260` → after: `L485-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L485-L486) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L259-L260)

```diff
-       static LoadBabylonScript(FF, jF, pF, oF) {
-         FF = HF.GetBabylonScriptURL(FF), HF.LoadScript(FF, jF, pF)
+       set opStencilDepthPass(VV) {
+         this._opStencilDepthPass !== VV && (this._opStencilDepthPass = VV, this._isStencilOpDirty = !0)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L262-L263` → after: `L488-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L488-L489) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L262-L263)

```diff
-       static async LoadBabylonScriptAsync(FF) {
-         return FF = HF.GetBabylonScriptURL(FF), await HF.LoadScriptAsync(FF)
+       get backOpStencilFail() {
+         return this._backOpStencilFail
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L265-L280` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L491-L492) · [Before (L265-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L265-L280)

```diff
-       static _LoadScriptNative(FF, jF, pF, oF) {
-         if (_native) {
-           if (arguments.length > 4 && void 0 !== arguments[4] && arguments[4]) {
-             const FF = "Loading a script as an ES module is not supported in Babylon Native";
-             return void pF?.(FF, new Error(FF))
-           }
-           HF.LoadFile(FF, (FF => {
-             try {
-               Function(FF).apply(null), jF && jF()
-             } catch (HF) {
-               pF && pF("LoadScript Error", HF)
-             }
-           }), void 0, void 0, !1, ((FF, jF) => {
-             pF && pF("LoadScript Error", jF)
-           }))
-         }
+       set backOpStencilFail(VV) {
+         this._backOpStencilFail !== VV && (this._backOpStencilFail = VV, this._isStencilOpDirty = !0)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L282-L308` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L494-L495) · [Before (L282-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L282-L308)

```diff
-       static _LoadScriptWeb(FF, jF, pF, HF) {
-         let oF = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if ("function" === typeof importScripts) {
-           try {
-             importScripts(FF), jF && jF()
-           } catch (KF) {
-             pF?.(`Unable to load script '${FF}' in worker`, KF)
-           }
-           return
-         }
-         if (!(0, vF.l)()) return void pF?.(`Cannot load script '${FF}' outside of a window or a worker`);
-         const WF = document.getElementsByTagName("head")[0],
-           tF = document.createElement("script");
-         oF ? (tF.setAttribute("type", "module"), tF.innerText = FF) : (tF.setAttribute("type", "text/javascript"), tF.setAttribute("src", FF)), HF && (tF.id = HF), tF.onload = () => {
-           jF && jF()
-         }, tF.onerror = jF => {
- ... (11 more removed lines; see GitHub link above)
+       get backOpDepthFail() {
+         return this._backOpDepthFail
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L310-L320` → after: `L497-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L497-L498) · [Before (L310-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L310-L320)

```diff
-       static ReadFileAsDataURL(FF, jF, pF) {
-         const HF = new FileReader,
-           vF = {
-             onCompleteObservable: new oF.d,
-             abort: () => HF.abort()
-           };
-         return HF.onloadend = () => {
-           vF.onCompleteObservable.notifyObservers(vF)
-         }, HF.onload = FF => {
-           jF(FF.target.result)
-         }, HF.onprogress = pF, HF.readAsDataURL(FF), vF
+       set backOpDepthFail(VV) {
+         this._backOpDepthFail !== VV && (this._backOpDepthFail = VV, this._isStencilOpDirty = !0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L322-L323` → after: `L500-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L500-L501) · [Before (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L322-L323)

```diff
-       static ReadFile(FF, jF, pF, HF, oF) {
-         return (0, gF.y)(FF, jF, pF, HF, oF)
+       get backOpStencilDepthPass() {
+         return this._backOpStencilDepthPass
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L325-L327` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L503-L504) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L325-L327)

```diff
-       static FileAsURL(FF) {
-         const jF = new Blob([FF]);
-         return window.URL.createObjectURL(jF)
+       set backOpStencilDepthPass(VV) {
+         this._backOpStencilDepthPass !== VV && (this._backOpStencilDepthPass = VV, this._isStencilOpDirty = !0)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L329-L331` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L506-L507) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L329-L331)

```diff
-       static Format(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
-         return FF.toFixed(jF)
+       get mask() {
+         return this._mask
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L333-L334` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L509-L510) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L333-L334)

```diff
-       static DeepCopy(FF, jF, pF, HF) {
-         tF.b.DeepCopy(FF, jF, pF, HF)
+       set mask(VV) {
+         this._mask !== VV && (this._mask = VV, this._isStencilMaskDirty = !0)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L336-L339` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L512-L513) · [Before (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L336-L339)

```diff
-       static IsEmpty(FF) {
-         for (const jF in FF)
-           if (Object.prototype.hasOwnProperty.call(FF, jF)) return !1;
-         return !0
+       get enabled() {
+         return this._enabled
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L341-L348` → after: `L515-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L515-L516) · [Before (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L341-L348)

```diff
-       static RegisterTopRootEvents(FF, jF) {
-         for (let HF = 0; HF < jF.length; HF++) {
-           const oF = jF[HF];
-           FF.addEventListener(oF.name, oF.handler, !1);
-           try {
-             window.parent && window.parent.addEventListener(oF.name, oF.handler, !1)
-           } catch (pF) {}
-         }
+       set enabled(VV) {
+         this._enabled !== VV && (this._enabled = VV, this._isStencilTestDirty = !0)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L350-L357` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L518-L520) · [Before (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L350-L357)

```diff
-       static UnregisterTopRootEvents(FF, jF) {
-         for (let HF = 0; HF < jF.length; HF++) {
-           const oF = jF[HF];
-           FF.removeEventListener(oF.name, oF.handler);
-           try {
-             FF.parent && FF.parent.removeEventListener(oF.name, oF.handler)
-           } catch (pF) {}
-         }
+       constructor() {
+         let VV = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+         this._isStencilTestDirty = !1, this._isStencilMaskDirty = !1, this._isStencilFuncDirty = !1, this._isStencilOpDirty = !1, this.useStencilGlobalOnly = !1, VV && this.reset()
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L359-L360` → after: `L522-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L522-L523) · [Before (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L359-L360)

```diff
-       static async DumpFramebuffer(FF, jF, pF, HF) {
-         throw (0, zF.l)("DumpTools")
+       reset() {
+         this.stencilMaterial = void 0, this.stencilGlobal?.reset(), this._isStencilTestDirty = !0, this._isStencilMaskDirty = !0, this._isStencilFuncDirty = !0, this._isStencilOpDirty = !0
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L362-L363` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L525-L528) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L362-L363)

```diff
-       static DumpData(FF, jF, pF, HF) {
-         throw (0, zF.l)("DumpTools")
+       apply(VV) {
+         if (!VV) return;
+         const XV = !this.useStencilGlobalOnly && !!this.stencilMaterial?.enabled;
+         this.enabled = XV ? this.stencilMaterial.enabled : this.stencilGlobal.enabled, this.func = XV ? this.stencilMaterial.func : this.stencilGlobal.func, this.backFunc = XV ? this.stencilMaterial.backFunc : this.stencilGlobal.backFunc, this.funcRef = XV ? this.stencilMaterial. … [truncated]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L365-L366` → after: `L530-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L530-L533) · [Before (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L365-L366)

```diff
-       static async DumpDataAsync(FF, jF, pF) {
-         throw (0, zF.l)("DumpTools")
+     }
+     class cV {
+       constructor() {
+         this.reset()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L368-L369` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L535-L536) · [Before (L368-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L368-L369)

```diff
-       static _IsOffScreenCanvas(FF) {
-         return void 0 !== FF.convertToBlob
+       reset() {
+         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = cV.ALWAYS, this.opStencilFail = cV.KEEP, this.opDepthFail = cV.KEEP, this.opStencilDepthPass = cV.REPLACE, this.backFunc = cV.ALWAYS, this.backOpStencilFail = cV.KEEP, this.backOpDepthF … [truncated]
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L371-L427` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L538-L539) · [Before (L371-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L371-L427)

```diff
-       static ToBlob(FF, jF) {
-         let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
-           oF = arguments.length > 3 ? arguments[3] : void 0;
-         HF._IsOffScreenCanvas(FF) || FF.toBlob || (FF.toBlob = function(FF, jF, pF) {
-           setTimeout((() => {
-             const HF = atob(this.toDataURL(jF, pF).split(",")[1]),
-               oF = HF.length,
-               vF = new Uint8Array(oF);
-             for (let FF = 0; FF < oF; FF++) vF[FF] = HF.charCodeAt(FF);
-             FF(new Blob([vF]))
-           }))
-         }), HF._IsOffScreenCanvas(FF) ? FF.convertToBlob({
-           type: pF,
-           quality: oF
-         }).then((FF => jF(FF))) : FF.toBlob((function(FF) {
-           jF(FF)
- ... (41 more removed lines; see GitHub link above)
+       get stencilFunc() {
+         return this.func
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L429-L435` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L541-L542) · [Before (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L429-L435)

```diff
-       static Download(FF, jF) {
-         if ("undefined" === typeof URL) return;
-         const pF = window.URL.createObjectURL(FF),
-           HF = document.createElement("a");
-         document.body.appendChild(HF), HF.style.display = "none", HF.href = pF, HF.download = jF, HF.addEventListener("click", (() => {
-           HF.parentElement && HF.parentElement.removeChild(HF)
-         })), HF.click(), window.URL.revokeObjectURL(pF)
+       set stencilFunc(VV) {
+         this.func = VV
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L437-L438` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L544-L545) · [Before (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L437-L438)

```diff
-       static BackCompatCameraNoPreventDefault(FF) {
-         return "boolean" === typeof FF[0] ? FF[0] : "boolean" === typeof FF[1] && FF[1]
+       get stencilBackFunc() {
+         return this.backFunc
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L440-L441` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L547-L548) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L440-L441)

```diff
-       static CreateScreenshot(FF, jF, pF, HF) {
-         throw (0, zF.l)("ScreenshotTools")
+       set stencilBackFunc(VV) {
+         this.backFunc = VV
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L443-L444` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L550-L551) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L443-L444)

```diff
-       static async CreateScreenshotAsync(FF, jF, pF) {
-         throw (0, zF.l)("ScreenshotTools")
+       get stencilFuncRef() {
+         return this.funcRef
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L446-L447` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L553-L554) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L446-L447)

```diff
-       static CreateScreenshotUsingRenderTarget(FF, jF, pF, HF) {
-         throw (0, zF.l)("ScreenshotTools")
+       set stencilFuncRef(VV) {
+         this.funcRef = VV
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L449-L450` → after: `L556-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L556-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L556-L557) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L449-L450)

```diff
-       static async CreateScreenshotUsingRenderTargetAsync(FF, jF, pF) {
-         throw (0, zF.l)("ScreenshotTools")
+       get stencilFuncMask() {
+         return this.funcMask
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L452-L453` → after: `L559-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L559-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L559-L560) · [Before (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L452-L453)

```diff
-       static RandomId() {
-         return (0, sF.b)()
+       set stencilFuncMask(VV) {
+         this.funcMask = VV
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L455-L456` → after: `L562-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L562-L563) · [Before (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L455-L456)

```diff
-       static IsBase64(FF) {
-         return (0, gF.m)(FF)
+       get stencilOpStencilFail() {
+         return this.opStencilFail
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L458-L459` → after: `L565-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L565-L566) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L458-L459)

```diff
-       static DecodeBase64(FF) {
-         return (0, gF.e)(FF)
+       set stencilOpStencilFail(VV) {
+         this.opStencilFail = VV
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L461-L462` → after: `L568-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L568-L569) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L461-L462)

```diff
-       static get errorsCount() {
-         return WF.e.errorsCount
+       get stencilOpDepthFail() {
+         return this.opDepthFail
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L464-L465` → after: `L571-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L571-L572) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L464-L465)

```diff
-       static Log(FF) {
-         WF.e.Log(FF)
+       set stencilOpDepthFail(VV) {
+         this.opDepthFail = VV
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L467-L468` → after: `L574-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L574-L575) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L467-L468)

```diff
-       static Warn(FF) {
-         WF.e.Warn(FF)
+       get stencilOpStencilDepthPass() {
+         return this.opStencilDepthPass
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L470-L471` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L577-L578) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L470-L471)

```diff
-       static Error(FF) {
-         WF.e.Error(FF)
+       set stencilOpStencilDepthPass(VV) {
+         this.opStencilDepthPass = VV
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L473-L474` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L580-L581) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L473-L474)

```diff
-       static get LogCache() {
-         return WF.e.LogCache
+       get stencilBackOpStencilFail() {
+         return this.backOpStencilFail
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L476-L477` → after: `L583-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L583-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L583-L584) · [Before (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L476-L477)

```diff
-       static ClearLogCache() {
-         WF.e.ClearLogCache()
+       set stencilBackOpStencilFail(VV) {
+         this.backOpStencilFail = VV
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L479-L480` → after: `L586-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L586-L587) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L479-L480)

```diff
-       static set LogLevels(FF) {
-         WF.e.LogLevels = FF
+       get stencilBackOpDepthFail() {
+         return this.backOpDepthFail
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L482-L483` → after: `L589-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R589) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L589-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L589-L590) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L482-L483)

```diff
-       static set PerformanceLogLevel(FF) {
-         (FF & HF.PerformanceUserMarkLogLevel) !== HF.PerformanceUserMarkLogLevel ? (FF & HF.PerformanceConsoleLogLevel) !== HF.PerformanceConsoleLogLevel ? (HF.StartPerformanceCounter = HF._StartPerformanceCounterDisabled, HF.EndPerformanceCounter = HF._EndPerformanceCounterDisab … [truncated]
+       set stencilBackOpDepthFail(VV) {
+         this.backOpDepthFail = VV
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L485-L491` → after: `L592-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L592-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L592-L680) · [Before (L485-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L485-L491)

```diff
-       static _StartPerformanceCounterDisabled(FF, jF) {}
-       static _EndPerformanceCounterDisabled(FF, jF) {}
-       static _StartUserMark(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!HF._Performance) {
-           if (!(0, vF.l)()) return;
-           HF._Performance = window.performance
+       get stencilBackOpStencilDepthPass() {
+         return this.backOpStencilDepthPass
+       }
+       set stencilBackOpStencilDepthPass(VV) {
+         this.backOpStencilDepthPass = VV
+       }
+       get stencilMask() {
+         return this.mask
+       }
+       set stencilMask(VV) {
+         this.mask = VV
+       }
+       get stencilTest() {
+         return this.enabled
+       }
+       set stencilTest(VV) {
+ ... (73 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L495-L496` → after: `L683-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L683-L685) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L495-L496)

```diff
-       static _EndUserMark(FF) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && HF._Performance.mark && (HF._Performance.mark(FF + "-End"), HF._Performance.measure(FF, FF + "-Begin", FF + "-End"))
+       _rebuildInternalTextures() {
+         const VV = this._internalTexturesCache.slice();
+         for (const XV of VV) XV._rebuild()
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L498-L500` → after: `L687-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L687-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L687-L689) · [Before (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L498-L500)

```diff
-       static _StartPerformanceConsole(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         jF && (HF._StartUserMark(FF, jF), console.time && console.time(FF))
+       _rebuildRenderTargetWrappers() {
+         const VV = this._renderTargetWrapperCache.slice();
+         for (const XV of VV) XV.textures?.some((VV => 15 === VV.source)) || XV._rebuild()
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L502-L504` → after: `L691-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L691-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L691-L696) · [Before (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L502-L504)

```diff
-       static _EndPerformanceConsole(FF) {
-         let jF = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         jF && (HF._EndUserMark(FF, jF), console.timeEnd(FF))
+       _rebuildEffects() {
+         for (const VV in this._compiledEffects) {
+           const XV = this._compiledEffects[VV];
+           XV._pipelineContext = null, XV._prepareEffect()
+         }
+         pV.c.ResetCache()
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L506-L512` → after: `L698-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L698-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L698-L732) · [Before (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L506-L512)

```diff
-       static _StartMarkNative(FF) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
-           if (HF._NativePerformanceCounterHandles.has(FF)) HF.Warn(`Performance counter with name ${FF} is already started.`);
-           else {
-             const jF = _native.startPerformanceCounter(FF);
-             HF._NativePerformanceCounterHandles.set(FF, jF)
-           }
+       _rebuildGraphicsResources() {
+         this.wipeCaches(!0), this._rebuildEffects(), this._rebuildComputeEffects?.(), this._rebuildBuffers(), this._rebuildInternalTextures(), this._rebuildTextures(), this._rebuildRenderTargetWrappers(), this.wipeCaches(!0)
+       }
+       _flagContextRestored() {
+         IV.d.Warn(this.name + " context successfully restored."), this.BL.notifyObservers(this), this._contextWasLost = !1
+       }
+       _restoreEngineAfterContextLost(VV) {
+         setTimeout((() => {
+           this._clearEmptyResources();
+           const XV = this._depthCullingState.depthTest,
+             PV = this._depthCullingState.depthFunc,
+             tV = this._depthCullingState.depthMask,
+             pV = this._stencilState.stencilTest;
+           VV(), this._rebuildGraphicsResources(), this._depthCullingState.depthTest = XV, this._depthCullingState.depthFunc = PV, this._depthCullingState.depthMask = tV, this._stencilState.stencilTest = pV, this._flagContextRestored()
+         }), 0)
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L514-L517` → after: `L734-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L734-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L734-L741) · [Before (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L514-L517)

```diff
-       static _EndMarkNative(FF) {
-         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
-           const jF = HF._NativePerformanceCounterHandles.get(FF);
-           jF ? (_native.endPerformanceCounter(jF), HF._NativePerformanceCounterHandles.delete(FF)) : HF.Warn(`Performance counter with name ${FF} was not started.`)
+       get emptyTexture2DArray() {
+         return this._emptyTexture2DArray || (this._emptyTexture2DArray = this.createRawTexture2DArray(new Uint8Array(4), 1, 1, 1, 5, !1, !1, 1)), this._emptyTexture2DArray
+       }
+       get emptyCubeTexture() {
+         if (!this._emptyCubeTexture) {
+           const VV = new Uint8Array(4),
+             XV = [VV, VV, VV, VV, VV, VV];
+           this._emptyCubeTexture = this.createRawCubeTexture(XV, 1, 5, 0, !1, !1, 1)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L520-L521` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L745-L746) · [Before (L520-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L520-L521)

```diff
-       static get Now() {
-         return KF.c.Now
+       set framebufferDimensionsObject(VV) {
+         this._framebufferDimensionsObject = VV
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L523-L529` → after: `L748-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L748-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L748-L763) · [Before (L523-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L523-L529)

```diff
-       static GetClassName(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = null;
-         if (!jF && FF.getClassName) pF = FF.getClassName();
-         else {
-           if (FF instanceof Object) {
-             pF = (jF ? FF : Object.getPrototypeOf(FF)).constructor.__bjsclassName__
+       get activeRenderLoops() {
+         return this._activeRenderLoops
+       }
+       stopRenderLoop(VV) {
+         if (!VV) return this._activeRenderLoops.length = 0, void this._cancelFrame();
+         const XV = this._activeRenderLoops.indexOf(VV);
+         XV >= 0 && (this._activeRenderLoops.splice(XV, 1), 0 == this._activeRenderLoops.length && this._cancelFrame())
+       }
+       _cancelFrame() {
+         if (this.customAnimationFrameRequester) {
+           if (0 !== this._frameHandler) {
+             this._frameHandler = 0;
+             const {
+               cancelAnimationFrame: VV
+             } = this.customAnimationFrameRequester;
+             VV && VV(this.customAnimationFrameRequester.qL), delete this.customAnimationFrameRequester.qL
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L531` → after: `L765-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L765-L773) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L531)

```diff
-           pF || (pF = typeof FF)
+         } else if (0 !== this._frameHandler) {
+           const VV = this._frameHandler;
+           if (this._frameHandler = 0, (0, TV.k)()) {
+             const {
+               cancelAnimationFrame: XV
+             } = this.getHostWindow() || window;
+             if ("function" === typeof XV) return XV(VV)
+           } else if ("function" === typeof cancelAnimationFrame) return cancelAnimationFrame(VV);
+           return clearTimeout(VV)
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L535-L538` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L776-L777) · [Before (L535-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L535-L538)

```diff
-       static First(FF, jF) {
-         for (const pF of FF)
-           if (jF(pF)) return pF;
-         return null
+       LO() {
+         this.onBeginFrameObservable.notifyObservers(this)
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L540-L550` → after: `L779-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L779-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L779-L796) · [Before (L540-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L540-L550)

```diff
-       static getFullClassName(FF) {
-         let jF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           pF = null,
-           HF = null;
-         if (!jF && FF.getClassName) pF = FF.getClassName();
-         else {
-           if (FF instanceof Object) {
-             const oF = jF ? FF : Object.getPrototypeOf(FF);
-             pF = oF.constructor.__bjsclassName__, HF = oF.constructor.__bjsmoduleName__
-           }
-           pF || (pF = typeof FF)
+       lc() {
+         this._frameId++, this.onEndFrameObservable.notifyObservers(this)
+       }
+       get maxFPS() {
+         return this._maxFPS
+       }
+       set maxFPS(VV) {
+         this._maxFPS = VV, void 0 !== VV && (this._minFrameTime = VV <= 0 ? Number.MAX_VALUE : 1e3 / VV)
+       }
+       _isOverFrameTime(VV) {
+         if (!VV || void 0 === this._maxFPS) return !1;
+         const XV = VV - this._lastFrameTime;
+         return this._lastFrameTime = VV, this._renderAccumulator += XV, this._renderAccumulator < this._minFrameTime || (this._renderAccumulator -= this._minFrameTime, this._renderAccumulator > this._minFrameTime && (this._renderAccumulator = this._minFrameTime), !1)
+       }
+       _processFrame(VV) {
+         if (this._frameHandler = 0, !this._contextWasLost && !this._isOverFrameTime(VV)) {
+ ... (2 more added lines; see GitHub link above)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L554-L559` → after: `L799-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L799-L800) · [Before (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L554-L559)

```diff
-       static async DelayAsync(FF) {
-         await new Promise((jF => {
-           setTimeout((() => {
-             jF()
-           }), FF)
-         }))
+       _renderLoop(VV) {
+         this._processFrame(VV), this._activeRenderLoops.length > 0 && 0 === this._frameHandler && this._queueNewFrameForRenderLoop()
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L561-L562` → after: `L802-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L802-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L802-L805) · [Before (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L561-L562)

```diff
-       static IsSafari() {
-         return !!(0, vF.j)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
+       _renderFrame() {
+         for (let VV = 0; VV < this._activeRenderLoops.length; VV++) {
+           (0, this._activeRenderLoops[VV])()
+         }
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L564-L568` → after: `L807-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L807-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L807-L808) · [Before (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L564-L568)

```diff
-     }
- 
-     function JF(FF, jF) {
-       return pF => {
-         pF.__bjsclassName__ = FF, pF.__bjsmoduleName__ = null != jF ? jF : null
+       _renderViews() {
+         return !1
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L570-L580` → after: `L810-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L810-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L810-L820) · [Before (L570-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L570-L580)

```diff
-     }
-     HF = yF, yF.AssetBaseUrl = "", yF.UseCustomRequestHeaders = !1, yF.CustomRequestHeaders = CF.e.CustomRequestHeaders, yF.GetDOMTextContent = vF.d, yF._DefaultCdnUrl = "https://cdn.babylonjs.com", yF._CdnVersion = "9.28.0", yF._DefaultAssetsUrl = "https://assets.babylonjs.com/c … [truncated]
-       const jF = document.createElement("a");
-       return jF.href = FF, jF.href
-     } : "function" === typeof URL && "object" === typeof location ? FF => new URL(FF, location.origin).href : () => {
-       throw new Error("Unable to get absolute URL. Override BABYLON.Tools.GetAbsoluteUrl to a custom implementation for the current context.")
-     }, yF.NoneLogLevel = WF.e.NoneLogLevel, yF.MessageLogLevel = WF.e.MessageLogLevel, yF.WarningLogLevel = WF.e.WarningLogLevel, yF.ErrorLogLevel = WF.e.ErrorLogLevel, yF.AllLogLevel = WF.e.AllLogLevel, yF.IsWindowObjectExist = vF.l, yF.PerformanceNoneLogLevel = 0, yF.Performanc … [truncated]
-     class RF {
-       constructor(FF, jF, pF) {
-         let HF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-         this.iterations = FF, this.index = HF - 1, this._done = !1, this._fn = jF, this._successCallback = pF
+       _queueNewFrame(VV, XV) {
+         return nV(VV, XV)
+       }
+       _queueNewFrameForRenderLoop() {
+         this.customAnimationFrameRequester ? (this.customAnimationFrameRequester.qL = this._queueNewFrame(this.customAnimationFrameRequester.renderFunction || this._boundRenderFunction, this.customAnimationFrameRequester), this._frameHandler = this.customAnimationFrameRequester.q … [truncated]
+       }
+       runRenderLoop(VV) {
+         -1 === this._activeRenderLoops.indexOf(VV) && (this._activeRenderLoops.push(VV), 1 === this._activeRenderLoops.length && 0 === this._frameHandler && this._queueNewFrameForRenderLoop())
+       }
+       getDepthBuffer() {
+         return this._depthCullingState.depthTest
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L582-L583` → after: `L822-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L822-L823) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L582-L583)

```diff
-       executeNext() {
-         this._done || (this.index + 1 < this.iterations ? (++this.index, this._fn(this)) : this.breakLoop())
+       setDepthBuffer(VV) {
+         this._depthCullingState.depthTest = VV
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L585-L586` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L825-L826) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L585-L586)

```diff
-       breakLoop() {
-         this._done = !0, this._successCallback()
+       setZOffset(VV) {
+         this._depthCullingState.zOffset = this.UfV ? -VV : VV
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L588-L590` → after: `L828-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L828-L830) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L588-L590)

```diff
-       static Run(FF, jF, pF) {
-         const HF = new RF(FF, jF, pF, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0);
-         return HF.executeNext(), HF
+       getZOffset() {
+         const VV = this._depthCullingState.zOffset;
+         return this.UfV ? -VV : VV
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L592-L601` → after: `L832-L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L832-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L832-L922) · [Before (L592-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L592-L601)

```diff
-       static SyncAsyncForLoop(FF, jF, pF, HF, oF) {
-         let vF = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-         return RF.Run(Math.ceil(FF / jF), (HF => {
-           oF && oF() ? HF.breakLoop() : setTimeout((() => {
-             for (let vF = 0; vF < jF; ++vF) {
-               const WF = HF.index * jF + vF;
-               if (WF >= FF) break;
-               if (pF(WF), oF && oF()) {
-                 HF.breakLoop();
-                 break
+       setZOffsetUnits(VV) {
+         this._depthCullingState.zOffsetUnits = this.UfV ? -VV : VV
+       }
+       getZOffsetUnits() {
+         const VV = this._depthCullingState.zOffsetUnits;
+         return this.UfV ? -VV : VV
+       }
+       getHostWindow() {
+         return (0, TV.k)() ? this._renderingCanvas && this._renderingCanvas.ownerDocument && this._renderingCanvas.ownerDocument.defaultView ? this._renderingCanvas.ownerDocument.defaultView : window : null
+       }
+       get compatibilityMode() {
+         return this._compatibilityMode
+       }
+       set compatibilityMode(VV) {
+         this._compatibilityMode = !0
+       }
+ ... (75 more added lines; see GitHub link above)
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L604-L606` → after: `L932-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L932-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L932-L945) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L604-L606)

```diff
-             HF.executeNext()
-           }), vF)
-         }), HF)
+           }), void 0, tV ? tV.offlineProvider : void 0, !0, ((VV, XV) => {
+             WV("Unable to load " + (VV && VV.responseURL, XV))
+           }))
+         } else {
+           const PV = VV => {
+             UV && !this._doNotHandleContextLost && (lV._buffer = VV), jV(lV, FV, tV, VV, lV.invertY, XV, !1, ZV, pV)
+           };
+           !YV || CV ? cV && ("string" === typeof cV.decoding || cV.close) ? PV(cV) : eV._FileToolsLoadImage(VV || "", PV, WV, tV ? tV.offlineProvider : null, wV, lV.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : "string" === typeof cV || cV instanceof ArrayBuffer || ArrayBuffer.isView(cV) || cV instanceof Blob ? eV._FileToolsLoadImage(cV, PV, WV, tV ? tV.offlineProvider : null, wV, lV.invertY && this._features.needsInvertingBitmap ? {
+             imageOrientation: "flipY"
+           } : void 0, this) : cV && PV(cV)
+         }
+         return lV
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L609-L613` → after: `L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R9692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/303.js#L9692) · [Before (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/303.js#L609-L613)

```diff
-     let DF = !1;
- 
-     function hF() {
-       DF || (DF = !0, yF.Mix = ZF.i, yF.IsExponentOfTwo = ZF.h, qF.e.FallbackTexture = "data:image/jpg;base64,/9j/4AAQSkZJRgABAQEAYABgAAD/4QBmRXhpZgAATU0AKgAAAAgABAEaAAUAAAABAAAAPgEbAAUAAAABAAAARgEoAAMAAAABAAIAAAExAAIAAAAQAAAATgAAAAAAAABgAAAAAQAAAGAAAAABcGFpbnQubmV0IDQuMC41AP/bAE … [truncated]
-     }
+     "function" === typeof SuppressedError && SuppressedError
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L2)

```diff
- export const ids = [304];
+ export const ids = [304, 689];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L4)

```diff
-   43205: (FF, jF, pF) => {
+   43189: (VV, XV, PV) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L6)

```diff
-       e: () => HF
+       d: () => tV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L22-L53` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L9-L10) · [Before (L22-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L22-L53)

```diff
-       get wrapU() {
-         return this._wrapU
-       }
-       set wrapU(FF) {
-         this._wrapU = FF
-       }
-       get wrapV() {
-         return this._wrapV
-       }
-       set wrapV(FF) {
-         this._wrapV = FF
-       }
-       get coordinatesMode() {
-         return 0
-       }
-       get isCube() {
- ... (16 more removed lines; see GitHub link above)
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersRepository : tV.ShadersRepositoryWGSL
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L55-L56` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L12-L13) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L55-L56)

```diff
-       getClassName() {
-         return "ThinTexture"
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.ShadersStore : tV.ShadersStoreWGSL
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L58-L92` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L15-L16) · [Before (L58-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L58-L92)

```diff
-       static _IsRenderTargetWrapper(FF) {
-         return void 0 !== FF?.shareDepth
-       }
-       constructor(FF) {
-         this._wrapU = 1, this._wrapV = 1, this.wrapR = 1, this.anisotropicFilteringLevel = 4, this.delayLoadState = 0, this._texture = null, this._engine = null, this._cachedSize = zF.b.Zero(), this._cachedBaseSize = zF.b.Zero(), this._initialSamplingMode = 2, this._texture = CF. … [truncated]
-       }
-       isReady() {
-         return 4 === this.delayLoadState ? (this.delayLoad(), !1) : !!this._texture && this._texture.isReady
-       }
-       delayLoad() {}
-       getInternalTexture() {
-         return this._texture
-       }
-       getSize() {
-         if (this._texture) {
-           if (this._texture.width) return this._cachedSize.width = this._texture.width, this._cachedSize.height = this._texture.height, this._cachedSize;
- ... (19 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? tV.IncludesShadersStore : tV.IncludesShadersStoreWGSL
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L95-L694` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L19) · [Before (L95-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L95-L694)

```diff
-     var qF, gF = pF(42835),
-       iF = pF(42697);
-     let lF = (() => {
-       var FF;
-       let jF, pF, zF, qF, iF, lF, sF, ZF, yF, JF, RF, DF, hF, bF, OF, YF, XF, QF, mF, IF, MF, TF, LF, xF, fF, aF = CF,
-         VF = [],
-         EF = [],
-         dF = [],
-         nF = [],
-         BF = [],
-         AF = [],
-         UF = [],
-         eF = [],
-         GF = [],
-         SF = [],
-         wF = [],
- ... (584 more removed lines; see GitHub link above)
+     tV.ShadersRepository = "src/Shaders/", tV.ShadersStore = {}, tV.IncludesShadersStore = {}, tV.ShadersRepositoryWGSL = "src/ShadersWGSL/", tV.ShadersStoreWGSL = {}, tV.IncludesShadersStoreWGSL = {}
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L696-L699` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L21-L23) · [Before (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L696-L699)

```diff
-   43248: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => hF,
-       g: () => RF
+   65867: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       postprocessVertexShader: () => IV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L701-L1289` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/304.js#L25-L31) · [Before (L701-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/304.js#L701-L1289)

```diff
-     var HF = pF(42813),
-       oF = pF(42815),
-       vF = pF(39429),
-       WF = pF(39410),
-       tF = pF(42807),
-       KF = pF(39443),
-       zF = pF(42697),
-       CF = pF(42701),
-       qF = pF(42915),
-       gF = pF(40074),
-       iF = pF(42869);
- 
-     function lF(FF, jF) {
-       let pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const HF = jF.width,
-         oF = jF.height;
- ... (573 more removed lines; see GitHub link above)
+     var tV = PV(43189);
+     const pV = "postprocessVertexShader",
+       fV = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     tV.d.ShadersStore[pV] || (tV.d.ShadersStore[pV] = fV);
+     const IV = {
+       name: pV,
+       shader: fV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   43030: (FF, jF, pF) => {
+   43405: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L7` → after: `L6-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L6-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L243) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L7)

```diff
-       c: () => WF,
-       g: () => tF
+       e: () => bV,
+       f: () => cV,
+       g: () => gV,
+       k: () => kV,
+       n: () => jV,
+       q: () => SV,
+       r: () => ZV
+     });
+     var tV = PV(41666),
+       pV = PV(43410);
+ 
+     function fV(VV, XV, PV, tV) {
+       switch (XV) {
+         case 5120: {
+           let XV = VV.getInt8(PV);
+           return tV && (XV = Math.max(XV / 127, -1)), XV
+ ... (222 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L14-L15` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L246-L247) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L14-L15)

```diff
-       constructor(FF) {
-         this.attachedToElement = !1, this.attached = {}, this.camera = FF, this.checkInputs = () => {}
+       constructor() {
+         this.children = []
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L17-L19` → after: `L249-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/305.js#L249-L250) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/305.js#L17-L19)

```diff
-       add(FF) {
-         const jF = FF.getSimpleName();
-         this.attached[jF] ? HF.e.Warn("camera input of type " + jF + " already exists on camera") : (this.attached[jF] = FF, FF.camera = this.camera, FF.checkInputs && (this.checkInputs = this._addCheckInputs(FF.checkInputs.bind(FF))), this.attachedToElement && FF.attachControl(t … [truncated]
+       isValid(VV) {
+         return !0
```
