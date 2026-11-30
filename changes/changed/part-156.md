# Changed — Bundle Modifications Report (Part 156 / 171)

- **Updated at**: `2026-12-01T05:29 JST`
- **Part**: `156 / 171` (**410** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 155](part-155.md) · [Part 157 →](part-157.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (u1vbvt.471173eb → qj933q.ae719458 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (181 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1783` → after: `L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1783) · [Before (L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1783)

```diff
-               if (oC instanceof OC.d && null !== oC.status && oC.status < 500 && !UD.has(oC.status) && (null === oC.storageCode || !TD.has(oC.storageCode))) return console.warn(`Session replay ${CC.kind} segment ${CC.sequence} refused by storage:`, oC), {
+               if (Ts instanceof zs.b && null !== Ts.status && Ts.status < 500 && !rQ.has(Ts.status) && (null === Ts.storageCode || !uQ.has(Ts.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, Ts), {
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1794-L1795` → after: `L1794-L1795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1794-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1794-L1795) · [Before (L1794-L1795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1794-L1795)

```diff
-               PC = void 0 === CC.part ? "" : ` part ${CC.part.index}`;
-             if (console.warn(`Session replay ${CC.kind} segment ${CC.sequence}${PC} upload failed:`, oC), oC instanceof OC.d && (403 === oC.status && (DC = null, void 0 !== CC.part && this.targets.expire(CC.kind, CC.sequence, CC.part.index)), ++lC >= this.options.maxAttempts)) re … [truncated]
+               Ds = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
+             if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Ds} upload failed:`, Ts), Ts instanceof zs.b && (403 === Ts.status && (Qs = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++fs >= this.options.maxAttempts)) re … [truncated]
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1813` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813)

```diff
-           return "rejected" in lC ? lC : {
+           return "rejected" in fs ? fs : {
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1836` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1836) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1836)

```diff
-         return "rejected" in aC ? aC : {
+         return "rejected" in ws ? ws : {
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1950` → after: `L1950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1950) · [Before (L1950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1950)

```diff
-           }, null !== (oC = CC.completeUntilIndex) && void 0 !== oC ? oC : 0)
+           }, null !== (Ts = ss.completeUntilIndex) && void 0 !== Ts ? Ts : 0)
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1978-L1979` → after: `L1978-L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1978-L1979) · [Before (L1978-L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1978-L1979)

```diff
-     var ID = lC(4296),
-       eD = lC(5740);
+     var xQ = fs(4278),
+       qQ = fs(5754);
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2009` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2009) · [Before (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2009)

```diff
-           console.warn("Session replay couldn't start its video; recording DOM and events without it.", DC), this.videoUnavailable(`video couldn't start: ${DC instanceof Error?DC.message:String(DC)}`)
+           console.warn("Session replay couldn't start its video; recording DOM and events without it.", Qs), this.videoUnavailable(`video couldn't start: ${Qs instanceof Error?Qs.message:String(Qs)}`)
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2015` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2015) · [Before (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2015)

```diff
-           AC = (0, CD.k)(DC),
+           Ks = (0, fQ.m)(Qs),
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2026-L2027` → after: `L2026-L2027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2026-L2027) · [Before (L2026-L2027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2026-L2027)

```diff
-           console.error("Session replay video worker error.", CC.message), this.worker === PC && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${CC.message||"it didn't load"}`))
-         }, this.worker = PC, this.uploads = vC, this.joiner = LC, this.deps.debug.joiner = null !== (lC = null === LC || void 0 === LC ? void 0 : LC.stats) && void 0 !== lC ? lC : null, this.videoStarted = !0, this.deps.stills.start();
+           console.error("Session replay video worker error.", ss.message), this.worker === Ds && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
+         }, this.worker = Ds, this.uploads = vs, this.joiner = Fs, this.deps.debug.joiner = null !== (fs = null === Fs || void 0 === Fs ? void 0 : Fs.stats) && void 0 !== fs ? fs : null, this.videoStarted = !0, this.deps.stills.start();
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2029` → after: `L2029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2029) · [Before (L2029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2029)

```diff
-           cC = (0, BC.d)();
+           Hs = (0, Ls.e)();
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2043)

```diff
-           journalRecordingId: null !== (oC = null === (aC = this.deps.journal) || void 0 === aC ? void 0 : aC.recordingId) && void 0 !== oC ? oC : null
+           journalRecordingId: null !== (Ts = null === (ws = this.deps.journal) || void 0 === ws ? void 0 : ws.recordingId) && void 0 !== Ts ? Ts : null
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2045` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2045) · [Before (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2045)

```diff
-         const hC = function(CC, DC, lC, oC) {
+         const as = function(ss, Qs, fs, Ts) {
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2054` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2054) · [Before (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2054)

```diff
-           frameCostFloorMs: hC.frameCostFloorMs
+           frameCostFloorMs: as.frameCostFloorMs
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2056)

```diff
-           path: hC.path,
+           path: as.path,
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2094` → after: `L2094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2094) · [Before (L2094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2094)

```diff
-               atMs: (0, fC.d)(),
+               atMs: (0, Xs.e)(),
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2098` → after: `L2098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2098) · [Before (L2098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2098)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${CC.level} (${CC.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ss.level} (${ss.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2112` → after: `L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2112) · [Before (L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2112)

```diff
-         this.videoStatus = CC, (0, ID.m)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, eD.e)(CC, DC)
+         this.videoStatus = ss, (0, xQ.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, qQ.i)(ss, Qs)
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2117)

```diff
-         console.warn(`Session replay stats: ${DC} fps encoded, ${CC.encodeWidth}x${CC.encodeHeight} ${CC.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${Qs} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2137` → after: `L2137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2137) · [Before (L2137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2137)

```diff
-     const tD = 3 * FC.d / 4,
+     const iQ = 3 * Vs.b / 4,
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2143` → after: `L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2143) · [Before (L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2143)

```diff
-     var JD = lC(42013);
+     var EQ = fs(41889);
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2151` → after: `L2151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2151) · [Before (L2151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2151)

```diff
-         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : FC.f;
+         let Ts = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Vs.c;
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2165)

```diff
-         const PC = lC.byteLength <= OD.maxBytes ? lC : oC;
+         const Ds = fs.byteLength <= zQ.maxBytes ? fs : Ts;
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2175` → after: `L2175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2175) · [Before (L2175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2175)

```diff
-         if (this.stopped || null === lC || lC.atMs <= (null !== (CC = null === (DC = this.queued) || void 0 === DC ? void 0 : DC.atMs) && void 0 !== CC ? CC : -1 / 0)) return;
+         if (this.stopped || null === fs || fs.atMs <= (null !== (ss = null === (Qs = this.queued) || void 0 === Qs ? void 0 : Qs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2205` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205)

```diff
-         if (this.stopped || null === aC || aC.atMs <= (null !== (CC = null === (DC = this.manifest.contents.still) || void 0 === DC ? void 0 : DC.atMs) && void 0 !== CC ? CC : -1 / 0)) return;
+         if (this.stopped || null === ws || ws.atMs <= (null !== (ss = null === (Qs = this.manifest.contents.still) || void 0 === Qs ? void 0 : Qs.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2208` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2208) · [Before (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2208)

```diff
-         const AC = null !== (oC = null === PC || void 0 === PC ? void 0 : PC.sequence) && void 0 !== oC ? oC : this.nextSequence,
+         const Ks = null !== (Ts = null === Ds || void 0 === Ds ? void 0 : Ds.sequence) && void 0 !== Ts ? Ts : this.nextSequence,
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2220` → after: `L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2220) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2220)

```diff
-         }, DC, VD, this.keepalive)) && void 0 !== lC ? lC : null;
+         }, Qs, YQ, this.keepalive)) && void 0 !== fs ? fs : null;
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2225` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2225) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2225)

```diff
-         } = (0, JD.i)(CC, DC, VD);
+         } = (0, EQ.e)(ss, Qs, YQ);
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2239-L2244` → after: `L2239-L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2239-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2239-L2244) · [Before (L2239-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2239-L2244)

```diff
-     var WD = lC(5752),
-       mD = lC(42021),
-       fD = lC(42023),
-       GD = lC(42025),
-       gD = lC(7722),
-       zD = lC(7730);
+     var bQ = fs(5760),
+       WQ = fs(41892),
+       XQ = fs(41900),
+       RQ = fs(41905),
+       PQ = fs(7664),
+       oQ = fs(7671);
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2251` → after: `L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2251) · [Before (L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2251)

```diff
-         this.writer = new gD.c((0, fC.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
+         this.writer = new PQ.e((0, Xs.e)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.carriedBytes = 0
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2254-L2256` → after: `L2254-L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256) · [Before (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2254-L2256)

```diff
-         null !== CC && (this.setActionBits(CC.getActionBits(), (0, fC.d)()), this.unsubscribers.push(CC.onKey(((CC, DC, lC, oC, aC, PC) => {
-           const AC = (0, zD.f)(CC);
-           aC ? this.writer.writeKey(YD(PC), AC, DC, lC, oC) : 0 !== AC && null === (0, zD.h)(CC) && this.writer.writeKey(YD(PC), 0, DC, lC, oC)
+         null !== ss && (this.setActionBits(ss.getActionBits(), (0, Xs.e)()), this.unsubscribers.push(ss.onKey(((ss, Qs, fs, Ts, ws, Ds) => {
+           const Ks = (0, oQ.g)(ss);
+           ws ? this.writer.writeKey(SQ(Ds), Ks, Qs, fs, Ts) : 0 !== Ks && null === (0, oQ.i)(ss) && this.writer.writeKey(SQ(Ds), 0, Qs, fs, Ts)
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2261-L2263` → after: `L2261-L2263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2261-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2261-L2263) · [Before (L2261-L2263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2261-L2263)

```diff
-         })))), this.unsubscribers.push((0, QD.L)((() => {
-           const CC = (0, QD.i)();
-           this.writer.writeFrame((0, fC.d)() - CC, CC), this.framesSinceFpsSample++, DC()
+         })))), this.unsubscribers.push((0, MQ.N)((() => {
+           const ss = (0, MQ.h)();
+           this.writer.writeFrame((0, Xs.e)() - ss, ss), this.framesSinceFpsSample++, Qs()
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2267` → after: `L2267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2267) · [Before (L2267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2267)

```diff
-         this.writer.writeState((0, fC.d)(), {
+         this.writer.writeState((0, Xs.e)(), {
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2280)

```diff
-         this.writer.writeEvent((0, fC.d)(), CC)
+         this.writer.writeEvent((0, Xs.e)(), ss)
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2296)

```diff
-           DC = (0, fC.d)(),
+           Qs = (0, Xs.e)(),
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2312-L2313` → after: `L2312-L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312-L2313) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312-L2313)

```diff
-     var pD = lC(5767),
-       Cl = lC(42034);
+     var Qf = fs(5770),
+       ff = fs(41912);
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2318-L2320` → after: `L2318-L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2318-L2320) · [Before (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2318-L2320)

```diff
-         const oC = DC.dryRun ? null : null !== (lC = CC.partJoiner) && void 0 !== lC ? lC : null,
-           aC = null === oC ? null : (0, JC.i)(WC(oC)),
-           AC = DC.dryRun ? new JD.b : new JD.e((0, SC.b)().segmentUploadUrl, {
+         const Ts = Qs.dryRun ? null : null !== (fs = ss.partJoiner) && void 0 !== fs ? fs : null,
+           ws = null === Ts ? null : (0, Es.k)(bs(Ts)),
+           Ks = Qs.dryRun ? new EQ.b : new EQ.d((0, Zs.c)().segmentUploadUrl, {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2327-L2328` → after: `L2327-L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327-L2328) · [Before (L2327-L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327-L2328)

```diff
-             KC = UC.i.getItem("replaySkipLowMemory"),
-             LC = "boolean" === typeof KC ? KC : null;
+             ls = rs.k.getItem("replaySkipLowMemory"),
+             Fs = "boolean" === typeof ls ? ls : null;
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2331-L2334` → after: `L2331-L2334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2331-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2331-L2334) · [Before (L2331-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2331-L2334)

```diff
-             maxFps: null !== (DC = MC("replayMaxFps")) && void 0 !== DC ? DC : AC.maxFps,
-             maxMacroblocks: null !== (lC = MC("replayMaxMacroblocks")) && void 0 !== lC ? lC : AC.maxMacroblocks,
-             captureBudgetMsPerSecond: null !== (oC = MC("replayCaptureBudgetMs")) && void 0 !== oC ? oC : AC.captureBudgetMsPerSecond,
-             captureFrameCostFloorMs: null !== (aC = MC("replayCaptureCostFloorMs")) && void 0 !== aC ? aC : AC.captureFrameCostFloorMs,
+             maxFps: null !== (Qs = ps("replayMaxFps")) && void 0 !== Qs ? Qs : Ks.maxFps,
+             maxMacroblocks: null !== (fs = ps("replayMaxMacroblocks")) && void 0 !== fs ? fs : Ks.maxMacroblocks,
+             captureBudgetMsPerSecond: null !== (Ts = ps("replayCaptureBudgetMs")) && void 0 !== Ts ? Ts : Ks.captureBudgetMsPerSecond,
+             captureFrameCostFloorMs: null !== (ws = ps("replayCaptureCostFloorMs")) && void 0 !== ws ? ws : Ks.captureFrameCostFloorMs,
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2338` → after: `L2338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2338) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2338)

```diff
-             skipLowMemoryDevices: null !== LC && void 0 !== LC ? LC : AC.skipLowMemoryDevices
+             skipLowMemoryDevices: null !== Fs && void 0 !== Fs ? Fs : Ks.skipLowMemoryDevices
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2344-L2345` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2344-L2345) · [Before (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2344-L2345)

```diff
-         const bC = (0, pD.d)(this.videoConfig);
-         (0, ID.m)("recorded" === bC ? "video" : "dom_only", CC), this.manifest = new NC(CC.recordingId, CC.uploadToken, !DC.dryRun, {
+         const Us = (0, Qf.b)(this.videoConfig);
+         (0, xQ.k)("recorded" === Us ? "video" : "dom_only", ss), this.manifest = new sQ(ss.recordingId, ss.uploadToken, !Qs.dryRun, {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358)

```diff
-             if ("videoSegments" === DC) null === (oC = this.video.uploads) || void 0 === oC || oC.listed(lC.sequence, null !== (aC = lC.parts) && void 0 !== aC ? aC : null);
+             if ("videoSegments" === Qs) null === (Ts = this.video.uploads) || void 0 === Ts || Ts.listed(fs.sequence, null !== (ws = fs.parts) && void 0 !== ws ? ws : null);
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2367` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2367) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2367)

```diff
-         }), !DC.dryRun && GD.b.supported && (this.journal = new oD(new GD.b, CC, this.manifest.contents, (0, SC.b)())), this.debug = function() {
+         }), !Qs.dryRun && RQ.e.supported && (this.journal = new DQ(new RQ.e, ss, this.manifest.contents, (0, Zs.c)())), this.debug = function() {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387)

```diff
-             this.debug.uploadedBytesByKind[CC.kind] = (null !== (lC = this.debug.uploadedBytesByKind[CC.kind]) && void 0 !== lC ? lC : 0) + CC.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(CC.meta, DC, CC.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[ss.kind] = (null !== (fs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== fs ? fs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, Qs, ss.bytes), this.pageExi … [truncated]
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2391` → after: `L2391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2391) · [Before (L2391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2391)

```diff
-             if (console.warn(`Session replay dropped a ${CC.kind} segment: ${DC}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === CC.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (oC = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${ss.kind} segment: ${Qs}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Ts = this.video.uplo … [truncated]
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2402)

```diff
-             this.stop(`uploads refused: ${CC}`)
+             this.stop(`uploads refused: ${ss}`)
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438) · [Before (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438)

```diff
-             logStats: !0 === UC.i.getItem("replayLogStats")
+             logStats: !0 === rs.k.getItem("replayLogStats")
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2446` → after: `L2446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2446)

```diff
-           const DC = null !== (CC = (0, TC.e)() ? ZC.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== CC ? CC : UC.i.getItem("replayPostHogHost");
+           const Qs = null !== (ss = (0, us.g)() ? ts.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : rs.k.getItem("replayPostHogHost");
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2452` → after: `L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2452) · [Before (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2452)

```diff
-         if (this.ownFpsMonitor = null === cC ? new Cl.e({
+         if (this.ownFpsMonitor = null === Hs ? new ff.c({
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2459` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2459) · [Before (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2459)

```diff
-           }) : null, KC.h.subscribe("sessionReplayLowFps", (CC => {
+           }) : null, ls.k.subscribe("sessionReplayLowFps", (ss => {
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2464` → after: `L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2464) · [Before (L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2464)

```diff
-           })), KC.h.subscribe("sessionReplayStayProgress", (CC => {
+           })), ls.k.subscribe("sessionReplayStayProgress", (ss => {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2466` → after: `L2466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2466) · [Before (L2466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2466)

```diff
-           })), KC.h.subscribe("sessionReplayGameQuit", (CC => {
+           })), ls.k.subscribe("sessionReplayGameQuit", (ss => {
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2472)

```diff
-           })), null !== DC.currentGame && (this.listStay(DC.currentGame), KC.h.zb("sessionReplayStayOpened", DC.currentGame.gameNameWithVariation)), this.start(CC.expiresAtMs), this.dom = null, null !== cC) {
+           })), null !== Qs.currentGame && (this.listStay(Qs.currentGame), ls.k.oU("sessionReplayStayOpened", Qs.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Hs) {
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2476-L2477` → after: `L2476-L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2476-L2477) · [Before (L2476-L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2476-L2477)

```diff
-           }, this.journal, new jC.d);
-           this.dom = lC, (0, eD.d)({
+           }, this.journal, new hs.e);
+           this.dom = fs, (0, qQ.e)({
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2490` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2490) · [Before (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2490)

```diff
-         return null !== (CC = null === (DC = this.videoConfig) || void 0 === DC ? void 0 : DC.manifestIntervalMs) && void 0 !== CC ? CC : 3e4
+         return null !== (ss = null === (Qs = this.videoConfig) || void 0 === Qs ? void 0 : Qs.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2500` → after: `L2500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2500) · [Before (L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2500)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === DC ? lC : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Qs ? fs : {
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2508` → after: `L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2508) · [Before (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2508)

```diff
-         }), this.flushTelemetry(), this.listStay(CC), KC.h.zb("sessionReplayStayOpened", CC.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(ss), ls.k.oU("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2535` → after: `L2535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2535) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2535)

```diff
-           (0, mD.e)(CC) && this.manifest.flagCurrentGame("hadError")
+           (0, WQ.d)(ss) && this.manifest.flagCurrentGame("hadError")
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2539` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2539) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2539)

```diff
-         (0, pD.e)((() => {
+         (0, Qf.c)((() => {
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2546` → after: `L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2546) · [Before (L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2546)

```diff
-           console.warn(`Session replay stopped recording: ${CC}`), this.debug.stoppedReason = CC, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2548` → after: `L2548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2548) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2548)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, eD.h)(), this.telemetry.stop(), this.flushTelemetry(), null === (DC = this.dom) || void 0 === DC || DC.cut(), null === (lC = this.dom) || void 0 === lC || lC.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, qQ.m)(), this.telemetry.stop(), this.flushTelemetry(), null === (Qs = this.dom) || void 0 === Qs || Qs.cut(), null === (fs = this.dom) || void 0 === fs || fs.close(), this.video.endVideo(), this … [truncated]
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-         } = this.video.canvasWatch, aC = AC.b.getLastColyseusPingMs();
+         } = this.video.canvasWatch, ws = Ks.d.getLastColyseusPingMs();
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2559` → after: `L2559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2559) · [Before (L2559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2559)

```diff
-           canvas: null !== (CC = lC.backing) && void 0 !== CC ? CC : lC.canvas,
+           canvas: null !== (ss = fs.backing) && void 0 !== ss ? ss : fs.canvas,
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2622` → after: `L2622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2622) · [Before (L2622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2622)

```diff
-   35814: (CC, DC, lC) => {
+   35707: (ss, Qs, fs) => {
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2626-L2628` → after: `L2627-L2628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2627-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2627-L2628) · [Before (L2626-L2628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2626-L2628)

```diff
-       l: () => KC,
-       o: () => PC,
-       r: () => AC
+       j: () => Ds,
+       n: () => Ks
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2636` → after: `L2636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2636) · [Before (L2636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2636)

```diff
-   35807: (CC, DC, lC) => {
+   35698: (ss, Qs, fs) => {
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2638` → after: `L2638-L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2638-L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2638-L2639) · [Before (L2638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2638)

```diff
-       e: () => PC,
+       c: () => Ds,
+       d: () => Fs,
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2641-L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642) · [Before (L2641-L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2641-L2642)

```diff
-       j: () => KC,
-       k: () => AC,
+       l: () => Ks,
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2644` → after: `L2644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2644) · [Before (L2644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2644)

```diff
-       o: () => vC,
+       p: () => vs,
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2647)

```diff
-     var oC = lC(35814);
+     var Ts = fs(35707);
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2652` → after: `L2652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2652) · [Before (L2652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2652)

```diff
-       LC = oC.e,
+       Fs = Ts.d,
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-   7722: (CC, DC, lC) => {
+   7664: (ss, Qs, fs) => {
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2662-L2663` → after: `L2662-L2663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2662-L2663) · [Before (L2662-L2663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2662-L2663)

```diff
-       c: () => SC,
-       e: () => BC
+       e: () => Zs,
+       h: () => Ls
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2665)

```diff
-     var oC = lC(7730);
+     var Ts = fs(7671);
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2674` → after: `L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2674) · [Before (L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2674)

```diff
-       hC = 5,
+       as = 5,
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2711` → after: `L2711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2711) · [Before (L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2711)

```diff
-         lC.setUint8(oC, vC), lC.setUint32(oC + 1, this.timeUnits(CC), !0), lC.setUint16(oC + 5, jC(DC.backingWidth), !0), lC.setUint16(oC + 7, jC(DC.backingHeight), !0), lC.setUint16(oC + 9, jC(DC.cssWidth), !0), lC.setUint16(oC + 11, jC(DC.cssHeight), !0), lC.setUint16(oC + 13,  … [truncated]
+         fs.setUint8(Ts, vs), fs.setUint32(Ts + 1, this.timeUnits(ss), !0), fs.setUint16(Ts + 5, hs(Qs.backingWidth), !0), fs.setUint16(Ts + 7, hs(Qs.backingHeight), !0), fs.setUint16(Ts + 9, hs(Qs.cssWidth), !0), fs.setUint16(Ts + 11, hs(Qs.cssHeight), !0), fs.setUint16(Ts + 13,  … [truncated]
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2726)

```diff
-         this.view.setUint8(PC, hC), this.view.setUint32(PC + 1, this.timeUnits(CC), !0), this.view.setUint8(PC + 5, DC), this.view.setUint8(PC + 6, (lC ? XC : 0) | (oC ? RC : 0) | (aC ? EC : 0)), this.length += iC
+         this.view.setUint8(Ds, as), this.view.setUint32(Ds + 1, this.timeUnits(ss), !0), this.view.setUint8(Ds + 5, Qs), this.view.setUint8(Ds + 6, (fs ? es : 0) | (Ts ? ns : 0) | (ws ? Ns : 0)), this.length += ys
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-       if (lC < AC || lC > PC || DC.getUint32(0, !0) !== aC) throw new Error(`Not a version ${AC}-${PC} replay telemetry chunk`);
+       if (fs < Ks || fs > Ds || Qs.getUint32(0, !0) !== ws) throw new Error(`Not a version ${Ks}-${Ds} replay telemetry chunk`);
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2778` → after: `L2778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2778) · [Before (L2778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2778)

```diff
-             renderer: null !== (ZC = wC[DC.getUint8(sC + 15)]) && void 0 !== ZC ? ZC : "unknown",
+             renderer: null !== (ts = Cs[Qs.getUint8(ds + 15)]) && void 0 !== ts ? ts : "unknown",
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2787` → after: `L2787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2787) · [Before (L2787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2787)

```diff
-             event: null !== (UC = uC[DC.getUint8(sC + 5)]) && void 0 !== UC ? UC : "none"
+             event: null !== (rs = ks[Qs.getUint8(ds + 5)]) && void 0 !== rs ? rs : "none"
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2794` → after: `L2794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2794) · [Before (L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2794)

```diff
-           if (CC !== hC || !SC.inputRecorded) throw new Error(`Unknown replay telemetry record type ${CC} at byte ${sC}`);
+           if (ss !== as || !Zs.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${ds}`);
```

#### 180. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2800` → after: `L2800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2800) · [Before (L2800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2800)

```diff
-               code: null !== (TC = oC.d[DC.getUint8(sC + 5)]) && void 0 !== TC ? TC : oC.d[0],
+               code: null !== (us = Ts.d[Qs.getUint8(ds + 5)]) && void 0 !== us ? us : Ts.d[0],
```

#### 181. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2811` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2811) · [Before (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2811)

```diff
-   37970: CC => {
+   37890: ss => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42062: (CC, DC, lC) => {
+   41940: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var oC = lC(41980),
-       aC = lC(46),
-       PC = lC(41974),
-       AC = lC(41957),
-       KC = lC(41976),
-       LC = lC(1331);
+     var Ts = fs(41845),
+       ws = fs(34),
+       Ds = fs(41835),
+       Ks = fs(41813),
+       ls = fs(41838),
+       Fs = fs(1284);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         aC = (0, LC.u)(vC),
-         PC = void 0 === lC ? aC : (0, LC.m)([lC, aC]);
+         ws = (0, Fs.r)(vs),
+         Ds = void 0 === fs ? ws : (0, Fs.j)([fs, ws]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!DC.ok) throw new Error(`HTTP ${DC.status}`);
+         if (!Qs.ok) throw new Error(`HTTP ${Qs.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43-L49` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43-L49) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43-L49)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${DC}; uploading it from the journal.`, KC), null
-       }
-     }
-     var cC = lC(42003),
-       hC = lC(42025),
-       kC = lC(5759),
-       QC = lC(42007);
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${Qs}; uploading it from the journal.`, ls), null
+       }
+     }
+     var Hs = fs(41876),
+       as = fs(41905),
+       Bs = fs(5763),
+       Os = fs(41881);
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L61)

```diff
-         return console.warn(`Session replay couldn't mux late ${oC} segment ${aC}; skipping it.`, KC), "refused"
+         return console.warn(`Session replay couldn't mux late ${Ts} segment ${ws}; skipping it.`, ls), "refused"
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L73)

```diff
-         return "rejected" in KC ? (console.warn(`Session replay late ${oC} segment ${aC} refused: ${KC.reason}`), KC.retryable ? "retryLater" : "refused") : (await lC.put(KC.uploadUrl, AC, PC, KC.ifNoneMatch), "uploaded")
+         return "rejected" in ls ? (console.warn(`Session replay late ${Ts} segment ${ws} refused: ${ls.reason}`), ls.retryable ? "retryLater" : "refused") : (await fs.put(ls.uploadUrl, Ks, Ds, ls.ifNoneMatch), "uploaded")
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L75)

```diff
-         return console.warn(`Session replay late ${oC} segment ${aC} upload failed; trying again later.`, KC), "retryLater"
+         return console.warn(`Session replay late ${Ts} segment ${ws} upload failed; trying again later.`, ls), "retryLater"
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L81)

```diff
-         PC = (null !== (oC = lC.domSegments) && void 0 !== oC ? oC : []).filter((CC => CC.endMs <= aC));
+         Ds = (null !== (Ts = fs.domSegments) && void 0 !== Ts ? Ts : []).filter((ss => ss.endMs <= ws));
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L83)

```diff
-       for (const AC of (0, QC.f)({
+       for (const Ks of (0, Os.g)({
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L94-L98` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L94-L98) · [Before (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L94-L98)

```diff
-     var iC = lC(42071),
-       XC = lC(42087),
-       RC = lC(42140),
-       EC = lC(42178),
-       xC = lC(42151);
+     var ys = fs(41945),
+       es = fs(41959),
+       ns = fs(42013),
+       Ns = fs(42051),
+       cs = fs(42029);
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L106)

```diff
-           format: new XC.i({
+           format: new es.f({
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L116-L117)

```diff
-           target: new RC.g
-         }), this.source = new EC.i(CC), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new ns.d
+         }), this.source = new Ns.g(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L127)

```diff
-         const aC = new xC.d(CC, DC, (lC - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const ws = new cs.c(ss, Qs, (fs - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L141)

```diff
-           endUs: null !== (CC = this.addingTimestampUs) && void 0 !== CC ? CC : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L152)

```diff
-     lC(41995);
+     fs(41867);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L193)

```diff
-       return void 0 !== aC && (null === lC || aC.partsLanded > lC.partsLanded) ? aC : lC
+       return void 0 !== ws && (null === fs || ws.partsLanded > fs.partsLanded) ? ws : fs
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L233)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${vC} in time; uploading it from the journal.`, KC), DC = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${vs} in time; uploading it from the journal.`, ls), Qs = null
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L242)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${DC.recordingId}; trying again later.`, iC), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${Qs.recordingId}; trying again later.`, ys), {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L262)

```diff
-             return null === lC ? CC : Math.max(CC, lC + 1)
+             return null === fs ? ss : Math.max(ss, fs + 1)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L274-L275` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L274-L275) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L274-L275)

```diff
-                 hC = null === (aC = CC.joined) || void 0 === aC ? void 0 : aC.get(KC.segmentId),
-                 kC = null !== LC && void 0 !== hC ? {
+                 as = null === (ws = ss.joined) || void 0 === ws ? void 0 : ws.get(ls.segmentId),
+                 Bs = null !== Fs && void 0 !== as ? {
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L277)

```diff
-                   ...hC.meta
+                   ...as.meta
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L285)

```diff
-                 QC = null !== (PC = null !== (AC = null === hC || void 0 === hC ? void 0 : hC.completeUntilUs) && void 0 !== AC ? AC : null === cC || void 0 === cC ? void 0 : cC.completeUntilUs) && void 0 !== PC ? PC : null,
+                 Os = null !== (Ds = null !== (Ks = null === as || void 0 === as ? void 0 : as.completeUntilUs) && void 0 !== Ks ? Ks : null === Hs || void 0 === Hs ? void 0 : Hs.completeUntilUs) && void 0 !== Ds ? Ds : null,
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L294)

```diff
-                 }(null === QC ? bC : bC.filter((CC => CC.timestampUs >= QC))),
+                 }(null === Os ? Us : Us.filter((ss => ss.timestampUs >= Os))),
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L319)

```diff
-           }), null !== (lC = DC.nextDomSequence) && void 0 !== lC ? lC : 0);
+           }), null !== (fs = Qs.nextDomSequence) && void 0 !== fs ? fs : 0);
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L344)

```diff
-       const hC = async aC => {
+       const as = async ws => {
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L355)

```diff
-               oC = null !== (PC = null === lC || void 0 === lC ? void 0 : lC.sequence) && void 0 !== PC ? PC : vC.nextSequence;
+               Ts = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.sequence) && void 0 !== Ds ? Ds : vs.nextSequence;
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L362)

```diff
-             console.warn(`Session replay couldn't drop what it sent of ${DC.recordingId} from its journal.`, iC)
+             console.warn(`Session replay couldn't drop what it sent of ${Qs.recordingId} from its journal.`, ys)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L388)

```diff
-             if ("retryLater" === oC) return await hC(oC);
+             if ("retryLater" === Ts) return await as(Ts);
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L403)

```diff
-         if ("retryLater" === oC) return await hC(oC);
+         if ("retryLater" === Ts) return await as(Ts);
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L423)

```diff
-         if ("retryLater" === oC) return await hC(oC);
+         if ("retryLater" === Ts) return await as(Ts);
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L443)

```diff
-         if ("retryLater" === aC) return await hC(aC);
+         if ("retryLater" === ws) return await as(ws);
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L467)

```diff
-       return oC.size > 0 ? await hC("retryLater") : KC() ? {
+       return Ts.size > 0 ? await as("retryLater") : ls() ? {
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L475-L476` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L475-L476) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L475-L476)

```diff
-     var dC = lC(41991),
-       MC = lC(42013);
+     var Is = fs(41855),
+       ps = fs(41889);
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L479-L482` → after: `L479-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L479-L482) · [Before (L479-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L479-L482)

```diff
-       if (!hC.b.supported || void 0 === CC) return;
-       const DC = new hC.b,
-         lC = new dC.b,
-         LC = new PC.d,
+       if (!as.e.supported || void 0 === ss) return;
+       const Qs = new as.e,
+         fs = new Is.e,
+         Fs = new Ds.e,
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L505)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${oC.recordingId}; forgetting it.`, lC), aC = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Ts.recordingId}; forgetting it.`, fs), ws = {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L517)

```diff
-               console.warn(`Session replay couldn't forget ${oC.recordingId}'s journal.`, lC)
+               console.warn(`Session replay couldn't forget ${Ts.recordingId}'s journal.`, fs)
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L526)

```diff
-             return new MC.e((null !== (DC = CC.endpoints) && void 0 !== DC ? DC : (0, KC.b)()).segmentUploadUrl, {
+             return new ps.d((null !== (Qs = ss.endpoints) && void 0 !== Qs ? Qs : (0, ls.c)()).segmentUploadUrl, {
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L532)

```diff
-             return (0, cC.d)((null !== (lC = CC.endpoints) && void 0 !== lC ? lC : (0, KC.b)()).manifestUrl, DC)
+             return (0, Hs.d)((null !== (fs = ss.endpoints) && void 0 !== fs ? fs : (0, ls.c)()).manifestUrl, Qs)
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L535)

```diff
-             await CC.request((0, kC.s)(DC), {
+             await ss.request((0, Bs.r)(Qs), {
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L542)

```diff
-           packDom: CC => LC.pack(CC).catch((() => (0, AC.c)(CC))),
+           packDom: ss => Fs.pack(ss).catch((() => (0, Ks.e)(ss))),
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L547)

```diff
-             return null !== (DC = CC.lateUploadUntilMs) && void 0 !== DC ? DC : CC.expiresAtMs + oC.b
+             return null !== (Qs = ss.lateUploadUntilMs) && void 0 !== Qs ? Qs : ss.expiresAtMs + Ts.c
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L553-L554) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L553-L554)

```diff
-       for (const oC of vC) "live" !== oC.outcome && console.info(`Session replay: ${oC.outcome} what an earlier page load left of ${oC.recordingId} (${oC.videoSegments} video, ${oC.telemetrySegments} telemetry, ${oC.domSegments} page recording).`);
-       0 === (await DC.listRecordings()).length && aC.i.removeItem(kC.m)
+       for (const Ts of vs) "live" !== Ts.outcome && console.info(`Session replay: ${Ts.outcome} what an earlier page load left of ${Ts.recordingId} (${Ts.videoSegments} video, ${Ts.telemetrySegments} telemetry, ${Ts.domSegments} page recording).`);
+       0 === (await Qs.listRecordings()).length && ws.k.removeItem(Bs.k)
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557)

```diff
-   42146: () => {}
+   42022: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/textureNameTable.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310)

#### 1. `bundles/bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-d38a57138b5a2a0d33a7525a47df22137ae3ffec9b04af4648a7cd7a7c0c9310) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   55495: (CC, DC, lC) => {
+   55477: (ss, Qs, fs) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackFeed.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879)

#### 1. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   55477: (CC, DC, lC) => {
+   55459: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var oC = lC(1321),
-       aC = lC(46),
-       PC = lC(55462);
+     var Ts = fs(1272),
+       ws = fs(34),
+       Ds = fs(55441);
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const lC = new PC.e({
-         store: aC.h,
+       const fs = new Ds.c({
+         store: ws.g,
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const DC = await fetch(`${oC.clientSideServerUrls.texturePackUrl}/${CC}.json`, {
+           const Qs = await fetch(`${Ts.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!DC.ok) throw new Error(`fetching texture pack ${CC} answered HTTP ${DC.status}`);
+           if (!Qs.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${Qs.status}`);
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-6816a2ac681bd750233583d12423cb583cf0d2fdd6ce01d05d5876c174d57879) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, PC.i)(lC), lC
+       return (0, Ds.f)(fs), fs
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/texturePackStorage.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/texturePackStorage.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383)

#### 1. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   35975: (CC, DC, lC) => {
+   35859: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => aC.c,
-       takeOneShotTexturePack: () => oC.g
+       announceStoredTexturePack: () => ws.b,
+       takeOneShotTexturePack: () => Ts.i
```

#### 3. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var oC = lC(35977),
-       aC = lC(35984)
+     var Ts = fs(35865),
+       ws = fs(35872)
```

#### 4. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   35984: (CC, DC, lC) => {
+   35872: (ss, Qs, fs) => {
```

#### 5. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       c: () => aC,
-       d: () => PC
+       b: () => ws,
+       f: () => Ds
```

#### 6. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var oC = lC(4711);
+     var Ts = fs(4712);
```

#### 7. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const DC = new BroadcastChannel(oC.n);
+         const Qs = new BroadcastChannel(Ts.l);
```

#### 8. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof DC ? DC : null
+       return "string" === typeof Qs ? Qs : null
```

#### 9. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   35977: (CC, DC, lC) => {
+   35865: (ss, Qs, fs) => {
```

#### 10. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L41-L42)

```diff
-       f: () => aC,
-       g: () => PC
+       e: () => ws,
+       i: () => Ds
```

#### 11. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var oC = lC(4711);
+     var Ts = fs(4712);
```

#### 12. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const PC = AC(await CC.getItem(oC.g, DC));
+       const Ds = Ks(await ss.getItem(Ts.h, Qs));
```

#### 13. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const KC = await CC.getItem(oC.j, DC);
+       const ls = await ss.getItem(Ts.i, Qs);
```

#### 14. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([CC.removeItem(oC.g), CC.removeItem(oC.j)])
+         await Promise.all([ss.removeItem(Ts.h), ss.removeItem(Ts.i)])
```

#### 15. `bundles/bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-39e5ff9ac42b33b5acf1e481ff83d620ae8561e6b901c0fc3dfb89e7a8794383) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof KC ? KC : null
+         source: "string" === typeof ls ? ls : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/wasmClientGame.js` (u1vbvt.471173eb → qj933q.ae719458)

- **File**: `bundles/bloxd.io/chunks/js/wasmClientGame.js` (1060 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b)

#### 1. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   52457: (CC, DC, lC) => {
+   52443: (ss, Qs, fs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L29` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6-L29) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L6-L29)

```diff
-       "./bedwars/bedwarsClient": [41394, 9],
-       "./bridgeBattle/bridgeBattleClient": [41402, 10],
-       "./buildAFactory2/buildAFactory2Client": [40554, 90, 87, 88, 265, 281, 11],
-       "./classic/classicClient": [41408, 12],
-       "./classic/smp2/smp2Client": [41415, 13],
-       "./clutch/clutchClient": [41437, 14],
-       "./containmentBreach/containmentBreachClient": [41443, 15],
-       "./cooking/cookingClient": [41592, 16],
-       "./defusal/defusalClient": [41600, 17],
-       "./frontline/frontlineClient": [41602, 90, 87, 88, 18],
-       "./goalRush/goalRushClient": [41639, 19],
-       "./greenville/greenvilleClient": [41646, 177, 229, 20],
-       "./hideseek/hideseekClient": [41689, 21],
-       "./luckyBedwars/luckyBedwarsClient": [41696, 22],
-       "./murderMystery/murderMysteryClient": [41704, 23],
-       "./ninetyNineNights/ninetyNineNightsClient": [41713, 24],
- ... (8 more removed lines; see GitHub link above)
+       "./bedwars/bedwarsClient": [41333, 9],
+       "./bridgeBattle/bridgeBattleClient": [41341, 10],
+       "./buildAFactory2/buildAFactory2Client": [40497, 90, 87, 88, 265, 281, 11],
+       "./classic/classicClient": [41348, 12],
+       "./classic/smp2/smp2Client": [41356, 13],
+       "./clutch/clutchClient": [41376, 14],
+       "./containmentBreach/containmentBreachClient": [41382, 15],
+       "./cooking/cookingClient": [41478, 16],
+       "./defusal/defusalClient": [41483, 17],
+       "./frontline/frontlineClient": [41491, 90, 87, 88, 18],
+       "./goalRush/goalRushClient": [41515, 19],
+       "./greenville/greenvilleClient": [41522, 177, 229, 20],
+       "./hideseek/hideseekClient": [41560, 21],
+       "./luckyBedwars/luckyBedwarsClient": [41563, 22],
+       "./murderMystery/murderMysteryClient": [41568, 23],
+       "./ninetyNineNights/ninetyNineNightsClient": [41574, 24],
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L41)

```diff
-     aC.keys = () => Object.keys(oC), aC.id = 52457, CC.exports = aC
+     ws.keys = () => Object.keys(Ts), ws.id = 52443, ss.exports = ws
```

#### 4. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L43)

```diff
-   38441: (CC, DC, lC) => {
+   38403: (ss, Qs, fs) => {
```

#### 5. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L45-L47` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L45-L46) · [Before (L45-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L45-L47)

```diff
-       c: () => bC,
-       g: () => KC,
-       i: () => vC,
+       d: () => Us,
+       h: () => ls,
```

#### 6. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L48-L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L49)

```diff
-       l: () => RC
+       l: () => Fs,
+       n: () => ns
```

#### 7. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L51-L52` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L51-L52) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L51-L52)

```diff
-     var oC = lC(710),
-       aC = lC(2022),
+     var Ts = fs(649),
+       ws = fs(1932),
```

#### 8. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L56)

```diff
-         this.width = CC, this.mc = DC, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(CC * DC)
+         this.width = ss, this.gH = Qs, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(ss * Qs)
```

#### 9. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L63` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L63) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L63)

```diff
-         this.next = (this.next + 1) % this.mc, this.size = Math.min(this.size + 1, this.mc)
+         this.next = (this.next + 1) % this.gH, this.size = Math.min(this.size + 1, this.gH)
```

#### 10. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L69` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L69)

```diff
-           oC = (this.next - this.size + this.mc) % this.mc;
+           Ts = (this.next - this.size + this.gH) % this.gH;
```

#### 11. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L71)

```diff
-           const PC = (oC + aC) % this.mc * this.width;
+           const Ds = (Ts + ws) % this.gH * this.width;
```

#### 12. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L83-L86` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L83-L86) · [Before (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L83-L86)

```diff
-         pb: 1,
-         RV: 2,
-         sV: 3,
-         Uy: 4
+         QH: 1,
+         oq: 2,
+         Qm: 3,
+         UM: 4
```

#### 13. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L109)

```diff
-       hC = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
+       as = ["nowMs", "dtMs", "rawX", "rawY", "turnedX", "turnedY", "outcome", "velocityX", "velocityY", "limit"],
```

#### 14. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L120)

```diff
-         this.steps = new AC(KC, cC), this.events = new AC(kC.length, cC), this.frames = new AC(QC.length, cC), this.cameraSets = new AC(PC.d, 256), this.changes = new AC(yC.length, 256)
+         this.steps = new Ks(ls, Hs), this.events = new Ks(Bs.length, Hs), this.frames = new Ks(Os.length, Hs), this.cameraSets = new Ks(Ds.i, 256), this.changes = new Ks(Ms.length, 256)
```

#### 15. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L141)

```diff
-         CC[DC + 6] !== LC.Uy && (null === (lC = this.rings) || void 0 === lC || lC.steps.push(CC, DC))
+         ss[Qs + 6] !== Fs.UM && (null === (fs = this.rings) || void 0 === fs || fs.steps.push(ss, Qs))
```

#### 16. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L172)

```diff
-         return [`look records (${this.startedClient}): ${hC.join(",")}`, ...null !== (CC = null === lC || void 0 === lC ? void 0 : lC.steps.lines()) && void 0 !== CC ? CC : [], `mousemove events: ${kC.join(",")}`, ...null !== (DC = null === lC || void 0 === lC ? void 0 : lC.event … [truncated]
+         return [`look records (${this.startedClient}): ${as.join(",")}`, ...null !== (ss = null === fs || void 0 === fs ? void 0 : fs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${Bs.join(",")}`, ...null !== (Qs = null === fs || void 0 === fs ? void 0 : fs.event … [truncated]
```

#### 17. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L181` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L181) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L181)

```diff
-             const PC = null !== (lC = null === CC || void 0 === CC ? void 0 : CC.rows(oC, aC)) && void 0 !== lC ? lC : [];
+             const Ds = null !== (fs = null === ss || void 0 === ss ? void 0 : ss.rows(Ts, ws)) && void 0 !== fs ? fs : [];
```

#### 18. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L189-L190` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L189-L190) · [Before (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L189-L190)

```diff
-           version: oC.c,
-           client: null !== (lC = this.startedClient) && void 0 !== lC ? lC : "not started",
+           version: Ts.d,
+           client: null !== (fs = this.startedClient) && void 0 !== fs ? fs : "not started",
```

#### 19. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L201)

```diff
-           ki: null !== document.pointerLockElement,
+           SM: null !== document.pointerLockElement,
```

#### 20. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L207)

```diff
-           lookSteps: AC(null === PC || void 0 === PC ? void 0 : PC.steps, hC),
+           lookSteps: Ks(null === Ds || void 0 === Ds ? void 0 : Ds.steps, as),
```

#### 21. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L216)

```diff
-         (0, aC.d)(new Blob([DC], {
+         (0, ws.c)(new Blob([Qs], {
```

#### 22. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L222)

```diff
-   41132: (CC, DC, lC) => {
+   41108: (ss, Qs, fs) => {
```

#### 23. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L224-L225)

```diff
-       c: () => vC,
-       d: () => LC
+       e: () => vs,
+       g: () => Fs
```

#### 24. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L245)

```diff
-       const hC = {};
+       const as = {};
```

#### 25. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L247)

```diff
-         for (const [aC, PC] of Object.entries(AC)) "string" !== typeof PC && "number" !== typeof PC || (hC[aC] = PC);
+         for (const [ws, Ds] of Object.entries(Ks)) "string" !== typeof Ds && "number" !== typeof Ds || (as[ws] = Ds);
```

#### 26. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L253)

```diff
-         params: hC,
+         params: as,
```

#### 27. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L266)

```diff
-     var KC = lC(29);
+     var ls = fs(28);
```

#### 28. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L275)

```diff
-           if (CC !== oC) Promise.all([lC.e(123), lC.e(124), lC.e(119), lC.e(121), lC.e(256)]).then((() => lC(54599))).then((lC => {
+           if (ss !== Ts) Promise.all([fs.e(123), fs.e(124), fs.e(119), fs.e(121), fs.e(256)]).then((() => fs(54585))).then((fs => {
```

#### 29. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L281)

```diff
-             console.error(`Game message ${CC} failed`, DC)
+             console.error(`Game message ${ss} failed`, Qs)
```

#### 30. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L286)

```diff
-             Promise.all([lC.e(228), lC.e(628)]).then((() => lC(54594))).then((CC => {
+             Promise.all([fs.e(228), fs.e(628)]).then((() => fs(54580))).then((ss => {
```

#### 31. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L292)

```diff
-               console.error(`Game message ${CC} failed`, DC)
+               console.error(`Game message ${ss} failed`, Qs)
```

#### 32. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L295-L296` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L295-L296) · [Before (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L295-L296)

```diff
-       else KC.h.zb("showPetUi", DC);
-       else KC.h.zb("refetchCode")
+       else ls.k.oU("showPetUi", Qs);
+       else ls.k.oU("refetchCode")
```

#### 33. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-   10262: (CC, DC, lC) => {
+   10266: (ss, Qs, fs) => {
```

#### 34. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L301-L304` → after: `L301-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L301-L304) · [Before (L301-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L301-L304)

```diff
-       e: () => aC,
-       i: () => AC,
-       m: () => KC,
-       n: () => LC
+       c: () => ws,
+       g: () => Ks,
+       h: () => ls,
+       l: () => Fs
```

#### 35. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L306)

```diff
-     var oC = lC(29);
+     var Ts = fs(28);
```

#### 36. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L315)

```diff
-       CC !== PC && (PC = CC, oC.h.zb(aC, CC))
+       ss !== Ds && (Ds = ss, Ts.k.oU(ws, ss))
```

#### 37. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L322` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L322) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L322)

```diff
-   52453: (CC, DC, lC) => {
+   52438: (ss, Qs, fs) => {
```

#### 38. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L324-L325)

```diff
-       b: () => oC,
-       e: () => aC
+       e: () => Ts,
+       g: () => ws
```

#### 39. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L334)

```diff
-   35759: (CC, DC, lC) => {
+   35656: (ss, Qs, fs) => {
```

#### 40. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L337)

```diff
-       e: () => LC
+       c: () => Fs
```

#### 41. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L339)

```diff
-     var oC = lC(22);
+     var Ts = fs(20);
```

#### 42. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L346)

```diff
-       return null === (CC = oC.e.get("showDistantNametags")) || void 0 === CC || CC
+       return null === (ss = Ts.d.get("showDistantNametags")) || void 0 === ss || ss
```

#### 43. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L355)

```diff
-       }()) && void 0 !== CC ? CC : KC() ? 0 : aC
+       }()) && void 0 !== ss ? ss : ls() ? 0 : ws
```

#### 44. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L358)

```diff
-   44255: (CC, DC, lC) => {
+   44087: (ss, Qs, fs) => {
```

#### 45. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L360)

```diff
-       blockIdOf: () => Av.d,
+       blockIdOf: () => vv.e,
```

#### 46. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L364)

```diff
-       drainTextRerasters: () => NK.e,
+       drainTextRerasters: () => QF.d,
```

#### 47. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L371-L372` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L371-L372) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L371-L372)

```diff
-       loadTextIcons: () => NK.f,
-       rasterText: () => YK.i,
+       loadTextIcons: () => QF.e,
+       rasterText: () => sF.g,
```

#### 48. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L374-L376` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L374-L376) · [Before (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L374-L376)

```diff
-       readDrawCensus: () => bv.f,
-       setTextHost: () => NK.o,
-       setTextLocalPlayer: () => NK.p,
+       readDrawCensus: () => Bv.g,
+       setTextHost: () => QF.i,
+       setTextLocalPlayer: () => QF.k,
```

#### 49. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L381-L382` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381-L382) · [Before (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L381-L382)

```diff
-       textChanged: () => NK.u,
-       warmText: () => YK.o,
+       textChanged: () => QF.q,
+       warmText: () => sF.i,
```

#### 50. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L385-L402` → after: `L385-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L385-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L385-L402) · [Before (L385-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L385-L402)

```diff
-     lC(38645);
-     var oC = lC(22),
-       aC = lC(38871),
-       PC = lC(41273),
-       AC = lC(29),
-       KC = lC(4883),
-       LC = lC(38868),
-       vC = lC(1438),
-       bC = lC(684),
-       cC = lC(40301),
-       hC = lC(5928),
-       kC = lC(38286),
-       QC = lC(43104);
-     const rC = QC.Ab / 4,
-       yC = QC.q.PlaySound,
-       iC = QC.q.SoundReset,
- ... (2 more removed lines; see GitHub link above)
+     fs(38595);
+     var Ts = fs(20),
+       ws = fs(38802),
+       Ds = fs(41239),
+       Ks = fs(28),
+       ls = fs(4889),
+       Fs = fs(38793),
+       vs = fs(1369),
+       Us = fs(632),
+       Hs = fs(40242),
+       as = fs(5926),
+       Bs = fs(38240),
+       Os = fs(42973);
+     const As = Os.Hb / 4,
+       Ms = Os.o.PlaySound,
+       ys = Os.o.SoundReset,
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L406)

```diff
-         this.core = CC, this.memory = DC, this.audio = lC, this.serverIds = new Int32Array(256).fill(QC.Uc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = ss, this.memory = Qs, this.audio = fs, this.serverIds = new Int32Array(256).fill(Os.Qc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L411` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L411) · [Before (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L411)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.LAC(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.ZKs(), this.ensureViews()), this.scratchPtr
```

#### 53. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L424)

```diff
-         return QC.v.localId(this.apiView, 0)
+         return Os.s.localId(this.apiView, 0)
```

#### 54. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L427)

```diff
-         return QC.v.localDeaths(this.apiView, 0)
+         return Os.s.localDeaths(this.apiView, 0)
```

#### 55. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L431-L435` → after: `L431-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L431-L435) · [Before (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L431-L435)

```diff
-           DC = QC.v.entRenderPtr(CC, 0),
-           lC = QC.v.entVisPtr(CC, 0),
-           oC = QC.v.entCapacity(CC, 0);
-         if (DC !== this.renderPtr || lC !== this.visPtr || oC !== this.mc || this.renderBuffer !== this.buffer) {
-           this.renderPtr = DC, this.visPtr = lC, this.mc = oC, this.renderBuffer = this.buffer;
+           Qs = Os.s.entRenderPtr(ss, 0),
+           fs = Os.s.entVisPtr(ss, 0),
+           Ts = Os.s.entCapacity(ss, 0);
+         if (Qs !== this.renderPtr || fs !== this.visPtr || Ts !== this.gH || this.renderBuffer !== this.buffer) {
+           this.renderPtr = Qs, this.visPtr = fs, this.gH = Ts, this.renderBuffer = this.buffer;
```

#### 56. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L438)

```diff
-           this.renderCapacity = CC && aC ? oC : 0, this.render = CC && aC ? CC : new Float32Array(0), this.vis = CC && aC ? aC : new Uint8Array(0)
+           this.renderCapacity = ss && ws ? Ts : 0, this.render = ss && ws ? ss : new Float32Array(0), this.vis = ss && ws ? ws : new Uint8Array(0)
```

#### 57. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L443)

```diff
-           return (0, kC.n)(CC, this.memory().buffer, DC, lC, oC)
+           return (0, Bs.t)(ss, this.memory().buffer, Qs, fs, Ts)
```

#### 58. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L450` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L450)

```diff
-           return (0, kC.f)(this.memory().buffer, CC, DC, lC, oC)
+           return (0, Bs.g)(this.memory().buffer, ss, Qs, fs, Ts)
```

#### 59. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L458)

```diff
-         return (null === oC || void 0 === oC ? void 0 : oC.buffer) === this.memory().buffer && oC.byteOffset === lC && oC.byteLength >= CC ? oC : (this.scratchView = this.memoryData(lC, CC, 8, DC), this.scratchView)
+         return (null === Ts || void 0 === Ts ? void 0 : Ts.buffer) === this.memory().buffer && Ts.byteOffset === fs && Ts.byteLength >= ss ? Ts : (this.scratchView = this.memoryData(fs, ss, 8, Qs), this.scratchView)
```

#### 60. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L482-L483` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L482-L483) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L482-L483)

```diff
-             aC = vC + hC.T;
-           if (lC === QC.q.EntitySpawned) {
+             ws = vs + as.O;
+           if (fs === Os.o.EntitySpawned) {
```

#### 61. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L485-L489` → after: `L485-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L485-L489) · [Before (L485-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L485-L489)

```diff
-             if (oC !== QC.Fb.BYTES) throw jC(lC, vC, oC);
-             const CC = QC.Fb.serverId(PC, aC);
-             this.spawned(CC, QC.Fb.index(PC, aC), QC.Fb.kind(PC, aC)), null === (AC = DC.entityAdded) || void 0 === AC || AC.call(DC, CC)
-           } else if ((lC === QC.q.ChunkSlot || lC === QC.q.EntityInfoChanged) && !(0, QC.ee)(lC, PC, aC, oC, DC)) throw jC(lC, vC, oC);
-           vC = aC + (0, hC.pe)(oC)
+             if (Ts !== Os.Mb.BYTES) throw hs(fs, vs, Ts);
+             const ss = Os.Mb.serverId(Ds, ws);
+             this.spawned(ss, Os.Mb.index(Ds, ws), Os.Mb.kind(Ds, ws)), null === (Ks = Qs.entityAdded) || void 0 === Ks || Ks.call(Qs, ss)
+           } else if ((fs === Os.o.ChunkSlot || fs === Os.o.EntityInfoChanged) && !(0, Os.ce)(fs, Ds, ws, Ts, Qs)) throw hs(fs, vs, Ts);
+           vs = ws + (0, as.Ne)(Ts)
```

#### 62. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L504-L506` → after: `L504-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L504-L506) · [Before (L504-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L504-L506)

```diff
-             PC = aC + hC.T;
-           if ((65535 & CC) === QC.q.EntityDespawned && CC >>> 16 === QC.Fb.BYTES) {
-             const CC = QC.Fb.serverId(lC, PC);
+             Ds = ws + as.O;
+           if ((65535 & ss) === Os.o.EntityDespawned && ss >>> 16 === Os.Mb.BYTES) {
+             const ss = Os.Mb.serverId(fs, Ds);
```

#### 63. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L508` → after: `L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L508) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L508)

```diff
-             if (this.despawned(CC, QC.Fb.index(lC, PC))) null === (oC = DC.entityRemoved) || void 0 === oC || oC.call(DC, CC)
+             if (this.despawned(ss, Os.Mb.index(fs, Ds))) null === (Ts = Qs.entityRemoved) || void 0 === Ts || Ts.call(Qs, ss)
```

#### 64. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L510)

```diff
-           aC = PC + (0, hC.pe)(CC >>> 16)
+           ws = Ds + (0, as.Ne)(ss >>> 16)
```

#### 65. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L526)

```diff
-             BC = wC + hC.T;
+             Ls = Cs + as.O;
```

#### 66. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L529)

```diff
-           else if (oC === hC.V.LocalPlayerBound) {
+           else if (Ts === as.R.LocalPlayerBound) {
```

#### 67. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L531` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L531) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L531)

```diff
-             if (SC !== hC.Ib) throw jC(oC, wC, SC);
+             if (Zs !== as.Hb) throw hs(Ts, Cs, Zs);
```

#### 68. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-           } else if (oC === hC.V.LocalHurt) {
+           } else if (Ts === as.R.LocalHurt) {
```

#### 69. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L535)

```diff
-             if (SC !== hC.Fb) throw jC(oC, wC, SC);
+             if (Zs !== as.Gb) throw hs(Ts, Cs, Zs);
```

#### 70. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L537` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L537) · [Before (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L537)

```diff
-           } else if (oC === hC.V.AttackHit) {
+           } else if (Ts === as.R.AttackHit) {
```

#### 71. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L539)

```diff
-             if (SC !== hC.b) throw jC(oC, wC, SC);
+             if (Zs !== as.b) throw hs(Ts, Cs, Zs);
```

#### 72. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L544-L545` → after: `L544-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L544-L545) · [Before (L544-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L544-L545)

```diff
-             null === (bC = DC.attackHit) || void 0 === bC || bC.call(DC, CC, lC, aC, 0 !== (PC & hC.j.Crit), 0 !== (PC & hC.j.HitSelf))
-           } else if (oC === hC.V.PhysicsType) {
+             null === (Us = Qs.attackHit) || void 0 === Us || Us.call(Qs, ss, fs, ws, 0 !== (Ds & as.i.Crit), 0 !== (Ds & as.i.HitSelf))
+           } else if (Ts === as.R.PhysicsType) {
```

#### 73. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L547)

```diff
-             if (SC !== hC.dc) throw jC(oC, wC, SC);
+             if (Zs !== as.kc) throw hs(Ts, Cs, Zs);
```

#### 74. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L549` → after: `L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L549) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L549)

```diff
-           } else if (oC === hC.V.VehicleEffect) {
+           } else if (Ts === as.R.VehicleEffect) {
```

#### 75. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L554` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554) · [Before (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L554)

```diff
-           } else if (oC === hC.V.ZoomChanged) {
+           } else if (Ts === as.R.ZoomChanged) {
```

#### 76. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L556)

```diff
-             if (SC !== hC.$d) throw jC(oC, wC, SC);
+             if (Zs !== as.re) throw hs(Ts, Cs, Zs);
```

#### 77. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L558)

```diff
-           } else if (oC === hC.V.ZoomDisabled) {
+           } else if (Ts === as.R.ZoomDisabled) {
```

#### 78. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L562)

```diff
-           } else if (oC === hC.V.BhopDisabled) {
+           } else if (Ts === as.R.BhopDisabled) {
```

#### 79. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L566)

```diff
-           } else if (oC === hC.V.GameCamera) {
+           } else if (Ts === as.R.GameCamera) {
```

#### 80. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L569)

```diff
-           } else if (oC === QC.q.ChunkSlot || oC === QC.q.EntityInfoChanged);
+           } else if (Ts === Os.o.ChunkSlot || Ts === Os.o.EntityInfoChanged);
```

#### 81. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L577-L578` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L577-L578) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L577-L578)

```diff
-           } else if (oC >= QC.dd && oC <= QC.hd && oC !== hC.V.EnvLighting) {
-             if (!(0, QC.ee)(oC, AC, BC, SC, DC)) throw jC(oC, wC, SC);
+           } else if (Ts >= Os.jd && Ts <= Os.kd && Ts !== as.R.EnvLighting) {
+             if (!(0, Os.ce)(Ts, Ks, Ls, Zs, Qs)) throw hs(Ts, Cs, Zs);
```

#### 82. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L585)

```diff
-           wC = BC + (0, hC.pe)(SC)
+           Cs = Ls + (0, as.Ne)(Zs)
```

#### 83. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L592)

```diff
-         const DC = QC.v.audioViewPtr(this.apiView, 0),
+         const Qs = Os.s.audioViewPtr(this.apiView, 0),
```

#### 84. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L595)

```diff
-         (null === (CC = oC) || void 0 === CC ? void 0 : CC.buffer) === lC && oC.byteOffset === DC || (oC = (0, kC.f)(lC, DC, QC.x.BYTES, 8, "the audio view"), this.audioView = oC), oC && this.audio.applyListener(oC)
+         (null === (ss = Ts) || void 0 === ss ? void 0 : ss.buffer) === fs && Ts.byteOffset === Qs || (Ts = (0, Bs.g)(fs, Qs, Os.w.BYTES, 8, "the audio view"), this.audioView = Ts), Ts && this.audio.applyListener(Ts)
```

#### 85. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L598)

```diff
-         return this.indexById.get("number" === typeof CC ? CC : +CC)
+         return this.indexById.get("number" === typeof ss ? ss : +ss)
```

#### 86. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L601)

```diff
-         return CC !== QC.Uc && CC === QC.v.localId(this.apiView, 0)
+         return ss !== Os.Qc && ss === Os.s.localId(this.apiView, 0)
```

#### 87. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L605)

```diff
-         return this.readPosition("number" === typeof CC ? CC : +CC, DC) ? DC : null
+         return this.readPosition("number" === typeof ss ? ss : +ss, Qs) ? Qs : null
```

#### 88. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L610)

```diff
-           for (let CC = 0; CC < 3; CC++) DC[CC] = QC.v.localPos(lC, 0, CC);
+           for (let ss = 0; ss < 3; ss++) Qs[ss] = Os.s.localPos(fs, 0, ss);
```

#### 89. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L620)

```diff
-         for (let PC = 0; PC < 3; PC++) DC[PC] = this.render[aC + PC] + QC.v.origin(lC, 0, PC);
+         for (let Ds = 0; Ds < 3; Ds++) Qs[Ds] = this.render[ws + Ds] + Os.s.origin(fs, 0, Ds);
```

#### 90. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L635)

```diff
-         return void 0 === DC ? this.isLocal("number" === typeof CC ? CC : +CC) ? "Player" : null : nC(this.kinds[DC])
+         return void 0 === Qs ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : Gs(this.kinds[Qs])
```

#### 91. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L638)

```diff
-         if (DC >= 1048576) throw new kC.d(`entity ${CC} spawned at index ${DC}`);
+         if (Qs >= 1048576) throw new Bs.d(`entity ${ss} spawned at index ${Qs}`);
```

#### 92. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L643)

```diff
-         return this.indexById.get(CC) === DC && (this.indexById.delete(CC), lC = !0), DC < this.serverIds.length && this.serverIds[DC] === CC && (this.serverIds[DC] = QC.Uc, this.kinds[DC] = 0, this.idStr[DC] = null), lC
+         return this.indexById.get(ss) === Qs && (this.indexById.delete(ss), fs = !0), Qs < this.serverIds.length && this.serverIds[Qs] === ss && (this.serverIds[Qs] = Os.Qc, this.kinds[Qs] = 0, this.idStr[Qs] = null), fs
```

#### 93. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L650` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L650) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L650)

```diff
-         const oC = new Int32Array(lC).fill(QC.Uc);
+         const Ts = new Int32Array(fs).fill(Os.Qc);
```

#### 94. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L662)

```diff
-         this.buffer = CC, this.viewPtr < 0 && (this.viewPtr = this.core.lPC()), this.view = new DataView(CC, this.viewPtr, QC.v.BYTES), this.rereadDirectory()
+         this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.hDs()), this.view = new DataView(ss, this.viewPtr, Os.s.BYTES), this.rereadDirectory()
```

#### 95. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L667)

```diff
-       return CC >>> QC.d === QC.u.Item
+       return ss >>> Os.c === Os.p.Item
```

#### 96. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L672-L678` → after: `L672-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L672-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L672-L678) · [Before (L672-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L672-L678)

```diff
-       const oC = CC & QC.e;
-       switch (CC >>> QC.d) {
-         case QC.u.Lifeform:
-           return null !== (DC = bC.k[oC]) && void 0 !== DC ? DC : null;
-         case QC.u.Throwable:
-           return null !== (lC = cC.i[oC]) && void 0 !== lC ? lC : null;
-         case QC.u.Mesh:
+       const Ts = ss & Os.f;
+       switch (ss >>> Os.c) {
+         case Os.p.Lifeform:
+           return null !== (Qs = Us.j[Ts]) && void 0 !== Qs ? Qs : null;
+         case Os.p.Throwable:
+           return null !== (fs = Hs.p[Ts]) && void 0 !== fs ? fs : null;
+         case Os.p.Mesh:
```

#### 97. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L680)

```diff
-         case QC.u.Audio:
+         case Os.p.Audio:
```

#### 98. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L682)

```diff
-         case QC.u.Item:
+         case Os.p.Item:
```

#### 99. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L691` → after: `L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L691) · [Before (L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L691)

```diff
-       if (lC < hC.Id.HEAD_BYTES) return null;
+       if (fs < as.Qd.HEAD_BYTES) return null;
```

#### 100. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L695-L696` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L695-L696) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L695-L696)

```diff
-         AC = hC.Id.HEAD_BYTES + (0, hC.pe)(aC);
-       if (oC !== hC.Id.UPDATE && oC !== hC.Id.REMOVE || aC > lC || AC + PC > lC) return null;
+         Ks = as.Qd.HEAD_BYTES + (0, as.Ne)(ws);
+       if (Ts !== as.Qd.UPDATE && Ts !== as.Qd.REMOVE || ws > fs || Ks + Ds > fs) return null;
```

#### 101. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L703` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L703) · [Before (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L703)

```diff
-         name: KC(hC.Id.HEAD_BYTES, aC),
+         name: ls(as.Qd.HEAD_BYTES, ws),
```

#### 102. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L709-L725` → after: `L709-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L709-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L709-L725) · [Before (L709-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L709-L725)

```diff
-       return new kC.d(`event ${CC} at ${DC} of ${lC} bytes`)
-     }
-     var SC = lC(7668),
-       BC = lC(382),
-       sC = lC(1355),
-       ZC = lC(41264),
-       UC = lC(41132),
-       TC = lC(2226),
-       dC = lC(43355),
-       MC = lC(2178),
-       IC = lC(38804),
-       eC = lC(41325),
-       qC = lC(41302),
-       tC = lC(41286),
-       FC = lC(43141),
-       JC = lC(3541),
- ... (1 more removed lines; see GitHub link above)
+       return new Bs.d(`event ${ss} at ${Qs} of ${fs} bytes`)
+     }
+     var Zs = fs(7623),
+       Ls = fs(351),
+       ds = fs(1303),
+       ts = fs(41237),
+       rs = fs(41108),
+       us = fs(2160),
+       Is = fs(43249),
+       ps = fs(2110),
+       xs = fs(38725),
+       qs = fs(41273),
+       ms = fs(41260),
+       is = fs(41246),
+       Vs = fs(43005),
+       Es = fs(3487),
+ ... (1 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L728)

```diff
-       if (!(0, OC.h)(CC)) return null;
+       if (!(0, zs.e)(ss)) return null;
```

#### 104. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L730` → after: `L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L730) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L730)

```diff
-       return (0 | DC) === DC ? DC : null
+       return (0 | Qs) === Qs ? Qs : null
```

#### 105. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L734` → after: `L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L734) · [Before (L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L734)

```diff
-         this.api = CC, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, tC.q)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.hP = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
+         this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, is.i)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.MD = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
```

#### 106. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L737-L739` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737-L739) · [Before (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L737-L739)

```diff
-         this.defaultPoseRead = !1, this.hP = null;
-         const CC = this.api.queries.directorView() >= QC.qb.BYTES ? this.api.scratchData(QC.qb.BYTES, "the director's view") : null;
-         null !== CC && (this.defaultFov = (0, MC.H)(QC.qb.fov(CC, 0)), this.baseFov = (0, MC.H)(QC.qb.baseFov(CC, 0)), this.aspect = QC.qb.aspect(CC, 0), this.bodyHeading = QC.qb.bodyHeading(CC, 0))
+         this.defaultPoseRead = !1, this.MD = null;
+         const ss = this.api.queries.directorView() >= Os.yb.BYTES ? this.api.scratchData(Os.yb.BYTES, "the director's view") : null;
+         null !== ss && (this.defaultFov = (0, ps.s)(Os.yb.fov(ss, 0)), this.baseFov = (0, ps.s)(Os.yb.baseFov(ss, 0)), this.aspect = Os.yb.aspect(ss, 0), this.bodyHeading = Os.yb.bodyHeading(ss, 0))
```

#### 107. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L748` → after: `L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L748) · [Before (L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L748)

```diff
-         const CC = QC.v.localId(this.api.apiView, 0);
+         const ss = Os.s.localId(this.api.apiView, 0);
```

#### 108. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L760-L761` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L760-L761) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L760-L761)

```diff
-         const lC = QC.v.localId(this.api.apiView, 0);
-         return DC === lC && lC !== QC.Uc ? this.viewHeading : this.readEntity(CC) ? this.entityHeading : null
+         const fs = Os.s.localId(this.api.apiView, 0);
+         return Qs === fs && fs !== Os.Qc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
```

#### 109. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L771)

```diff
-         return oC < lC - 1e-6 ? oC : null
+         return Ts < fs - 1e-6 ? Ts : null
```

#### 110. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L778)

```diff
-         const DC = this.api.queries.directorDefaultPose() >= QC.kb.BYTES ? this.api.scratchData(QC.kb.BYTES, "the director's default pose") : null;
+         const Qs = this.api.queries.directorDefaultPose() >= Os.qb.BYTES ? this.api.scratchData(Os.qb.BYTES, "the director's default pose") : null;
```

#### 111. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L780-L781` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L780-L781) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L780-L781)

```diff
-         for (let lC = 0; lC < 3; lC++) CC.position[lC] = QC.kb.eye(DC, 0, lC);
-         return CC.heading = QC.kb.heading(DC, 0), CC.pitch = QC.kb.pitch(DC, 0), CC
+         for (let fs = 0; fs < 3; fs++) ss.position[fs] = Os.qb.eye(Qs, 0, fs);
+         return ss.heading = Os.qb.heading(Qs, 0), ss.pitch = Os.qb.pitch(Qs, 0), ss
```

#### 112. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L795-L797` → after: `L795-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L795-L797) · [Before (L795-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L795-L797)

```diff
-         if (DC === this.hP) return this.entityLive;
-         this.hP = DC;
-         const lC = this.api.queries.directorEntity(DC) >= QC.nb.BYTES ? this.api.scratchData(QC.nb.BYTES, "the director's entity") : null;
+         if (Qs === this.MD) return this.entityLive;
+         this.MD = Qs;
+         const fs = this.api.queries.directorEntity(Qs) >= Os.sb.BYTES ? this.api.scratchData(Os.sb.BYTES, "the director's entity") : null;
```

#### 113. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L799-L801` → after: `L799-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L799-L801) · [Before (L799-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L799-L801)

```diff
-         for (let PC = 0; PC < 3; PC++) this.entityFeet[PC] = QC.nb.feet(lC, 0, PC), this.entityAim[PC] = this.entityFeet[PC];
-         this.entityAim[1] += QC.nb.eyeHeight(lC, 0), this.entityHeading = QC.nb.heading(lC, 0);
-         const oC = QC.nb.pitch(lC, 0);
+         for (let Ds = 0; Ds < 3; Ds++) this.entityFeet[Ds] = Os.sb.feet(fs, 0, Ds), this.entityAim[Ds] = this.entityFeet[Ds];
+         this.entityAim[1] += Os.sb.eyeHeight(fs, 0), this.entityHeading = Os.sb.heading(fs, 0);
+         const Ts = Os.sb.pitch(fs, 0);
```

#### 114. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L803)

```diff
-         const aC = QC.nb.lookHeading(lC, 0);
+         const ws = Os.sb.lookHeading(fs, 0);
```

#### 115. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L820-L822` → after: `L820-L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L820-L822) · [Before (L820-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L820-L822)

```diff
-         this.options = CC, this.Zc = void 0, this.director = void 0, this.latest = WC, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           mJ: 0,
-           GJ: 0
+         this.options = ss, this.tH = void 0, this.director = void 0, this.latest = bs, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           Qq: 0,
+           wq: 0
```

#### 116. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L831)

```diff
-         }, this.lastAnswer = QC.jb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.hy = new Int32Array(3 * QC.Fd), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * QC.Fd), this.Zc = new HC(CC.api), this.director = new qC.b(this … [truncated]
+         }, this.lastAnswer = Os.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.SA = new Int32Array(3 * Os.Id), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Os.Id), this.tH = new gs(ss.api), this.director = new ms.c(this … [truncated]
```

#### 117. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L836)

```diff
-           DC = (0, FC.d)(CC)
+           Qs = (0, Vs.b)(ss)
```

#### 118. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L843` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L843) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L843)

```diff
-         const LC = this.answeredPose && 0 === (oC & QC.pb.Held);
+         const Fs = this.answeredPose && 0 === (Ts & Os.ub.Held);
```

#### 119. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L849)

```diff
-           vC = !this.threw && this.answeredPose && !LC ? this.sendLastPose() : QC.jb.None, this.threw = !0
+           vs = !this.threw && this.answeredPose && !Fs ? this.sendLastPose() : Os.ob.None, this.threw = !0
```

#### 120. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L851` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L851) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L851)

```diff
-         return this.answeredPose = vC !== QC.jb.None, this.holding = this.answeredPose && !LC, null === (AC = (KC = this.options).showFacing) || void 0 === AC || AC.call(KC, this.holding ? this.facing : null), vC
+         return this.answeredPose = vs !== Os.ob.None, this.holding = this.answeredPose && !Fs, null === (Ks = (ls = this.options).showFacing) || void 0 === Ks || Ks.call(ls, this.holding ? this.facing : null), vs
```

#### 121. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L859)

```diff
-           Zc: AC
+           tH: Ks
```

#### 122. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L862` → after: `L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L862) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L862)

```diff
-         if (0 !== (oC & QC.pb.Held) || AC.setViewHeading((0, IC.v)(AC.bodyHeading)), void 0 !== this.pending) {
+         if (0 !== (Ts & Os.ub.Held) || Ks.setViewHeading((0, xs.z)(Ks.bodyHeading)), void 0 !== this.pending) {
```

#### 123. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L866` → after: `L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L866) · [Before (L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L866)

```diff
-         this.readLook((0, JC.d)(DC), (0, JC.d)(lC), oC, (0, JC.d)(aC), (0, JC.d)(PC));
+         this.readLook((0, Es.f)(Qs), (0, Es.f)(fs), Ts, (0, Es.f)(ws), (0, Es.f)(Ds));
```

#### 124. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L868` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L868) · [Before (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L868)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !KC) return QC.jb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !ls) return Os.ob.None;
```

#### 125. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L870)

```diff
-         return (0, tC.m)(KC.position, LC.position), LC.heading = (0, IC.v)(KC.heading), LC.pitch = (0, IC.i)(KC.pitch), LC.fovRadians = (0, MC.o)(KC.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return (0, is.g)(ls.position, Fs.position), Fs.heading = (0, xs.z)(ls.heading), Fs.pitch = (0, xs.h)(ls.pitch), Fs.fovRadians = (0, ps.f)(ls.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 126. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L873` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L873) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L873)

```diff
-         if ("default" === this.director.getSettings().mode) return QC.jb.Pose;
+         if ("default" === this.director.getSettings().mode) return Os.ob.Pose;
```

#### 127. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L876)

```diff
-             return QC.jb.FaceCamera;
+             return Os.ob.FaceCamera;
```

#### 128. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L878` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L878) · [Before (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L878)

```diff
-             return QC.jb.FaceCursor;
+             return Os.ob.FaceCursor;
```

#### 129. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L880)

```diff
-             return QC.jb.FaceMovement
+             return Os.ob.FaceMovement
```

#### 130. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L890)

```diff
-         return 0 === this.options.api.queries.directorPose(CC[0], CC[1], CC[2], DC, lC, oC) ? QC.jb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], Qs, fs, Ts) ? Os.ob.None : this.lastAnswer
```

#### 131. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L904` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L904) · [Before (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L904)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new qC.b(this.Zc), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (CC … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new ms.c(this.tH), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss … [truncated]
```

#### 132. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L910)

```diff
-         const DC = (0, eC.h)(CC);
+         const Qs = (0, qs.c)(ss);
```

#### 133. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L915-L916` → after: `L915-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L915-L916) · [Before (L915-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L915-L916)

```diff
-           AC = 0 !== (lC & QC.pb.LookPointed);
-         if (null === this.mouseTurns && !AC) return PC.mJ = 0, PC.GJ = 0, void(PC.pointedAt = void 0);
+           Ks = 0 !== (fs & Os.ub.LookPointed);
+         if (null === this.mouseTurns && !Ks) return Ds.Qq = 0, Ds.wq = 0, void(Ds.pointedAt = void 0);
```

#### 134. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L920` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L920) · [Before (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L920)

```diff
-           Zc: LC
+           tH: Fs
```

#### 135. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L922) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L922)

```diff
-         LC.setViewHeading((0, eC.e)(LC.getViewHeading(), CC, DC, KC, "look" === this.mouseTurns, PC))
+         Fs.setViewHeading((0, qs.b)(Fs.getViewHeading(), ss, Qs, ls, "look" === this.mouseTurns, Ds))
```

#### 136. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L926)

```diff
-           lC = Math.min(CC.length, QC.Fd);
+           fs = Math.min(ss.length, Os.Id);
```

#### 137. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L928)

```diff
-           for (let lC = 0; lC < 3; lC++) DC[3 * oC + lC] = Math.floor(CC[oC][lC] / QC.C);
+           for (let fs = 0; fs < 3; fs++) Qs[3 * Ts + fs] = Math.floor(ss[Ts][fs] / Os.F);
```

#### 138. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L933)

```diff
-           hy: DC,
+           SA: Qs,
```

#### 139. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L942)

```diff
-         null !== CC && (0, QC.If)(CC, 0, this.hy, this.centresLen) && (this.centresUnsent = !1)
+         null !== ss && (0, Os.uf)(ss, 0, this.SA, this.centresLen) && (this.centresUnsent = !1)
```

#### 140. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-         return null !== (CC = null === (DC = (lC = this.options).screen) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : mC
+         return null !== (ss = null === (Qs = (fs = this.options).screen) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : Ws
```

#### 141. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L950` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L950) · [Before (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L950)

```diff
-         return (null !== (CC = this.options.isPageHidden) && void 0 !== CC ? CC : fC)()
+         return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : Xs)()
```

#### 142. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L954)

```diff
-         return null !== (CC = null === (DC = (lC = this.options).now) || void 0 === DC ? void 0 : DC.call(lC)) && void 0 !== CC ? CC : performance.now()
+         return null !== (ss = null === (Qs = (fs = this.options).now) || void 0 === Qs ? void 0 : Qs.call(fs)) && void 0 !== ss ? ss : performance.now()
```

#### 143. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L957-L961` → after: `L957-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L957-L961) · [Before (L957-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L957-L961)

```diff
-     var gC = lC(41217),
-       zC = lC(38294);
-     const YC = QC.C * QC.C * QC.C,
-       NC = Math.log2(QC.C),
-       pC = QC.C - 1,
+     var Ps = fs(41192),
+       os = fs(38249);
+     const Ss = Os.F * Os.F * Os.F,
+       sQ = Math.log2(Os.F),
+       QQ = Os.F - 1,
```

#### 144. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L963` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L963) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L963)

```diff
-       DD = QC.P.BYTES / 4,
+       TQ = Os.T.BYTES / 4,
```

#### 145. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L967)

```diff
-       return CC * QC.C * QC.C + DC * QC.C + lC
+       return ss * Os.F * Os.F + Qs * Os.F + fs
```

#### 146. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L987` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L987) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L987)

```diff
-         this.table = CC, this.slot = DC, this.generation = lC, this.epoch = oC, this.Yh = new aD(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = lD, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = ss, this.slot = Qs, this.generation = fs, this.epoch = Ts, this.Wa = new KQ(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = wQ, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 147. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L994)

```diff
-           DC = this.layers ??= new Uint16Array(QC.C);
+           Qs = this.layers ??= new Uint16Array(Os.F);
```

#### 148. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1051-L1052` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1051-L1052) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1051-L1052)

```diff
-       const lC = CC[DC * QC.C];
-       for (let oC = 0; oC < QC.C; oC++) {
+       const fs = ss[Qs * Os.F];
+       for (let Ts = 0; Ts < Os.F; Ts++) {
```

#### 149. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1054)

```diff
-         for (let DC = 0; DC < QC.C; DC++)
+         for (let Qs = 0; Qs < Os.F; Qs++)
```

#### 150. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1069-L1071` → after: `L1069-L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1069-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1069-L1071) · [Before (L1069-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1069-L1071)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, PC === QC.T.ResetAll) return this.chunks.clear(), void this.epoch++;
-         if (PC !== QC.T.Stored && PC !== QC.T.Unloaded) throw new kC.d(`ChunkSlot flags ${PC}`);
-         const AC = (0, zC.d)(CC, DC, lC);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Ds === Os.U.ResetAll) return this.chunks.clear(), void this.epoch++;
+         if (Ds !== Os.U.Stored && Ds !== Os.U.Unloaded) throw new Bs.d(`ChunkSlot flags ${Ds}`);
+         const Ks = (0, os.e)(ss, Qs, fs);
```

#### 151. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1073` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1073) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1073)

```diff
-         if (PC === QC.T.Unloaded) return void this.chunks.delete(AC);
+         if (Ds === Os.U.Unloaded) return void this.chunks.delete(Ks);
```

#### 152. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1083-L1084` → after: `L1083-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1083-L1084) · [Before (L1083-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1083-L1084)

```diff
-           DC = QC.v.chunkSlotsPtr(CC, 0),
-           lC = QC.v.chunkSlotsLen(CC, 0);
+           Qs = Os.s.chunkSlotsPtr(ss, 0),
+           fs = Os.s.chunkSlotsLen(ss, 0);
```

#### 153. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1089-L1090` → after: `L1089-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1089-L1090) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1089-L1090)

```diff
-           DC = QC.v.walkThroughPtr(CC, 0),
-           lC = QC.v.walkThroughLen(CC, 0);
+           Qs = Os.s.walkThroughPtr(ss, 0),
+           fs = Os.s.walkThroughLen(ss, 0);
```

#### 154. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1103` → after: `L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1103) · [Before (L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1103)

```diff
-         CC !== this.slotsBuffer && (this.slotsBuffer = CC, this.slots = null !== (DC = (0, kC.n)(Uint32Array, CC, this.slotsPtr, this.slotsLen * DD, "the chunk directory")) && void 0 !== DC ? DC : LD);
+         ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (Qs = (0, Bs.t)(Uint32Array, ss, this.slotsPtr, this.slotsLen * TQ, "the chunk directory")) && void 0 !== Qs ? Qs : UQ);
```

#### 155. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1109)

```diff
-           return null !== (lC = (0, kC.n)(Uint16Array, CC, DC, YC, "a chunk's voxels")) && void 0 !== lC ? lC : lD
+           return null !== (fs = (0, Bs.t)(Uint16Array, ss, Qs, Ss, "a chunk's voxels")) && void 0 !== fs ? fs : wQ
```

#### 156. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1117` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1117) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1117)

```diff
-         return null !== (oC = this.chunks.get((0, zC.d)(CC, DC, lC))) && void 0 !== oC ? oC : null
+         return null !== (Ts = this.chunks.get((0, os.e)(ss, Qs, fs))) && void 0 !== Ts ? Ts : null
```

#### 157. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1130` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1130) · [Before (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1130)

```diff
-         return null !== (oC = KC.written(LC)) && void 0 !== oC ? oC : KC.voxelData()[LC]
+         return null !== (Ts = ls.written(Fs)) && void 0 !== Ts ? Ts : ls.voxelData()[Fs]
```

#### 158. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1139)

```diff
-         return null !== (oC = null === (aC = this.chunks.get((0, zC.d)(CC, DC, lC))) || void 0 === aC ? void 0 : aC.pQ) && void 0 !== oC ? oC : null
+         return null !== (Ts = null === (ws = this.chunks.get((0, os.e)(ss, Qs, fs))) || void 0 === ws ? void 0 : ws.WO) && void 0 !== Ts ? Ts : null
```

#### 159. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1142` → after: `L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1142) · [Before (L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1142)

```diff
-         const LC = QC.C;
+         const Fs = Os.F;
```

#### 160. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1146` → after: `L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146) · [Before (L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1146)

```diff
-             hC = Math.min(aC - cC, LC);
+             as = Math.min(ws - Hs, Fs);
```

#### 161. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1151)

```diff
-               const rC = this.chunks.get((0, zC.d)(aC, bC, oC));
+               const As = this.chunks.get((0, os.e)(ws, Us, Ts));
```

#### 162. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1156` → after: `L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1156) · [Before (L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1156)

```diff
-                 RC = rC.Gk,
+                 ns = As.EB,
```

#### 163. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1158)

```diff
-               for (let lC = Math.max(DC - cC, 0); lC < hC; lC++) {
+               for (let fs = Math.max(Qs - Hs, 0); fs < as; fs++) {
```

#### 164. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1177` → after: `L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1177) · [Before (L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1177)

```diff
-         (0, gC.c)(((CC, DC, lC) => {
+         (0, Ps.d)(((ss, Qs, fs) => {
```

#### 165. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1179` → after: `L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1179) · [Before (L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1179)

```diff
-           return null !== (oC = this.chunks.get((0, zC.d)(CC, DC, lC))) && void 0 !== oC ? oC : null
+           return null !== (Ts = this.chunks.get((0, os.e)(ss, Qs, fs))) && void 0 !== Ts ? Ts : null
```

#### 166. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1198` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1198) · [Before (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1198)

```diff
-         CC !== this.walkBuffer && (this.walkBuffer = CC, this.walk = null !== (DC = (0, kC.n)(Uint32Array, CC, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== DC ? DC : LD);
+         ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (Qs = (0, Bs.t)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== Qs ? Qs : UQ);
```

#### 167. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1203` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1203) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1203)

```diff
-         const oC = (0, zC.d)(CC >> NC, DC >> NC, lC >> NC);
+         const Ts = (0, os.e)(ss >> sQ, Qs >> sQ, fs >> sQ);
```

#### 168. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1207-L1214` → after: `L1207-L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1207-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1207-L1214) · [Before (L1207-L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1207-L1214)

```diff
-     var cD = lC(40585),
-       hD = lC(39914),
-       kD = lC(40283),
-       QD = lC(38534),
-       rD = lC(38783),
-       yD = lC(35772),
-       iD = lC(41226),
-       XD = lC(226);
+     var BQ = fs(40526),
+       OQ = fs(39818),
+       AQ = fs(40230),
+       MQ = fs(38489),
+       yQ = fs(38704),
+       eQ = fs(35667),
+       nQ = fs(41196),
+       NQ = fs(192);
```

#### 169. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1730-L1736` → after: `L1730-L1736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1730-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1730-L1736) · [Before (L1730-L1736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1730-L1736)

```diff
-     var SD = lC(38488),
-       BD = lC(38504),
-       sD = lC(4101),
-       ZD = lC(38529),
-       UD = lC(41073),
-       TD = lC(38500),
-       dD = lC(284);
+     var LQ = fs(38442),
+       dQ = fs(38461),
+       tQ = fs(4071),
+       JQ = fs(38487),
+       rQ = fs(41038),
+       uQ = fs(38458),
+       IQ = fs(245);
```

#### 170. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1739` → after: `L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1739) · [Before (L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1739)

```diff
-         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dD.e;
+         let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : IQ.c;
```

#### 171. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1782` → after: `L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1782) · [Before (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1782)

```diff
-     var ID = lC(43247);
+     var xQ = fs(43135);
```

#### 172. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1804` → after: `L1804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1804) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1804)

```diff
-       return 1 === lC ? DC : DC + Math.floor(oC() * lC)
+       return 1 === fs ? Qs : Qs + Math.floor(Ts() * fs)
```

#### 173. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1837)

```diff
-       VD = XD.c.Xi * XD.c.playerEyeToHeightRatio,
+       YQ = NQ.i.Dy * NQ.i.playerEyeToHeightRatio,
```

#### 174. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1866` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1866) · [Before (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1866)

```diff
-         this.createHowl = CC, this.listener = DC, this.now = lC, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
+         this.createHowl = ss, this.listener = Qs, this.now = fs, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
```

#### 175. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1876-L1877` → after: `L1876-L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1876-L1877) · [Before (L1876-L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1876-L1877)

```diff
-             const vC = 0 !== (aC & QC.Td.Loop);
-             (0, sD.s)("audio") && xD[oC].startsWith("water") && (0, sD.m)("audio", `water: play ${xD[oC]} volume ${AC.toFixed(2)}${vC?" loop":""}${aC&QC.Td.TwoD?"":" spatial (not the local player's)"}`), aC & QC.Td.TwoD ? this.start(oC, !1, AC, PC, KC, vC, tD(oC)) : this.startSpa … [truncated]
+             const vs = 0 !== (ws & Os.Vd.Loop);
+             (0, tQ.o)("audio") && jQ[Ts].startsWith("water") && (0, tQ.j)("audio", `water: play ${jQ[Ts]} volume ${Ks.toFixed(2)}${vs?" loop":""}${ws&Os.Vd.TwoD?"":" spatial (not the local player's)"}`), ws & Os.Vd.TwoD ? this.start(Ts, !1, Ks, Ds, ls, vs, iQ(Ts)) : this.startSpa … [truncated]
```

#### 176. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1893` → after: `L1893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1893) · [Before (L1893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1893)

```diff
-             void 0 !== aC && this.fade(aC, DC, lC, 0 !== (oC & QC.Qd.StopAfter))
+             void 0 !== ws && this.fade(ws, Qs, fs, 0 !== (Ts & Os.Sd.StopAfter))
```

#### 177. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1935` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1935) · [Before (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1935)

```diff
-               of DC) this.howls.delete(CC), "loaded" === lC.state() ? (0, SD.g)(lC) : lC.unload()
+               of Qs) this.howls.delete(ss), "loaded" === fs.state() ? (0, LQ.f)(fs) : fs.unload()
```

#### 178. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1939` → after: `L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1939) · [Before (L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1939)

```diff
-         if (CC < QC.q.PlaySound || CC > QC.q.SoundReset) return !1;
+         if (ss < Os.o.PlaySound || ss > Os.o.SoundReset) return !1;
```

#### 179. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1941` → after: `L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1941) · [Before (L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1941)

```diff
-           return (0, QC.ee)(CC, DC, lC, oC, this.handlers)
+           return (0, Os.ce)(ss, Qs, fs, Ts, this.handlers)
```

#### 180. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1947` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1947) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1947)

```diff
-         const DC = 0 !== QC.x.underwater(CC, 0);
+         const Qs = 0 !== Os.w.underwater(ss, 0);
```

#### 181. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1949` → after: `L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1949) · [Before (L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1949)

```diff
-         const lC = 0 !== QC.x.waterNear(CC, 0);
+         const fs = 0 !== Os.w.waterNear(ss, 0);
```

#### 182. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1951` → after: `L1951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1951) · [Before (L1951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1951)

```diff
-           for (const CC of FD([UD.e])) {
+           for (const ss of VQ([rQ.b])) {
```

#### 183. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1959` → after: `L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1959) · [Before (L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1959)

```diff
-         for (let AC = 0; AC < 3; AC++) oC[2 - AC] = QC.x.listener(CC, 0, AC), oC[5 - AC] = QC.x.forward(CC, 0, AC), oC[8 - AC] = QC.x.up(CC, 0, AC);
+         for (let Ks = 0; Ks < 3; Ks++) Ts[2 - Ks] = Os.w.listener(ss, 0, Ks), Ts[5 - Ks] = Os.w.forward(ss, 0, Ks), Ts[8 - Ks] = Os.w.up(ss, 0, Ks);
```

#### 184. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1973)

```diff
-         if (null === KC) return ID.e;
+         if (null === ls) return xQ.d;
```

#### 185. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1975` → after: `L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1975) · [Before (L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1975)

```diff
-           vC = KC[1] > 1 ? KC : null;
+           vs = ls[1] > 1 ? ls : null;
```

#### 186. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1985-L1986` → after: `L1985-L1986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1985-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1985-L1986) · [Before (L1985-L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1985-L1986)

```diff
-           hC = lC[2];
-         if (!Number.isFinite(bC) || !Number.isFinite(cC) || !Number.isFinite(hC)) return ID.e;
+           as = fs[2];
+         if (!Number.isFinite(Us) || !Number.isFinite(Hs) || !Number.isFinite(as)) return xQ.d;
```

#### 187. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1991-L1995` → after: `L1991-L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L1991-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1991-L1995) · [Before (L1991-L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L1991-L1995)

```diff
-             lC = hC - oC[2];
-           if (kC = CC * CC + DC * DC + lC * lC, kC > aC * aC) return ID.e
-         } else kC = this.earDistSq(bC, cC, hC);
-         const QC = this.startSpatial(LC, DC, 0, 1, AC, bC, cC, hC, PC, kC, vC);
-         return QC ? this.gameSound(QC.howl, QC.id, !0) : ID.e
+             fs = as - Ts[2];
+           if (Bs = ss * ss + Qs * Qs + fs * fs, Bs > ws * ws) return xQ.d
+         } else Bs = this.earDistSq(Us, Hs, as);
+         const Os = this.startSpatial(Fs, Qs, 0, 1, Ks, Us, Hs, as, Ds, Bs, vs);
+         return Os ? this.gameSound(Os.howl, Os.id, !0) : xQ.d
```

#### 188. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2025` → after: `L2025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2025)

```diff
-             const KC = this.level > 0 ? lC / this.level : lC > 0 && null !== (PC = null === (AC = this.live.get(DC)) || void 0 === AC ? void 0 : AC.rel) && void 0 !== PC ? PC : 0;
+             const ls = this.level > 0 ? fs / this.level : fs > 0 && null !== (Ds = null === (Ks = this.live.get(Qs)) || void 0 === Ks ? void 0 : Ks.rel) && void 0 !== Ds ? Ds : 0;
```

#### 189. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2031` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031) · [Before (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2031)

```diff
-               return CC > 0 && CC < 1 / 0 ? CC : 1
+               return ss > 0 && ss < 1 / 0 ? ss : 1
```

#### 190. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2036` → after: `L2036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2036) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2036)

```diff
-             return (null !== (CC = null === (lC = this.live.get(DC)) || void 0 === lC ? void 0 : lC.rel) && void 0 !== CC ? CC : 0) * this.level
+             return (null !== (ss = null === (fs = this.live.get(Qs)) || void 0 === fs ? void 0 : fs.rel) && void 0 !== ss ? ss : 0) * this.level
```

#### 191. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2040` → after: `L2040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2040) · [Before (L2040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2040)

```diff
-             return null !== (CC = null === (lC = this.live.get(DC)) || void 0 === lC ? void 0 : lC.rel) && void 0 !== CC ? CC : 0
+             return null !== (ss = null === (fs = this.live.get(Qs)) || void 0 === fs ? void 0 : fs.rel) && void 0 !== ss ? ss : 0
```

#### 192. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2047` → after: `L2047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2047) · [Before (L2047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2047)

```diff
-                 refDistance: QD.i
+                 refDistance: MQ.e
```

#### 193. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2062) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2062)

```diff
-         let hC = null;
+         let as = null;
```

#### 194. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2065-L2067` → after: `L2065-L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2065-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2065-L2067) · [Before (L2065-L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2065-L2067)

```diff
-           const lC = nD[CC] === WD ? null : (0, TD.m)(xD[CC]),
-             oC = (0, TD.i)(mD(DC), Math.sqrt(vC), LC);
-           if (hC = new fD(lC, oC, this.now(), cC, this.voiceHost), !this.voices.admit(hC)) return null
+           const fs = CQ[ss] === bQ ? null : (0, uQ.f)(jQ[ss]),
+             Ts = (0, uQ.c)(WQ(Qs), Math.sqrt(vs), Fs);
+           if (as = new XQ(fs, Ts, this.now(), Hs, this.voiceHost), !this.voices.admit(as)) return null
```

#### 195. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2070) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2070)

```diff
-         return hC && (hC.id = kC.id, hC.direct = "loaded" === cC.state() && !cC._playLock), cC.pannerAttr({
+         return as && (as.id = Bs.id, as.direct = "loaded" === Hs.state() && !Hs._playLock), Hs.pannerAttr({
```

#### 196. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2075` → after: `L2075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2075) · [Before (L2075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2075)

```diff
-         }, kC.id), cC.pos(KC, AC, PC, kC.id), !aC && this.posed && (0, ZD.i)() && (0, ZD.f)(RD[nD[CC]], xD[CC], PC - this.pose[2], KC - this.pose[0]), kC
+         }, Bs.id), Hs.pos(ls, Ks, Ds, Bs.id), !ws && this.posed && (0, JQ.k)() && (0, JQ.g)(cQ[CQ[ss]], jQ[ss], Ds - this.pose[2], ls - this.pose[0]), Bs
```

#### 197. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2181-L2182` → after: `L2181-L2182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2181-L2182) · [Before (L2181-L2182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2181-L2182)

```diff
-     var YD = lC(43122),
-       ND = lC(41230);
+     var SQ = fs(42990),
+       sf = fs(41199);
```

#### 198. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2185) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2185)

```diff
-         this.key = CC, this.model = DC, this.host = oC, this.mc = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.oKC = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, … [truncated]
+         this.key = ss, this.model = Qs, this.host = Ts, this.gH = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.Nls = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = void 0, … [truncated]
```

#### 199. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2191` → after: `L2191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191) · [Before (L2191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2191)

```diff
-         !this.uQ && CC >= 0 && CC < this.mc && CC < QC.lc.Max && this.HQ(CC, CC + 1)
+         !this.nO && ss >= 0 && ss < this.gH && ss < Os.kc.Max && this.qO(ss, ss + 1)
```

#### 200. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2194-L2195` → after: `L2194-L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2194-L2195) · [Before (L2194-L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2194-L2195)

```diff
-         if (this.uQ) return;
-         (CC = Math.min(Math.max(Math.floor(CC), 0), this.mc, QC.lc.Max)) > this.count && this.HQ(this.count, CC), this.count = CC;
+         if (this.nO) return;
+         (ss = Math.min(Math.max(Math.floor(ss), 0), this.gH, Os.kc.Max)) > this.count && this.qO(this.count, ss), this.count = ss;
```

#### 201. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2200` → after: `L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200) · [Before (L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2200)

```diff
-         } = this, aC = this.oKC !== CC, PC = lC[0] !== DC[0] || lC[1] !== DC[1] || lC[2] !== DC[2];
+         } = this, ws = this.Nls !== ss, Ds = fs[0] !== Qs[0] || fs[1] !== Qs[1] || fs[2] !== Qs[2];
```

#### 202. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2211-L2213` → after: `L2211-L2213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2211-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2211-L2213) · [Before (L2211-L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2211-L2213)

```diff
-             DC = CC * cD.b,
-             lC = bC * QC.lc.Bytes,
-             aC = 0 !== LC[DC + cD.e] ? QC.lc.Hidden : 0;
+             Qs = ss * BQ.c,
+             fs = Us * Os.kc.Bytes,
+             ws = 0 !== Fs[Qs + BQ.d] ? Os.kc.Hidden : 0;
```

#### 203. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2216)

```diff
-         if ((0, QC.Oe)(AC, 0, this.key, CC, DC, KC, this.tailOf(KC))) {
+         if ((0, Os.De)(Ks, 0, this.key, ss, Qs, ls, this.tailOf(ls))) {
```

#### 204. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2218` → after: `L2218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2218) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2218)

```diff
-           oC.length = 0, this.oKC = CC, lC[0] = DC[0], lC[1] = DC[1], lC[2] = DC[2]
+           Ts.length = 0, this.Nls = ss, fs[0] = Qs[0], fs[1] = Qs[1], fs[2] = Qs[2]
```

#### 205. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2222` → after: `L2222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2222) · [Before (L2222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2222)

```diff
-         (CC = Math.ceil(CC)) <= this.mc || this.uQ || (this.records = (0, ND.c)(this.records, new Float32Array(CC * cD.b)), this.isDirty = (0, ND.c)(this.isDirty, new Uint8Array(CC)), this.tail = new Uint8Array(CC * QC.lc.Bytes), this.tailView = new DataView(this.tail.buffer), th … [truncated]
+         (ss = Math.ceil(ss)) <= this.gH || this.nO || (this.records = (0, sf.d)(this.records, new Float32Array(ss * BQ.c)), this.isDirty = (0, sf.d)(this.isDirty, new Uint8Array(ss)), this.tail = new Uint8Array(ss * Os.kc.Bytes), this.tailView = new DataView(this.tail.buffer), th … [truncated]
```

#### 206. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2225` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2225) · [Before (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2225)

```diff
-         this.uQ || (this.uQ = !0, this.host.uQ(this, this.made ? this.key : null))
+         this.nO || (this.nO = !0, this.host.nO(this, this.made ? this.key : null))
```

#### 207. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2234` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2234) · [Before (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2234)

```diff
-           this.made = (0, QC.Re)(CC, 0, this.key, DC, lC, oC)
+           this.made = (0, Os.Ke)(ss, 0, this.key, Qs, fs, Ts)
```

#### 208. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2239` → after: `L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2239) · [Before (L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2239)

```diff
-         const DC = CC * QC.lc.Bytes;
+         const Qs = ss * Os.kc.Bytes;
```

#### 209. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2250-L2251` → after: `L2250-L2251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2250-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2250-L2251) · [Before (L2250-L2251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2250-L2251)

```diff
-     var Cl = lC(693),
-       Dl = lC(44257);
+     var ff = fs(636),
+       Tf = fs(44096);
```

#### 210. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2269-L2270` → after: `L2269-L2270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2269-L2270) · [Before (L2269-L2270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2269-L2270)

```diff
-         return lC = CC, Cl.m.includes(lC) ? this.add({
-           lifeform: bC.k.indexOf(CC)
+         return fs = ss, ff.l.includes(fs) ? this.add({
+           lifeform: Us.j.indexOf(ss)
```

#### 211. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2296)

```diff
-         this.key = CC, this.source = DC, this.scale = lC, this.host = oC, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = ol, this.perch = null, this.owed = 1, this.uQ = !1, this.sync()
+         this.key = ss, this.source = Qs, this.scale = fs, this.host = Ts, this.feet = [0, 0, 0], this.yaw = 0, this.visible = !1, this.clip = null, this.clipBytes = Df, this.perch = null, this.owed = 1, this.nO = !1, this.sync()
```

#### 212. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2299` → after: `L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2299) · [Before (L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2299)

```diff
-         this.uQ || (this.feet[0] = CC[0], this.feet[1] = CC[1], this.feet[2] = CC[2], this.yaw = DC, this.owed |= 2, this.sync())
+         this.nO || (this.feet[0] = ss[0], this.feet[1] = ss[1], this.feet[2] = ss[2], this.yaw = Qs, this.owed |= 2, this.sync())
```

#### 213. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2302` → after: `L2302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2302)

```diff
-         this.uQ || CC === this.visible || (this.visible = CC, this.owed |= 4, this.sync())
+         this.nO || ss === this.visible || (this.visible = ss, this.owed |= 4, this.sync())
```

#### 214. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2305)

```diff
-         this.uQ || CC === this.clip || (this.clip = CC, this.clipBytes = null === CC ? ol : ll.encode(CC), this.owed |= 16, this.sync())
+         this.nO || ss === this.clip || (this.clip = ss, this.clipBytes = null === ss ? Df : wf.encode(ss), this.owed |= 16, this.sync())
```

#### 215. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2308` → after: `L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2308) · [Before (L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2308)

```diff
-         this.uQ || (this.perch = CC, this.owed |= 32, this.sync())
+         this.nO || (this.perch = ss, this.owed |= 32, this.sync())
```

#### 216. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2311` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2311)

```diff
-         this.uQ || (this.uQ = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
+         this.nO || (this.nO = !0, this.owed = 1 & this.owed ? 0 : 8, this.sync())
```

#### 217. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2315)

```diff
-         return this.write(CC) ? (this.host.settled(this, this.uQ), !0) : (this.host.owes(this), !1)
+         return this.write(ss) ? (this.host.settled(this, this.nO), !0) : (this.host.owes(this), !1)
```

#### 218. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2320` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320) · [Before (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2320)

```diff
-           if (!("lifeform" in this.source ? (0, QC._e)(CC, 0, this.key, this.source.lifeform, this.scale) : (0, QC.se)(CC, 0, this.key, this.source.attachment, this.scale))) return !1;
+           if (!("lifeform" in this.source ? (0, Os.Pe)(ss, 0, this.key, this.source.lifeform, this.scale) : (0, Os.me)(ss, 0, this.key, this.source.attachment, this.scale))) return !1;
```

#### 219. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2326` → after: `L2326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2326) · [Before (L2326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2326)

```diff
-         } = this, oC = (2 & DC ? QC.Mc.Pose : 0) | (4 & DC ? QC.Mc.Visible : 0) | (16 & DC ? QC.Mc.Clip : 0) | (32 & DC ? QC.Mc.Perch : 0);
+         } = this, Ts = (2 & Qs ? Os.Jc.Pose : 0) | (4 & Qs ? Os.Jc.Visible : 0) | (16 & Qs ? Os.Jc.Clip : 0) | (32 & Qs ? Os.Jc.Perch : 0);
```

#### 220. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2329)

```diff
-           if (!(0, QC.We)(CC, 0, this.key, oC, this.visible ? 1 : 0, lC ? 1 : 0, this.feet, this.yaw, lC ? this.host.serverId(lC.hP) : 0, null !== (aC = null === lC || void 0 === lC ? void 0 : lC.offset) && void 0 !== aC ? aC : al, null !== (PC = null === lC || void 0 === lC ? vo … [truncated]
+           if (!(0, Os.Oe)(ss, 0, this.key, Ts, this.visible ? 1 : 0, fs ? 1 : 0, this.feet, this.yaw, fs ? this.host.serverId(fs.MD) : 0, null !== (ws = null === fs || void 0 === fs ? void 0 : fs.offset) && void 0 !== ws ? ws : Kf, null !== (Ds = null === fs || void 0 === fs ? vo … [truncated]
```

#### 221. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2333` → after: `L2333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333) · [Before (L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2333)

```diff
-           if (!(0, QC.Ue)(CC, 0, this.key)) return !1;
+           if (!(0, Os.Le)(ss, 0, this.key)) return !1;
```

#### 222. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2339` → after: `L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339) · [Before (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2339)

```diff
-     var Kl = lC(43337);
+     var vf = fs(43232);
```

#### 223. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2342` → after: `L2342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2342) · [Before (L2342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2342)

```diff
-       return (0, Kl.b)(), (0, QC.Mf)(CC, DC, lC, oC)
+       return (0, vf.b)(), (0, Os.xf)(ss, Qs, fs, Ts)
```

#### 224. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2344-L2345` → after: `L2344-L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2344-L2345) · [Before (L2344-L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2344-L2345)

```diff
-     var vl = lC(43111),
-       bl = lC(43348);
+     var Hf = fs(42981),
+       af = fs(43242);
```

#### 225. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2361)

```diff
-       const DC = hD.e[CC],
+       const Qs = OQ.b[ss],
```

#### 226. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2372` → after: `L2372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2372) · [Before (L2372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2372)

```diff
-       if (null === CC || void 0 === CC) return QC.Uc;
+       if (null === ss || void 0 === ss) return Os.Qc;
```

#### 227. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2374` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2374) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2374)

```diff
-       return Number.isInteger(DC) && DC >= -2147483648 && DC <= 2147483647 && String(DC) === String(CC) ? DC : QC.Uc
+       return Number.isInteger(Qs) && Qs >= -2147483648 && Qs <= 2147483647 && String(Qs) === String(ss) ? Qs : Os.Qc
```

#### 228. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2378` → after: `L2378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2378) · [Before (L2378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2378)

```diff
-       return (0, QC.Pf)(CC, 0, DC, null !== lC && void 0 !== lC ? lC : Number.NaN)
+       return (0, Os.Gf)(ss, 0, Qs, null !== fs && void 0 !== fs ? fs : Number.NaN)
```

#### 229. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2386` → after: `L2386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2386) · [Before (L2386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2386)

```diff
-           uQ: (CC, DC) => {
+           nO: (ss, Qs) => {
```

#### 230. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2395` → after: `L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2395) · [Before (L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2395)

```diff
-         if (!this.isLocal(CC)) throw new Error(`Attempted to ${DC} for a player that is not the local player`)
+         if (!this.isLocal(ss)) throw new Error(`Attempted to ${Qs} for a player that is not the local player`)
```

#### 231. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2398-L2399` → after: `L2398-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2398-L2399) · [Before (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2398-L2399)

```diff
-         const DC = this.api.ZE(CC);
-         if (!DC) throw new Error(`Entity ${CC} has no replicated position`);
+         const Qs = this.api.oN(ss);
+         if (!Qs) throw new Error(`Entity ${ss} has no replicated position`);
```

#### 232. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2417` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2417) · [Before (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2417)

```diff
-         this.assertLocal(CC, "open shop"), AC.h.zb("showShopFromServer", {
+         this.assertLocal(ss, "open shop"), Ks.k.oU("showShopFromServer", {
```

#### 233. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2419` → after: `L2419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2419) · [Before (L2419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2419)

```diff
-           pP: lC
+           TK: fs
```

#### 234. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2428` → after: `L2428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2428) · [Before (L2428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2428)

```diff
-         AC.h.zb("chat", {
+         Ks.k.oU("chat", {
```

#### 235. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2437` → after: `L2437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2437) · [Before (L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2437)

```diff
-         return DC === QC.Uc ? void 0 : (0, YD.i)(this.api, DC)
+         return Qs === Os.Qc ? void 0 : (0, SQ.j)(this.api, Qs)
```

#### 236. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2441` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2441) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2441)

```diff
-         return lC !== QC.Uc && (0, YD.f)(this.api, lC, DC)
+         return fs !== Os.Qc && (0, SQ.h)(this.api, fs, Qs)
```

#### 237. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2450` → after: `L2450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2450) · [Before (L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2450)

```diff
-         if (!this.chunks.dataCleared(CC, DC, lC)) return (0, YD.b)(this.api, CC, DC, lC)
+         if (!this.chunks.dataCleared(ss, Qs, fs)) return (0, SQ.e)(this.api, ss, Qs, fs)
```

#### 238. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2457-L2458` → after: `L2457-L2458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2457-L2458) · [Before (L2457-L2458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2457-L2458)

```diff
-         if (!Object.hasOwn(QC.cd, lC)) throw new Error(`Unknown other-entity setting ${lC}`);
-         const aC = QC.cd[lC],
+         if (!Object.hasOwn(Os.fd, fs)) throw new Error(`Unknown other-entity setting ${fs}`);
+         const ws = Os.fd[fs],
```

#### 239. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2460-L2462` → after: `L2460-L2462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2460-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2460-L2462) · [Before (L2460-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2460-L2462)

```diff
-         if (PC === QC.Uc || !this.deps.beforeWrite()) return;
-         const AC = (0, FC.e)(oC);
-         if (AC.length > 16384) throw new Error(`The other-entity setting ${lC}'s value is over 16384 bytes`);
+         if (Ds === Os.Qc || !this.deps.beforeWrite()) return;
+         const Ks = (0, Vs.c)(Ts);
+         if (Ks.length > 16384) throw new Error(`The other-entity setting ${fs}'s value is over 16384 bytes`);
```

#### 240. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2475` → after: `L2475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2475) · [Before (L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2475)

```diff
-         if (1 === QC.nb.headingIsDrawn(DC, 0)) return QC.nb.heading(DC, 0);
+         if (1 === Os.sb.headingIsDrawn(Qs, 0)) return Os.sb.heading(Qs, 0);
```

#### 241. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2477` → after: `L2477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2477) · [Before (L2477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2477)

```diff
-         return this.isLocal(CC) && 0 === (QC.v.playerFlags(lC, 0) & QC.wd.FreeCam) ? QC.v.heading(lC, 0) : null
+         return this.isLocal(ss) && 0 === (Os.s.playerFlags(fs, 0) & Os.yd.FreeCam) ? Os.s.heading(fs, 0) : null
```

#### 242. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2481-L2482` → after: `L2481-L2482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481-L2482) · [Before (L2481-L2482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2481-L2482)

```diff
-           lC = DC ? QC.nb.eyeHeight(DC, 0) : 0;
-         return lC > 0 ? lC : null
+           fs = Qs ? Os.sb.eyeHeight(Qs, 0) : 0;
+         return fs > 0 ? fs : null
```

#### 243. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2486` → after: `L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2486) · [Before (L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2486)

```diff
-         return DC === QC.Uc || this.api.queries.directorEntity(DC) < QC.nb.BYTES ? null : this.api.scratchData(QC.nb.BYTES, "the drawn DirectorEntity")
+         return Qs === Os.Qc || this.api.queries.directorEntity(Qs) < Os.sb.BYTES ? null : this.api.scratchData(Os.sb.BYTES, "the drawn DirectorEntity")
```

#### 244. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2490` → after: `L2490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2490) · [Before (L2490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2490)

```diff
-         return DC !== QC.Uc && 1 === this.api.queries.entityDrawn(DC)
+         return Qs !== Os.Qc && 1 === this.api.queries.entityDrawn(Qs)
```

#### 245. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2493` → after: `L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2493) · [Before (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2493)

```diff
-         return bl.c.ids()
+         return af.f.ids()
```

#### 246. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2497` → after: `L2497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2497) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2497)

```diff
-         return null !== (DC = (0, bl.g)(CC)) && void 0 !== DC ? DC : null
+         return null !== (Qs = (0, af.i)(ss)) && void 0 !== Qs ? Qs : null
```

#### 247. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2500-L2503` → after: `L2500-L2503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2500-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2500-L2503) · [Before (L2500-L2503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2500-L2503)

```diff
-         const CC = QC.v.playerFlags(this.api.apiView, 0);
-         return 0 === (CC & QC.wd.Replay) && this.api.readDrawnPosition(this.api.localId, kl) ? {
-           onGround: 0 !== (CC & QC.wd.OnGround),
-           jumpHeld: 0 !== (CC & QC.wd.JumpHeld)
+         const ss = Os.s.playerFlags(this.api.apiView, 0);
+         return 0 === (ss & Os.yd.Replay) && this.api.readDrawnPosition(this.api.localId, Af) ? {
+           onGround: 0 !== (ss & Os.yd.OnGround),
+           jumpHeld: 0 !== (ss & Os.yd.JumpHeld)
```

#### 248. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2507` → after: `L2507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2507) · [Before (L2507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2507)

```diff
-         return (0, kD.x)(this.deps.localPhysicsType())
+         return (0, AQ.u)(this.deps.localPhysicsType())
```

#### 249. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2509-L2510` → after: `L2509-L2510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2509-L2510) · [Before (L2509-L2510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2509-L2510)

```diff
-       joC(CC) {
-         return this.isLocal(CC) ? this.items.eK() : null
+       WTs(ss) {
+         return this.isLocal(ss) ? this.items.Vl() : null
```

#### 250. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2520` → after: `L2520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2520) · [Before (L2520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2520)

```diff
-         return !1 === this.api.isAlive(this.api.localId) ? null : this.items.eK()
+         return !1 === this.api.isAlive(this.api.localId) ? null : this.items.Vl()
```

#### 251. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2524` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2524) · [Before (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2524)

```diff
-         const lC = (0, rD.e)(oC.e.get("crosshairGameView"), oC.e.get("crosshairShownOverride"));
+         const fs = (0, yQ.d)(Ts.d.get("crosshairGameView"), Ts.d.get("crosshairShownOverride"));
```

#### 252. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2529-L2531` → after: `L2529-L2531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2529-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2529-L2531) · [Before (L2529-L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2529-L2531)

```diff
-           KC = 0 === (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.ZoomFirstPerson),
-           LC = null !== (DC = this.tables.getClientOption("gunshotOrigin")) && void 0 !== DC ? DC : null;
-         return (0, rD.j)({
+           ls = 0 === (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.ZoomFirstPerson),
+           Fs = null !== (Qs = this.tables.getClientOption("gunshotOrigin")) && void 0 !== Qs ? Qs : null;
+         return (0, yQ.i)({
```

#### 253. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2537` → after: `L2537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2537) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2537)

```diff
-         oC.e.set({
+         Ts.d.set({
```

#### 254. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2554` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2554) · [Before (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2554)

```diff
-         if (this.isLocal(CC)) return 0 !== (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.Crouching);
+         if (this.isLocal(ss)) return 0 !== (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.Crouching);
```

#### 255. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2556` → after: `L2556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2556) · [Before (L2556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2556)

```diff
-         return DC !== QC.Uc && 1 === this.api.queries.entityCrouching(DC)
+         return Qs !== Os.Qc && 1 === this.api.queries.entityCrouching(Qs)
```

#### 256. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2562` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2562) · [Before (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2562)

```diff
-         return 0 !== (QC.v.playerFlags(this.api.apiView, 0) & QC.wd.AttemptingBreak)
+         return 0 !== (Os.s.playerFlags(this.api.apiView, 0) & Os.yd.AttemptingBreak)
```

#### 257. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2565` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2565) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2565)

```diff
-         return this.live.KlC()
+         return this.live.Cfs()
```

#### 258. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2569` → after: `L2569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569) · [Before (L2569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2569)

```diff
-         for (let DC = 0; DC < 3; DC++) rl.origin[DC] = QC.v.wlC(CC, 0, DC), rl.direction[DC] = QC.v.actionDir(CC, 0, DC);
+         for (let Qs = 0; Qs < 3; Qs++) yf.origin[Qs] = Os.s.Vfs(ss, 0, Qs), yf.direction[Qs] = Os.s.actionDir(ss, 0, Qs);
```

#### 259. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2585-L2586` → after: `L2585-L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2585-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2585-L2586) · [Before (L2585-L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2585-L2586)

```diff
-       GlC(CC, DC, lC, oC, aC) {
-         return 1 === this.api.queries.terrainBlocked(oC, CC, DC, lC, nl(null !== aC && void 0 !== aC ? aC : null))
+       BTs(ss, Qs, fs, Ts, ws) {
+         return 1 === this.api.queries.terrainBlocked(Ts, ss, Qs, fs, kf(null !== ws && void 0 !== ws ? ws : null))
```

#### 260. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2601` → after: `L2601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2601) · [Before (L2601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2601)

```diff
-         return this.chunks.xK(CC, DC, lC)
+         return this.chunks.hl(ss, Qs, fs)
```

#### 261. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2607` → after: `L2607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2607) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2607)

```diff
-         return 1 === oC ? AC : AC.rate(oC)
+         return 1 === Ts ? Ks : Ks.rate(Ts)
```

#### 262. `bundles/bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2616-L2619` → after: `L2616-L2619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825bR2616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e060cafe0675bf4c690d1a34eade437e64f26dde...build/bloxd.io/qj933q.ae719458#diff-68e515a898a762ad2bf13296f24d3d7567e259db89e163f377dc545c3499825b) · [After (L2616-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/qj933q.ae719458/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2616-L2619) · [Before (L2616-L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e060cafe0675bf4c690d1a34eade437e64f26dde/bundles/bloxd.io/chunks/js/wasmClientGame.js#L2616-L2619)

```diff
-         if (!AC) return ID.e;
-         const KC = null === lC || void 0 === lC ? void 0 : lC.FC,
-           LC = null !== (aC = null === lC || void 0 === lC ? void 0 : lC.maxHearDist) && void 0 !== aC ? aC : QD.f,
-           vC = null !== (PC = null === lC || void 0 === lC ? void 0 : lC.refDistance) && void 0 !== PC ? PC : QD.i;
+         if (!Ks) return xQ.d;
+         const ls = null === fs || void 0 === fs ? void 0 : fs.bs,
+           Fs = null !== (ws = null === fs || void 0 === fs ? void 0 : fs.maxHearDist) && void 0 !== ws ? ws : MQ.d,
+           vs = null !== (Ds = null === fs || void 0 === fs ? void 0 : fs.refDistance) && void 0 !== Ds ? Ds : MQ.e;
```
