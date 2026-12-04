# Changed — Bundle Modifications Report (Part 160 / 175)

- **Updated at**: `2026-12-05T00:12 JST`
- **Part**: `160 / 175` (**392** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 159](part-159.md) · [Part 161 →](part-161.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (166 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d)

#### 81. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1580` → after: `L1580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1580) · [Before (L1580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1580)

```diff
-         return this.telemetryAsked === II || null !== RI && RI.sequence === II && pR(RI.GO, this.nowMs()) ? null : II
+         return this.telemetryAsked === ss || null !== ds && ds.sequence === ss && Sj(ds.er, this.nowMs()) ? null : ss
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1639` → after: `L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1639) · [Before (L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1639)

```diff
-               II.GO.set(RI + WI, {
+               ss.er.set(ds + fs, {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1644` → after: `L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1644) · [Before (L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1644)

```diff
-             return null !== QI && QI >= this.nextTelemetrySequence() && (null !== (TI = null === (eI = this.telemetry) || void 0 === eI ? void 0 : eI.sequence) && void 0 !== TI ? TI : -1) <= QI && void 0 !== sI.telemetryTarget && (this.telemetry = {
+             return null !== Bs && Bs >= this.nextTelemetrySequence() && (null !== (Gs = null === (Ys = this.telemetry) || void 0 === Ys ? void 0 : Ys.sequence) && void 0 !== Gs ? Gs : -1) <= Bs && void 0 !== xs.telemetryTarget && (this.telemetry = {
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1646` → after: `L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1646) · [Before (L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1646)

```diff
-               GO: {
+               er: {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1670` → after: `L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1670) · [Before (L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1670)

```diff
-       return `${II}:${RI}`
+       return `${ss}:${ds}`
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1701` → after: `L1701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1701) · [Before (L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1701)

```diff
-           return null !== (II = this.nextSequence.get("telemetry")) && void 0 !== II ? II : 0
+           return null !== (ss = this.nextSequence.get("telemetry")) && void 0 !== ss ? ss : 0
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1745` → after: `L1745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1745) · [Before (L1745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1745)

```diff
-         const QI = null !== (RI = null !== (sI = null === (WI = II.part) || void 0 === WI ? void 0 : WI.sequence) && void 0 !== sI ? sI : II.sequence) && void 0 !== RI ? RI : null;
+         const Bs = null !== (ds = null !== (xs = null === (fs = ss.part) || void 0 === fs ? void 0 : fs.sequence) && void 0 !== xs ? xs : ss.sequence) && void 0 !== ds ? ds : null;
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1751` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1751) · [Before (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1751)

```diff
-             sequence: null !== QI && void 0 !== QI ? QI : this.takeSequence(II.kind)
+             sequence: null !== Bs && void 0 !== Bs ? Bs : this.takeSequence(ss.kind)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1762` → after: `L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1762) · [Before (L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1762)

```diff
-         const sI = null !== (RI = this.nextSequence.get(II)) && void 0 !== RI ? RI : 0;
+         const xs = null !== (ds = this.nextSequence.get(ss)) && void 0 !== ds ? ds : 0;
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1800` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1800) · [Before (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1800)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= II.bytes.byteLength, "uploaded" !== RI.type ? (this.callbacks.onDropped(II, RI.reason, II.sequence), this.segmentBroken(II), "refused" !== RI.type || this.stopped || "telemetry" !== II.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ss.bytes.byteLength, "uploaded" !== ds.type ? (this.callbacks.onDropped(ss, ds.reason, ss.sequence), this.segmentBroken(ss), "refused" !== ds.type || this.stopped || "telemetry" !== ss.kind || (console. … [truncated]
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1817` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1817) · [Before (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1817)

```diff
-                 throw new Error(`rejected for now: ${sI.reason}`)
+                 throw new Error(`rejected for now: ${xs.reason}`)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1824)

```diff
-               if (WI instanceof hI.c && null !== WI.status && WI.status < 500 && !LR.has(WI.status) && (null === WI.storageCode || !CR.has(WI.storageCode))) return console.warn(`Session replay ${II.kind} segment ${II.sequence} refused by storage:`, WI), {
+               if (fs instanceof jj.c && null !== fs.status && fs.status < 500 && !yj.has(fs.status) && (null === fs.storageCode || !Zj.has(fs.storageCode))) return console.warn(`Session replay ${ss.kind} segment ${ss.sequence} refused by storage:`, fs), {
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1835-L1836` → after: `L1835-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1835-L1836) · [Before (L1835-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1835-L1836)

```diff
-               TI = void 0 === II.part ? "" : ` part ${II.part.index}`;
-             if (console.warn(`Session replay ${II.kind} segment ${II.sequence}${TI} upload failed:`, WI), WI instanceof hI.c && (403 === WI.status && (RI = null, void 0 !== II.part && this.targets.expire(II.kind, II.sequence, II.part.index)), ++sI >= this.options.maxAttempts)) re … [truncated]
+               Gs = void 0 === ss.part ? "" : ` part ${ss.part.index}`;
+             if (console.warn(`Session replay ${ss.kind} segment ${ss.sequence}${Gs} upload failed:`, fs), fs instanceof jj.c && (403 === fs.status && (ds = null, void 0 !== ss.part && this.targets.expire(ss.kind, ss.sequence, ss.part.index)), ++xs >= this.options.maxAttempts)) re … [truncated]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1854` → after: `L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1854) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1854)

```diff
-           return "rejected" in sI ? sI : {
+           return "rejected" in xs ? xs : {
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1877` → after: `L1877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1877) · [Before (L1877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1877)

```diff
-         return "rejected" in QI ? QI : {
+         return "rejected" in Bs ? Bs : {
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1991` → after: `L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1991) · [Before (L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1991)

```diff
-           }, null !== (WI = II.completeUntilIndex) && void 0 !== WI ? WI : 0)
+           }, null !== (fs = ss.completeUntilIndex) && void 0 !== fs ? fs : 0)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2019-L2020` → after: `L2019-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2019-L2020) · [Before (L2019-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2019-L2020)

```diff
-     var mR = sI(4768),
-       VR = sI(6211);
+     var zj = xs(4738),
+       aj = xs(6134);
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2050` → after: `L2050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2050) · [Before (L2050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2050)

```diff
-           console.warn("Session replay couldn't start its video; recording DOM and events without it.", RI), this.videoUnavailable(`video couldn't start: ${RI instanceof Error?RI.message:String(RI)}`)
+           console.warn("Session replay couldn't start its video; recording DOM and events without it.", ds), this.videoUnavailable(`video couldn't start: ${ds instanceof Error?ds.message:String(ds)}`)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2056)

```diff
-           eI = (0, KI.p)(RI),
+           Ys = (0, Ws.r)(ds),
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2067-L2068` → after: `L2067-L2068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2067-L2068) · [Before (L2067-L2068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2067-L2068)

```diff
-           console.error("Session replay video worker error.", II.message), this.worker === TI && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${II.message||"it didn't load"}`))
-         }, this.worker = TI, this.uploads = OI, this.joiner = MI, this.deps.debug.joiner = null !== (sI = null === MI || void 0 === MI ? void 0 : MI.stats) && void 0 !== sI ? sI : null, this.videoStarted = !0, this.deps.stills.start();
+           console.error("Session replay video worker error.", ss.message), this.worker === Gs && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ss.message||"it didn't load"}`))
+         }, this.worker = Gs, this.uploads = Es, this.joiner = rs, this.deps.debug.joiner = null !== (xs = null === rs || void 0 === rs ? void 0 : rs.stats) && void 0 !== xs ? xs : null, this.videoStarted = !0, this.deps.stills.start();
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2070` → after: `L2070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2070) · [Before (L2070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2070)

```diff
-           AI = (0, BI.b)();
+           Ns = (0, os.c)();
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2084` → after: `L2084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2084) · [Before (L2084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2084)

```diff
-           journalRecordingId: null !== (WI = null === (QI = this.deps.journal) || void 0 === QI ? void 0 : QI.recordingId) && void 0 !== WI ? WI : null
+           journalRecordingId: null !== (fs = null === (Bs = this.deps.journal) || void 0 === Bs ? void 0 : Bs.recordingId) && void 0 !== fs ? fs : null
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2104` → after: `L2104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2104) · [Before (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2104)

```diff
-           pausedChanged: VR.j
+           pausedChanged: aj.m
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2138` → after: `L2138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2138) · [Before (L2138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2138)

```diff
-               atMs: (0, dI.d)(),
+               atMs: (0, Hs.b)(),
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2142` → after: `L2142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2142) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2142)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${II.level} (${II.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ss.level} (${ss.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2156` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2156) · [Before (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2156)

```diff
-         this.videoStatus = II, (0, mR.n)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, VR.m)(II, RI)
+         this.videoStatus = ss, (0, zj.p)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, aj.p)(ss, ds)
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2161` → after: `L2161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2161) · [Before (L2161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2161)

```diff
-         console.warn(`Session replay stats: ${RI} fps encoded, ${II.encodeWidth}x${II.encodeHeight} ${II.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${ds} fps encoded, ${ss.encodeWidth}x${ss.encodeHeight} ${ss.hardwareAcceleration}`)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2187` → after: `L2187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2187) · [Before (L2187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2187)

```diff
-     var fR = sI(43143);
+     var Ij = xs(43245);
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2190` → after: `L2190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2190) · [Before (L2190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2190)

```diff
-         maxBytes: KI.i
+         maxBytes: Ws.n
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2195` → after: `L2195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2195) · [Before (L2195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2195)

```diff
-         let WI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZI.d;
+         let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ts.f;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2209` → after: `L2209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2209) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2209)

```diff
-         const TI = sI.byteLength <= YR.maxBytes ? sI : WI;
+         const Gs = xs.byteLength <= Qj.maxBytes ? xs : fs;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2219` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2219) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2219)

```diff
-         if (this.stopped || null === sI || sI.atMs <= (null !== (II = null === (RI = this.queued) || void 0 === RI ? void 0 : RI.atMs) && void 0 !== II ? II : -1 / 0)) return;
+         if (this.stopped || null === xs || xs.atMs <= (null !== (ss = null === (ds = this.queued) || void 0 === ds ? void 0 : ds.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2249` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2249) · [Before (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2249)

```diff
-         if (this.stopped || null === QI || QI.atMs <= (null !== (II = null === (RI = this.manifest.contents.still) || void 0 === RI ? void 0 : RI.atMs) && void 0 !== II ? II : -1 / 0)) return;
+         if (this.stopped || null === Bs || Bs.atMs <= (null !== (ss = null === (ds = this.manifest.contents.still) || void 0 === ds ? void 0 : ds.atMs) && void 0 !== ss ? ss : -1 / 0)) return;
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2252` → after: `L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2252) · [Before (L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2252)

```diff
-         const eI = null !== (WI = null === TI || void 0 === TI ? void 0 : TI.sequence) && void 0 !== WI ? WI : this.nextSequence,
+         const Ys = null !== (fs = null === Gs || void 0 === Gs ? void 0 : Gs.sequence) && void 0 !== fs ? fs : this.nextSequence,
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2264` → after: `L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2264) · [Before (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2264)

```diff
-         }, RI, UR, this.keepalive)) && void 0 !== sI ? sI : null;
+         }, ds, kj, this.keepalive)) && void 0 !== xs ? xs : null;
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2283-L2288` → after: `L2283-L2288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2283-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2283-L2288) · [Before (L2283-L2288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2283-L2288)

```diff
-     var uR = sI(6220),
-       NR = sI(43146),
-       aR = sI(43153),
-       oR = sI(43155),
-       PR = sI(8269),
-       yR = sI(8278);
+     var nj = xs(6142),
+       Mj = xs(43251),
+       tj = xs(43259),
+       hj = xs(43261),
+       Dj = xs(8280),
+       sd = xs(8283);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2295` → after: `L2295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2295) · [Before (L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2295)

```diff
-         this.writer = new PR.c((0, dI.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new Dj.c((0, Hs.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2297-L2300` → after: `L2297-L2300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2297-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2297-L2300) · [Before (L2297-L2300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2297-L2300)

```diff
-       attach(II, RI) {
-         null !== II && (this.setActionBits(II.getActionBits(), (0, dI.d)()), this.setPointerLocked(II.isPointerLocked(), (0, dI.d)()), this.unsubscribers.push(II.onKey(((II, RI, sI, WI, QI, TI) => {
-           const eI = (0, yR.g)(II);
-           QI ? this.writer.writeKey(hR(TI), eI, RI, sI, WI) : 0 !== eI && null === (0, yR.j)(II) && this.writer.writeKey(hR(TI), 0, RI, sI, WI)
+       attach(ss, ds, xs) {
+         null !== ss && (this.setActionBits(ss.getActionBits(), (0, Hs.b)()), this.setPointerLocked(ss.isPointerLocked(), (0, Hs.b)()), this.unsubscribers.push(ss.onKey(((ss, ds, fs, Bs, Gs, Ys) => {
+           const Xs = (0, sd.h)(ss);
+           Gs || !xs ? this.writer.writeKey(jd(Ys), Xs, ds, fs, Bs) : 0 !== Xs && null === (0, sd.k)(ss) && this.writer.writeKey(jd(Ys), 0, ds, fs, Bs)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2305-L2307` → after: `L2305-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2305-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2305-L2307) · [Before (L2305-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2305-L2307)

```diff
-         })))), this.unsubscribers.push((0, XR.S)((() => {
-           const II = (0, XR.i)();
-           this.writer.writeFrame((0, dI.d)() - II, II), this.framesSinceFpsSample++, RI()
+         })))), this.unsubscribers.push((0, Fj.R)((() => {
+           const ss = (0, Fj.j)();
+           this.writer.writeFrame((0, Hs.b)() - ss, ss), this.framesSinceFpsSample++, ds()
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2311` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2311) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2311)

```diff
-         this.writer.writeState((0, dI.d)(), {
+         this.writer.writeState((0, Hs.b)(), {
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2324` → after: `L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2324) · [Before (L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2324)

```diff
-         this.writer.writeEvent((0, dI.d)(), II)
+         this.writer.writeEvent((0, Hs.b)(), ss)
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2340) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2340)

```diff
-           RI = (0, dI.d)(),
+           ds = (0, Hs.b)(),
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2359-L2360` → after: `L2359-L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2359-L2360) · [Before (L2359-L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2359-L2360)

```diff
-     var Rs = sI(6229),
-       ss = sI(43161);
+     var xd = xs(6153),
+       fd = xs(43263);
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2365` → after: `L2365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2365) · [Before (L2365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2365)

```diff
-         const WI = RI.dryRun ? null : null !== (sI = II.partJoiner) && void 0 !== sI ? sI : null,
+         const fs = ds.dryRun ? null : null !== (xs = ss.partJoiner) && void 0 !== xs ? xs : null,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2367` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2367) · [Before (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2367)

```diff
-           eI = RI.dryRun ? new fR.b : new fR.e((0, nI.d)().segmentUploadUrl, {
+           Ys = ds.dryRun ? new Ij.e : new Ij.g((0, Us.d)().segmentUploadUrl, {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2376-L2379` → after: `L2376-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2376-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2376-L2379) · [Before (L2376-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2376-L2379)

```diff
-               maxFps: null !== (RI = uI("replayMaxFps")) && void 0 !== RI ? RI : eI.maxFps,
-               maxMacroblocks: null !== (sI = uI("replayMaxMacroblocks")) && void 0 !== sI ? sI : eI.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (WI = uI("replayCaptureBudgetMs")) && void 0 !== WI ? WI : eI.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (QI = uI("replayCaptureCostFloorMs")) && void 0 !== QI ? QI : eI.captureFrameCostFloorMs,
+               maxFps: null !== (ds = ns("replayMaxFps")) && void 0 !== ds ? ds : Ys.maxFps,
+               maxMacroblocks: null !== (xs = ns("replayMaxMacroblocks")) && void 0 !== xs ? xs : Ys.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (fs = ns("replayCaptureBudgetMs")) && void 0 !== fs ? fs : Ys.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (Bs = ns("replayCaptureCostFloorMs")) && void 0 !== Bs ? Bs : Ys.captureFrameCostFloorMs,
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2393-L2394` → after: `L2393-L2394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2393-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2393-L2394) · [Before (L2393-L2394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2393-L2394)

```diff
-         const AI = (0, Rs.d)(MI);
-         this.videoConfig = MI && (0, Rs.k)(MI), (0, mR.n)("recorded" === AI ? "video" : "dom_only", II), this.manifest = new mI(II.recordingId, II.uploadToken, !RI.dryRun, {
+         const Ns = (0, xd.c)(Xs);
+         this.videoConfig = Xs && (0, xd.g)(Xs), (0, zj.p)("recorded" === Ns ? "video" : "dom_only", ss), this.manifest = new zs(ss.recordingId, ss.uploadToken, !ds.dryRun, {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2407` → after: `L2407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2407) · [Before (L2407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2407)

```diff
-             if ("videoSegments" === RI) null === (WI = this.video.uploads) || void 0 === WI || WI.listed(sI.sequence, null !== (QI = sI.parts) && void 0 !== QI ? QI : null);
+             if ("videoSegments" === ds) null === (fs = this.video.uploads) || void 0 === fs || fs.listed(xs.sequence, null !== (Bs = xs.parts) && void 0 !== Bs ? Bs : null);
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2416` → after: `L2416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2416) · [Before (L2416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2416)

```diff
-         }), !RI.dryRun && oR.c.supported && (this.journal = new TR(new oR.c, II, this.manifest.contents, (0, nI.d)())), this.debug = function() {
+         }), !ds.dryRun && hj.b.supported && (this.journal = new Gj(new hj.b, ss, this.manifest.contents, (0, Us.d)())), this.debug = function() {
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2436` → after: `L2436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2436) · [Before (L2436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2436)

```diff
-             this.debug.uploadedBytesByKind[II.kind] = (null !== (sI = this.debug.uploadedBytesByKind[II.kind]) && void 0 !== sI ? sI : 0) + II.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(II.meta, RI, II.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[ss.kind] = (null !== (xs = this.debug.uploadedBytesByKind[ss.kind]) && void 0 !== xs ? xs : 0) + ss.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ss.meta, ds, ss.bytes), this.pageExi … [truncated]
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2440` → after: `L2440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2440) · [Before (L2440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2440)

```diff
-             if (console.warn(`Session replay dropped a ${II.kind} segment: ${RI}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === II.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (WI = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${ss.kind} segment: ${ds}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ss.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (fs = this.video.uplo … [truncated]
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2451` → after: `L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2451) · [Before (L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2451)

```diff
-             this.stop(`uploads refused: ${II}`)
+             this.stop(`uploads refused: ${ss}`)
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2487` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2487) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2487)

```diff
-             logStats: !0 === YI.j.getItem("replayLogStats")
+             logStats: !0 === Qs.i.getItem("replayLogStats")
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2495` → after: `L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2495) · [Before (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2495)

```diff
-           const RI = null !== (II = (0, UI.d)() ? fI.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== II ? II : YI.j.getItem("replayPostHogHost");
+           const ds = null !== (ss = (0, ks.g)() ? Is.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ss ? ss : Qs.i.getItem("replayPostHogHost");
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2508` → after: `L2508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2508) · [Before (L2508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2508)

```diff
-           }) : null, gI.m.subscribe("sessionReplayLowFps", (II => {
+           }) : null, rs.k.subscribe("sessionReplayLowFps", (ss => {
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-           })), gI.m.subscribe("sessionReplayStayProgress", (II => {
+           })), rs.k.subscribe("sessionReplayStayProgress", (ss => {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2515` → after: `L2515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2515) · [Before (L2515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2515)

```diff
-           })), gI.m.subscribe("sessionReplayGameQuit", (II => {
+           })), rs.k.subscribe("sessionReplayGameQuit", (ss => {
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2521` → after: `L2521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2521) · [Before (L2521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2521)

```diff
-           })), null !== RI.currentGame && (this.listStay(RI.currentGame), gI.m.QA("sessionReplayStayOpened", RI.currentGame.gameNameWithVariation)), this.start(II.expiresAtMs), this.dom = null, null !== cI) {
+           })), null !== ds.currentGame && (this.listStay(ds.currentGame), rs.k.EE("sessionReplayStayOpened", ds.currentGame.gameNameWithVariation)), this.start(ss.expiresAtMs), this.dom = null, null !== Ks) {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2539` → after: `L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2539) · [Before (L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2539)

```diff
-         return null !== (II = null === (RI = this.videoConfig) || void 0 === RI ? void 0 : RI.manifestIntervalMs) && void 0 !== II ? II : 3e4
+         return null !== (ss = null === (ds = this.videoConfig) || void 0 === ds ? void 0 : ds.manifestIntervalMs) && void 0 !== ss ? ss : 3e4
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2549` → after: `L2549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2549) · [Before (L2549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2549)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === RI ? sI : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ds ? xs : {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-         }), this.flushTelemetry(), this.listStay(II), gI.m.QA("sessionReplayStayOpened", II.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(ss), rs.k.EE("sessionReplayStayOpened", ss.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2579` → after: `L2579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2579) · [Before (L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2579)

```diff
-         }), Math.max(0, II - Date.now() - 6e4))), this.pageExit.listen(RI), this.telemetry.attach((0, aR.d)(), (() => {
+         }), Math.max(0, ss - Date.now() - 6e4))), this.pageExit.listen(ds), this.telemetry.attach((0, tj.e)(), (() => {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2582` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2582) · [Before (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2582)

```diff
-         }));
+         }), (0, Ys.x)(this.recording));
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2588)

```diff
-         (0, Rs.h)((() => {
+         (0, xd.f)((() => {
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2590` → after: `L2590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2590) · [Before (L2590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2590)

```diff
-         }), RI), null !== this.journal && (0, uR.b)(RI)
+         }), ds), null !== this.journal && (0, nj.e)(ds)
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2595` → after: `L2595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2595) · [Before (L2595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2595)

```diff
-           console.warn(`Session replay stopped recording: ${II}`), this.debug.stoppedReason = II, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${ss}`), this.debug.stoppedReason = ss, this.lifetime.abort();
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2597` → after: `L2597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2597) · [Before (L2597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2597)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, VR.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (RI = this.dom) || void 0 === RI || RI.cut(), null === (sI = this.dom) || void 0 === sI || sI.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, aj.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (ds = this.dom) || void 0 === ds || ds.cut(), null === (xs = this.dom) || void 0 === xs || xs.close(), this.video.endVideo(), this … [truncated]
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2606` → after: `L2606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2606) · [Before (L2606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2606)

```diff
-         } = this.video.canvasWatch, QI = eI.c.getLastColyseusPingMs();
+         } = this.video.canvasWatch, Bs = Xs.e.getLastColyseusPingMs();
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2608` → after: `L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2608) · [Before (L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2608)

```diff
-           canvas: null !== (II = sI.backing) && void 0 !== II ? II : sI.canvas,
+           canvas: null !== (ss = xs.backing) && void 0 !== ss ? ss : xs.canvas,
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-   36592: (II, RI, sI) => {
+   36656: (ss, ds, xs) => {
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2673-L2677` → after: `L2673-L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2673-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2673-L2677) · [Before (L2673-L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2673-L2677)

```diff
-       e: () => WI,
-       i: () => QI,
-       j: () => gI,
-       m: () => TI,
-       q: () => eI
+       d: () => fs,
+       g: () => Bs,
+       k: () => Xs,
+       l: () => Gs,
+       o: () => Ys
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2685` → after: `L2685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2685) · [Before (L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2685)

```diff
-   36586: (II, RI, sI) => {
+   36647: (ss, ds, xs) => {
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2687-L2692` → after: `L2687-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2687-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2687-L2690) · [Before (L2687-L2692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2687-L2692)

```diff
-       b: () => TI,
-       c: () => MI,
-       f: () => QI,
-       i: () => gI,
-       j: () => eI,
-       m: () => lI,
+       d: () => Gs,
+       h: () => rs,
+       k: () => Bs,
+       l: () => Xs,
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2694` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2692-L2694) · [Before (L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2694)

```diff
-       r: () => AI
+       q: () => qs,
+       s: () => Es,
+       t: () => Ns
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2696` → after: `L2696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2696) · [Before (L2696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2696)

```diff
-     var WI = sI(36592);
+     var fs = xs(36656);
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2701` → after: `L2701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2701) · [Before (L2701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2701)

```diff
-       MI = WI.e,
+       rs = fs.d,
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2709` → after: `L2709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2709) · [Before (L2709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2709)

```diff
-   8269: (II, RI, sI) => {
+   8280: (ss, ds, xs) => {
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2714` → after: `L2714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2714) · [Before (L2714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2714)

```diff
-     var WI = sI(8278);
+     var fs = xs(8283);
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2760` → after: `L2760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2760) · [Before (L2760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2760)

```diff
-         sI.setUint8(WI, OI), sI.setUint32(WI + 1, this.timeUnits(II), !0), sI.setUint16(WI + 5, vI(RI.backingWidth), !0), sI.setUint16(WI + 7, vI(RI.backingHeight), !0), sI.setUint16(WI + 9, vI(RI.cssWidth), !0), sI.setUint16(WI + 11, vI(RI.cssHeight), !0), sI.setUint16(WI + 13,  … [truncated]
+         xs.setUint8(fs, Es), xs.setUint32(fs + 1, this.timeUnits(ss), !0), xs.setUint16(fs + 5, bs(ds.backingWidth), !0), xs.setUint16(fs + 7, bs(ds.backingHeight), !0), xs.setUint16(fs + 9, bs(ds.cssWidth), !0), xs.setUint16(fs + 11, bs(ds.cssHeight), !0), xs.setUint16(fs + 13,  … [truncated]
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2775)

```diff
-         this.view.setUint8(TI, cI), this.view.setUint32(TI + 1, this.timeUnits(II), !0), this.view.setUint8(TI + 5, RI), this.view.setUint8(TI + 6, (sI ? EI : 0) | (WI ? kI : 0) | (QI ? bI : 0)), this.length += wI
+         this.view.setUint8(Gs, Ks), this.view.setUint32(Gs + 1, this.timeUnits(ss), !0), this.view.setUint8(Gs + 5, ds), this.view.setUint8(Gs + 6, (xs ? Os : 0) | (fs ? ps : 0) | (Bs ? us : 0)), this.length += is
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2797` → after: `L2797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2797) · [Before (L2797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2797)

```diff
-       if (sI < eI || sI > TI || RI.getUint32(0, !0) !== QI) throw new Error(`Not a version ${eI}-${TI} replay telemetry chunk`);
+       if (xs < Ys || xs > Gs || ds.getUint32(0, !0) !== Bs) throw new Error(`Not a version ${Ys}-${Gs} replay telemetry chunk`);
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2827` → after: `L2827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2827) · [Before (L2827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2827)

```diff
-             renderer: null !== (jI = HI[RI.getUint8(dI + 15)]) && void 0 !== jI ? jI : "unknown",
+             renderer: null !== (vs = Rs[ds.getUint8(Hs + 15)]) && void 0 !== vs ? vs : "unknown",
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2836` → after: `L2836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2836) · [Before (L2836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2836)

```diff
-             event: null !== (nI = pI[RI.getUint8(dI + 5)]) && void 0 !== nI ? nI : "none"
+             event: null !== (Us = Ss[ds.getUint8(Hs + 5)]) && void 0 !== Us ? Us : "none"
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2843` → after: `L2843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2843) · [Before (L2843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2843)

```diff
-           if (II !== cI || !KI.inputRecorded) throw new Error(`Unknown replay telemetry record type ${II} at byte ${dI}`);
+           if (ss !== Ks || !Ws.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ss} at byte ${Hs}`);
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2849` → after: `L2849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2849) · [Before (L2849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2849)

```diff
-               code: null !== (ZI = WI.c[RI.getUint8(dI + 5)]) && void 0 !== ZI ? ZI : WI.c[0],
+               code: null !== (Ts = fs.d[ds.getUint8(Hs + 5)]) && void 0 !== Ts ? Ts : fs.d[0],
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2860` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2860) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2860)

```diff
-   38866: II => {
+   38859: ss => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   43185: (II, RI, sI) => {
+   43285: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var WI = sI(43116),
-       QI = sI(43),
-       TI = sI(43099),
-       eI = sI(43072),
-       gI = sI(43110),
-       MI = sI(1485);
+     var fs = xs(43215),
+       Bs = xs(31),
+       Gs = xs(43200),
+       Ys = xs(43180),
+       Xs = xs(43213),
+       rs = xs(1446);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         QI = (0, MI.C)(OI),
-         TI = void 0 === sI ? QI : (0, MI.s)([sI, QI]);
+         Bs = (0, rs.v)(Es),
+         Gs = void 0 === xs ? Bs : (0, rs.h)([xs, Bs]);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!RI.ok) throw new Error(`HTTP ${RI.status}`);
+         if (!ds.ok) throw new Error(`HTTP ${ds.status}`);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43-L49` → after: `L43-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43-L49) · [Before (L43-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43-L49)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${RI}; uploading it from the journal.`, gI), null
-       }
-     }
-     var AI = sI(43129),
-       cI = sI(43155),
-       zI = sI(6226),
-       JI = sI(43133);
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${ds}; uploading it from the journal.`, Xs), null
+       }
+     }
+     var Ns = xs(43225),
+       Ks = xs(43261),
+       ws = xs(6151),
+       Ls = xs(43228);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L61)

```diff
-         return console.warn(`Session replay couldn't mux late ${WI} segment ${QI}; skipping it.`, gI), "refused"
+         return console.warn(`Session replay couldn't mux late ${fs} segment ${Bs}; skipping it.`, Xs), "refused"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L73)

```diff
-         return "rejected" in gI ? (console.warn(`Session replay late ${WI} segment ${QI} refused: ${gI.reason}`), gI.retryable ? "retryLater" : "refused") : (await sI.put(gI.uploadUrl, eI, TI, gI.ifNoneMatch), "uploaded")
+         return "rejected" in Xs ? (console.warn(`Session replay late ${fs} segment ${Bs} refused: ${Xs.reason}`), Xs.retryable ? "retryLater" : "refused") : (await xs.put(Xs.uploadUrl, Ys, Gs, Xs.ifNoneMatch), "uploaded")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L75)

```diff
-         return console.warn(`Session replay late ${WI} segment ${QI} upload failed; trying again later.`, gI), "retryLater"
+         return console.warn(`Session replay late ${fs} segment ${Bs} upload failed; trying again later.`, Xs), "retryLater"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L81)

```diff
-         TI = (null !== (WI = sI.domSegments) && void 0 !== WI ? WI : []).filter((II => II.endMs <= QI));
+         Gs = (null !== (fs = xs.domSegments) && void 0 !== fs ? fs : []).filter((ss => ss.endMs <= Bs));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L83)

```diff
-       for (const eI of (0, JI.d)({
+       for (const Ys of (0, Ls.h)({
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L94-L98` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L94-L98) · [Before (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L94-L98)

```diff
-     var wI = sI(43194),
-       EI = sI(43206),
-       kI = sI(43253),
-       bI = sI(43274),
-       xI = sI(43261);
+     var is = xs(43294),
+       Os = xs(43312),
+       ps = xs(43358),
+       us = xs(43390),
+       gs = xs(43373);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L105-L106)

```diff
-         this.output = new wI.c({
-           format: new EI.k({
+         this.output = new is.e({
+           format: new Os.j({
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117)

```diff
-         }), this.source = new bI.g(II), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+         }), this.source = new us.j(ss), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L127)

```diff
-         const QI = new xI.d(II, RI, (sI - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const Bs = new gs.b(ss, ds, (xs - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L141)

```diff
-           endUs: null !== (II = this.addingTimestampUs) && void 0 !== II ? II : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (ss = this.addingTimestampUs) && void 0 !== ss ? ss : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L152` → after: `L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L152) · [Before (L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L152)

```diff
-     sI(43102);
+     xs(43206);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L193)

```diff
-       return void 0 !== QI && (null === sI || QI.partsLanded > sI.partsLanded) ? QI : sI
+       return void 0 !== Bs && (null === xs || Bs.partsLanded > xs.partsLanded) ? Bs : xs
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L233)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${OI} in time; uploading it from the journal.`, gI), RI = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${Es} in time; uploading it from the journal.`, Xs), ds = null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L242` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L242) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L242)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${RI.recordingId}; trying again later.`, wI), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${ds.recordingId}; trying again later.`, is), {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L262)

```diff
-             return null === sI ? II : Math.max(II, sI + 1)
+             return null === xs ? ss : Math.max(ss, xs + 1)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L285)

```diff
-                 JI = null !== (TI = null !== (eI = null === cI || void 0 === cI ? void 0 : cI.completeUntilUs) && void 0 !== eI ? eI : null === AI || void 0 === AI ? void 0 : AI.completeUntilUs) && void 0 !== TI ? TI : null,
+                 Ls = null !== (Gs = null !== (Ys = null === Ks || void 0 === Ks ? void 0 : Ks.completeUntilUs) && void 0 !== Ys ? Ys : null === Ns || void 0 === Ns ? void 0 : Ns.completeUntilUs) && void 0 !== Gs ? Gs : null,
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L294)

```diff
-                 }(null === JI ? lI : lI.filter((II => II.timestampUs >= JI))),
+                 }(null === Ls ? qs : qs.filter((ss => ss.timestampUs >= Ls))),
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L319)

```diff
-           }), null !== (sI = RI.nextDomSequence) && void 0 !== sI ? sI : 0);
+           }), null !== (xs = ds.nextDomSequence) && void 0 !== xs ? xs : 0);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L355)

```diff
-               WI = null !== (TI = null === sI || void 0 === sI ? void 0 : sI.sequence) && void 0 !== TI ? TI : OI.nextSequence;
+               fs = null !== (Gs = null === xs || void 0 === xs ? void 0 : xs.sequence) && void 0 !== Gs ? Gs : Es.nextSequence;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L362)

```diff
-             console.warn(`Session replay couldn't drop what it sent of ${RI.recordingId} from its journal.`, wI)
+             console.warn(`Session replay couldn't drop what it sent of ${ds.recordingId} from its journal.`, is)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L475-L476` → after: `L475-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L475-L476) · [Before (L475-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L475-L476)

```diff
-     var LI = sI(43136),
-       CI = sI(43143);
+     var ys = xs(43237),
+       Zs = xs(43245);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L479-L481` → after: `L479-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L479-L481) · [Before (L479-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L479-L481)

```diff
-       if (!cI.c.supported || void 0 === II) return;
-       const RI = new cI.c,
-         sI = new LI.b,
+       if (!Ks.b.supported || void 0 === ss) return;
+       const ds = new Ks.b,
+         xs = new ys.c,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L505)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${WI.recordingId}; forgetting it.`, sI), QI = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${fs.recordingId}; forgetting it.`, xs), Bs = {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L517` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L517) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L517)

```diff
-               console.warn(`Session replay couldn't forget ${WI.recordingId}'s journal.`, sI)
+               console.warn(`Session replay couldn't forget ${fs.recordingId}'s journal.`, xs)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L526` → after: `L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L526) · [Before (L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L526)

```diff
-             return new CI.e((null !== (RI = II.endpoints) && void 0 !== RI ? RI : (0, gI.d)()).segmentUploadUrl, {
+             return new Zs.g((null !== (ds = ss.endpoints) && void 0 !== ds ? ds : (0, Xs.d)()).segmentUploadUrl, {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L532)

```diff
-             return (0, AI.c)((null !== (sI = II.endpoints) && void 0 !== sI ? sI : (0, gI.d)()).manifestUrl, RI)
+             return (0, Ns.e)((null !== (xs = ss.endpoints) && void 0 !== xs ? xs : (0, Xs.d)()).manifestUrl, ds)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L535` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L535) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L535)

```diff
-             await II.request((0, zI.q)(RI), {
+             await ss.request((0, ws.s)(ds), {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L542` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L542) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L542)

```diff
-           packDom: II => MI.pack(II).catch((() => (0, eI.c)(II))),
+           packDom: ss => rs.pack(ss).catch((() => (0, Ys.e)(ss))),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L547` → after: `L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L547) · [Before (L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L547)

```diff
-             return null !== (RI = II.lateUploadUntilMs) && void 0 !== RI ? RI : II.expiresAtMs + WI.d
+             return null !== (ds = ss.lateUploadUntilMs) && void 0 !== ds ? ds : ss.expiresAtMs + fs.h
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L553-L554` → after: `L553-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L553-L554) · [Before (L553-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L553-L554)

```diff
-       for (const WI of OI) "live" !== WI.outcome && console.info(`Session replay: ${WI.outcome} what an earlier page load left of ${WI.recordingId} (${WI.videoSegments} video, ${WI.telemetrySegments} telemetry, ${WI.domSegments} page recording).`);
-       0 === (await RI.listRecordings()).length && QI.j.removeItem(zI.k)
+       for (const fs of Es) "live" !== fs.outcome && console.info(`Session replay: ${fs.outcome} what an earlier page load left of ${fs.recordingId} (${fs.videoSegments} video, ${fs.telemetrySegments} telemetry, ${fs.domSegments} page recording).`);
+       0 === (await ds.listRecordings()).length && Bs.i.removeItem(ws.l)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L557)

```diff
-   43256: () => {}
+   43367: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   6267: (II, RI, sI) => {
+   6443: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L7-L8)

```diff
-       E: () => xI,
-       G: () => pI,
+       B: () => Ls,
+       F: () => us,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L10)

```diff
-       I: () => TI,
+       J: () => Ss,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L12-L14` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L12-L14) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L12-L14)

```diff
-       P: () => kI,
-       b: () => MI,
-       c: () => OI,
+       N: () => Gs,
+       R: () => is,
+       V: () => ps,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L17-L21` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L17-L20) · [Before (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L17-L21)

```diff
-       g: () => qI,
-       h: () => gI,
-       k: () => AI,
-       m: () => cI,
-       q: () => QI,
+       i: () => qs,
+       l: () => fs,
+       n: () => Vs,
+       o: () => Xs,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L24` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L23-L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L24)

```diff
-       x: () => eI,
+       v: () => Bs,
+       y: () => ws,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return II.replace(`\nvec3 ${QI} = vec3(0);\n`, `\nout vec3 ${QI};\n`)
+       return ss.replace(`\nvec3 ${Bs} = vec3(0);\n`, `\nout vec3 ${Bs};\n`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === II.name ? `#${II.id}` : `#${II.id} ${II.name}`
+       return null === ss.name ? `#${ss.id}` : `#${ss.id} ${ss.name}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   6271: (II, RI, sI) => {
+   6451: (ss, ds, xs) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L150)

```diff
-       j: () => eI,
+       h: () => Ys,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var WI = sI(6280);
+     var fs = xs(6460);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         II[RI] = TI, (0, WI.A)(TI, QI)
+         ss[ds] = Gs, (0, fs.t)(Gs, Bs)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   57471: (II, RI, sI) => {
+   57488: (ss, ds, xs) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var WI = sI(6453),
-       QI = sI(4371),
-       TI = sI(6011),
-       eI = sI(6267),
-       gI = sI(6271);
+     var fs = xs(6612),
+       Bs = xs(4348),
+       Gs = xs(5916),
+       Ys = xs(6443),
+       Xs = xs(6451);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case zI:
-         case JI:
-         case qI:
+         case ws:
+         case Ls:
+         case Vs:
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case XI:
-         case wI:
-         case EI:
-         case kI:
+         case Fs:
+         case is:
+         case Os:
+         case ps:
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case bI:
+         case us:
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case xI:
-           case SI:
-           case HI:
+           case gs:
+           case es:
+           case Rs:
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case pI:
-           case vI:
+           case Ss:
+           case bs:
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case KI:
-           case rI:
+           case Ws:
+           case cs:
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (RI = dI.get(II)) && void 0 !== RI ? RI : 4
+       return null !== (ds = Hs.get(ss)) && void 0 !== ds ? ds : 4
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         TI = sI > 0 ? sI : QI - RI;
+         Gs = xs > 0 ? xs : Bs - ds;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof II ? II : 0
+       return "number" === typeof ss ? ss : 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const OI = null !== (RI = null === (sI = II.constructor) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : "image",
+           const Es = null !== (ds = null === (xs = ss.constructor) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : "image",
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             AI = null !== (WI = null !== (QI = null !== (TI = lI.naturalWidth) && void 0 !== TI ? TI : lI.videoWidth) && void 0 !== QI ? QI : lI.displayWidth) && void 0 !== WI ? WI : lI.width,
-             cI = null !== (eI = null !== (gI = null !== (MI = lI.naturalHeight) && void 0 !== MI ? MI : lI.videoHeight) && void 0 !== gI ? gI : lI.displayHeight) && void 0 !== eI ? eI : lI.height;
+             Ns = null !== (fs = null !== (Bs = null !== (Gs = qs.naturalWidth) && void 0 !== Gs ? Gs : qs.videoWidth) && void 0 !== Bs ? Bs : qs.displayWidth) && void 0 !== fs ? fs : qs.width,
+             Ks = null !== (Ys = null !== (Xs = null !== (rs = qs.naturalHeight) && void 0 !== rs ? rs : qs.videoHeight) && void 0 !== Xs ? Xs : qs.displayHeight) && void 0 !== Ys ? Ys : qs.height;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         OI = "number" === typeof WI ? WI : null !== (TI = null === MI || void 0 === MI ? void 0 : MI.width) && void 0 !== TI ? TI : 0,
-         lI = "number" === typeof QI ? QI : null !== (eI = null === MI || void 0 === MI ? void 0 : MI.height) && void 0 !== eI ? eI : 0;
+         Es = "number" === typeof fs ? fs : null !== (Gs = null === rs || void 0 === rs ? void 0 : rs.width) && void 0 !== Gs ? Gs : 0,
+         qs = "number" === typeof Bs ? Bs : null !== (Ys = null === rs || void 0 === rs ? void 0 : rs.height) && void 0 !== Ys ? Ys : 0;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (gI = null === MI || void 0 === MI ? void 0 : MI.kind) && void 0 !== gI ? gI : "image"
+         kind: null !== (Xs = null === rs || void 0 === rs ? void 0 : rs.kind) && void 0 !== Xs ? Xs : "image"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof II ? II : LI(II),
+         bytes: "number" === typeof ss ? ss : ys(ss),
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L350)

```diff
-     function VI(II, RI, sI, WI) {
+     function as(ss, ds, xs, fs) {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L383` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L383) · [Before (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L383)

```diff
-       YI = ["at", "tag", "AA", "w", "h", "bytes", "callMs"],
+       Qs = ["at", "tag", "FE", "w", "h", "bytes", "callMs"],
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           yI(II, RI, ((II, RI, WI) => (this.counted(II) && sI(II, RI), (0, gI.j)(WI, II, RI))))
+           sj(ss, ds, ((ss, ds, fs) => (this.counted(ss) && xs(ss, ds), (0, Xs.h)(fs, ss, ds))))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         yI(II, "fenceSync", ((II, RI, sI) => (this.main = II, (0, gI.j)(sI, II, RI))));
+         sj(ss, "fenceSync", ((ss, ds, xs) => (this.main = ss, (0, Xs.h)(xs, ss, ds))));
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const QI = (0, gI.j)(sI, II, RI),
+           const Bs = (0, Xs.h)(xs, ss, ds),
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L458)

```diff
-           this.unit = sI - eI.f.TEXTURE0
+           this.unit = xs - Ys.l.TEXTURE0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           RI[0] === eI.f.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = WI : this.elements.set(this.vao, WI) : this.buffers.set(RI[0], WI)
+           ds[0] === Ys.l.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = fs : this.elements.set(this.vao, fs) : this.buffers.set(ds[0], fs)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== sI && void 0 !== sI ? sI : null
+           this.frame.binds++, this.vao = null !== xs && void 0 !== xs ? xs : null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== sI && void 0 !== sI ? sI : null
+           this.frame.binds++, this.program = null !== xs && void 0 !== xs ? xs : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L478-L479)

```diff
-           if (this.frame.binds++, sI !== eI.f.FRAMEBUFFER && sI !== eI.f.DRAW_FRAMEBUFFER) return;
-           const QI = null !== WI && void 0 !== WI ? WI : null;
+           if (this.frame.binds++, xs !== Ys.l.FRAMEBUFFER && xs !== Ys.l.DRAW_FRAMEBUFFER) return;
+           const Bs = null !== fs && void 0 !== fs ? fs : null;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const WI = (0, gI.j)(sI, II, RI);
+           const fs = (0, Xs.h)(xs, ss, ds);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== QI && void 0 !== QI && QI.link && null === QI.link[oI] && (QI.link[oI] = WI), this.pipes.push([WI, null !== (II = null === QI || void 0 === QI ? void 0 : QI.name) && void 0 !== II ? II : "?", null !== (RI = null === QI || void 0 === QI ? void 0 : QI.id) && void 0 … [truncated]
+         null !== Bs && void 0 !== Bs && Bs.link && null === Bs.link[hs] && (Bs.link[hs] = fs), this.pipes.push([fs, null !== (ss = null === Bs || void 0 === Bs ? void 0 : Bs.name) && void 0 !== ss ? ss : "?", null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.id) && void 0 … [truncated]
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, gI.j)(TI, RI, QI)
+               return (0, Xs.h)(Gs, ds, Bs)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(II)) return (0, gI.j)(QI, II, WI);
+             if (!this.counted(ss)) return (0, Xs.h)(Bs, ss, fs);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               eI = (0, gI.j)(QI, II, WI);
+               Ys = (0, Xs.h)(Bs, ss, fs);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L550` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L550) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L550)

```diff
-         RI("texImage2D", (II => 6 === II.length ? FI(II[5], II[3], II[4]) : iI(II[8], II[3], II[4], 1, II[6], II[7]))), RI("texSubImage2D", (II => 7 === II.length ? FI(II[6], II[4], II[5]) : iI(II[8], II[4], II[5], 1, II[6], II[7]))), RI("texImage3D", (II => iI(II[9], II[3], II[4 … [truncated]
+         ds("texImage2D", (ss => 6 === ss.length ? Cs(ss[5], ss[3], ss[4]) : As(ss[8], ss[3], ss[4], 1, ss[6], ss[7]))), ds("texSubImage2D", (ss => 7 === ss.length ? Cs(ss[6], ss[4], ss[5]) : As(ss[8], ss[4], ss[5], 1, ss[6], ss[7]))), ds("texImage3D", (ss => As(ss[9], ss[3], ss[4 … [truncated]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([tI(WI), TI, sI.kind ? `${II}:${sI.kind}` : II, sI.w, sI.h, sI.bytes, tI(QI)])
+             this.ups.push([ms(fs), Gs, xs.kind ? `${ss}:${xs.kind}` : ss, xs.w, xs.h, xs.bytes, ms(Bs)])
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L564)

```diff
-         if (II.startsWith("buffer")) sI = RI !== eI.f.ELEMENT_ARRAY_BUFFER ? this.buffers.get(RI) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
+         if (ss.startsWith("buffer")) xs = ds !== Ys.l.ELEMENT_ARRAY_BUFFER ? this.buffers.get(ds) : null === this.vao ? this.defaultElements : this.elements.get(this.vao);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L566)

```diff
-           const II = RI > eI.f.TEXTURE_CUBE_MAP && RI <= eI.f.TEXTURE_CUBE_MAP + 7 ? eI.f.TEXTURE_CUBE_MAP : RI;
+           const ss = ds > Ys.l.TEXTURE_CUBE_MAP && ds <= Ys.l.TEXTURE_CUBE_MAP + 7 ? Ys.l.TEXTURE_CUBE_MAP : ds;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const TI = null !== (sI = this.attached.get(WI)) && void 0 !== sI ? sI : [];
+           const Gs = null !== (xs = this.attached.get(fs)) && void 0 !== xs ? xs : [];
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const QI = null !== (sI = this.programs.get(WI)) && void 0 !== sI ? sI : {
+           const Bs = null !== (xs = this.programs.get(fs)) && void 0 !== xs ? xs : {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L591-L592` → after: `L591-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L591-L592) · [Before (L591-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L591-L592)

```diff
-           const QI = RI[1] === eI.f.LINK_STATUS && this.counted(II) ? this.programs.get(RI[0]) : void 0;
-           if (null !== (null === QI || void 0 === QI || null === (WI = QI.link) || void 0 === WI ? void 0 : WI[uI])) return (0, gI.j)(sI, II, RI);
+           const Bs = ds[1] === Ys.l.LINK_STATUS && this.counted(ss) ? this.programs.get(ds[0]) : void 0;
+           if (null !== (null === Bs || void 0 === Bs || null === (fs = Bs.link) || void 0 === fs ? void 0 : fs[ns])) return (0, Xs.h)(xs, ss, ds);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             MI = (0, gI.j)(sI, II, RI),
+             rs = (0, Xs.h)(xs, ss, ds),
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const QI of null !== (RI = this.attached.get(II)) && void 0 !== RI ? RI : []) {
+         for (const Bs of null !== (ds = this.attached.get(ss)) && void 0 !== ds ? ds : []) {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const II = null === (sI = eI.t.exec(null !== (WI = this.sources.get(QI)) && void 0 !== WI ? WI : "")) || void 0 === sI ? void 0 : sI[1];
+           const ss = null === (xs = Ys.z.exec(null !== (fs = this.sources.get(Bs)) && void 0 !== fs ? fs : "")) || void 0 === xs ? void 0 : xs[1];
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = II, this.zk = RI, this.rows = new DI(sR, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.nA = () => {
+         this.clock = ss, this.jR = ds, this.rows = new ls(fj, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.zE = () => {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = II, this.zk(II, RI), II >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = ss, this.jR(ss, ds), ss >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.nA, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.zE, 4)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(WI) && sI ? WI : null
+         this.run = this.rows.push(fs) && xs ? fs : null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var QR = sI(1661);
+     var Bj = xs(1591);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const RI = String(null !== II && void 0 !== II ? II : ""),
+       const ds = String(null !== ss && void 0 !== ss ? ss : ""),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (sI < 0 ? RI : RI.slice(0, sI)).slice(0, 300)
+       return (xs < 0 ? ds : ds.slice(0, xs)).slice(0, 300)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const RI = String(null !== II && void 0 !== II ? II : "");
+       const ds = String(null !== ss && void 0 !== ss ? ss : "");
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (RI = II.name) && void 0 !== RI ? RI : "").slice(0, 80), lR(II.invoker), String(null !== (sI = II.invokerType) && void 0 !== sI ? sI : ""), OR(II.sourceURL), String(null !== (WI = II.sourceFunctionName) && void 0 !== WI ? WI : "").slice(0, 120) … [truncated]
+             return [String(null !== (ds = ss.name) && void 0 !== ds ? ds : "").slice(0, 80), qj(ss.invoker), String(null !== (xs = ss.invokerType) && void 0 !== xs ? xs : ""), Ej(ss.sourceURL), String(null !== (fs = ss.sourceFunctionName) && void 0 !== fs ? fs : "").slice(0, 120) … [truncated]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = II, this.clock = sI, this.options = QI, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.nA =  … [truncated]
+         this.gl = ss, this.clock = xs, this.options = Bs, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.zE =  … [truncated]
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new IR(RI), this.heartbeat = new WR(sI, this.nA), II.onTargetSwitch = this.targetSwitch, II.onBigUpload = this.bigUpload;
+         }, this.fences = new dj(ds), this.heartbeat = new Jj(xs, this.zE), ss.onTargetSwitch = this.targetSwitch, ss.onBigUpload = this.bigUpload;
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const eI = II.headerWord(WI.I.FrameIndex);
+         const Ys = ss.headerWord(fs.O.FrameIndex);
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const gI = II.headerWord(WI.I.Pacing) & WI._.AheadMask,
+         const Xs = ss.headerWord(fs.O.Pacing) & fs.kb.AheadMask,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, TI.h)().stallLabels = "1";
+       (0, Gs.f)().stallLabels = "1";
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, QI.s)("stallSegs")
+           segFences: "0" !== (0, Bs.l)("stallSegs")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   57530: (II, RI, sI) => {
+   57560: (ss, ds, xs) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   57510: (II, RI, sI) => {
+   57539: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8-L10)

```diff
-     var WI = sI(1475),
-       QI = sI(43),
-       TI = sI(57499);
+     var fs = xs(1429),
+       Bs = xs(31),
+       Gs = xs(57524);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const sI = new TI.e({
-         store: QI.i,
+       const xs = new Gs.c({
+         store: Bs.g,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const RI = await fetch(`${WI.clientSideServerUrls.texturePackUrl}/${II}.json`, {
+           const ds = await fetch(`${fs.clientSideServerUrls.texturePackUrl}/${ss}.json`, {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!RI.ok) throw new Error(`fetching texture pack ${II} answered HTTP ${RI.status}`);
+           if (!ds.ok) throw new Error(`fetching texture pack ${ss} answered HTTP ${ds.status}`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, TI.i)(sI), sI
+       return (0, Gs.e)(xs), xs
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   36792: (II, RI, sI) => {
+   36879: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L6-L7)

```diff
-       announceStoredTexturePack: () => QI.e,
-       takeOneShotTexturePack: () => WI.k
+       announceStoredTexturePack: () => Bs.d,
+       takeOneShotTexturePack: () => fs.g
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var WI = sI(36799),
-       QI = sI(36806)
+     var fs = xs(36885),
+       Bs = xs(36894)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   36806: (II, RI, sI) => {
+   36894: (ss, ds, xs) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L14-L15` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L14-L15) · [Before (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L14-L15)

```diff
-       e: () => QI,
-       h: () => TI
+       d: () => Bs,
+       g: () => Gs
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var WI = sI(5191);
+     var fs = xs(5134);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const RI = new BroadcastChannel(WI.h);
+         const ds = new BroadcastChannel(fs.m);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof RI ? RI : null
+       return "string" === typeof ds ? ds : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   36799: (II, RI, sI) => {
+   36885: (ss, ds, xs) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L41-L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L41-L42)

```diff
-       g: () => QI,
-       k: () => TI
+       g: () => Gs
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var WI = sI(5191);
+     var fs = xs(5134);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const TI = eI(await II.getItem(WI.e, RI));
+       const Gs = Ys(await ss.getItem(fs.g, ds));
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const gI = await II.getItem(WI.g, RI);
+       const Xs = await ss.getItem(fs.i, ds);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([II.removeItem(WI.e), II.removeItem(WI.g)])
+         await Promise.all([ss.removeItem(fs.g), ss.removeItem(fs.i)])
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof gI ? gI : null
+         source: "string" === typeof Xs ? Xs : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, WI.m)() ? Promise.resolve(null) : QI(II, !1, (II => {
+       return (0, fs.v)() ? Promise.resolve(null) : Bs(ss, !1, (ss => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), WI.m)
+       }), fs.v)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (0vgmun.d6cc5321 → d74n7s.47e0d8cb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1030 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   54004: (II, RI, sI) => {
+   53953: (ss, ds, xs) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L31` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31)

```diff
-       "./bedwars/bedwarsClient": [42485, 190, 185, 10],
-       "./bridgeBattle/bridgeBattleClient": [42570, 11],
-       "./buildAFactory2/buildAFactory2Client": [41666, 96, 93, 97, 94, 301, 12],
-       "./carDash/carDashClient": [42575, 97, 13],
-       "./classic/classicClient": [42581, 14],
-       "./classic/smp2/smp2Client": [42586, 15],
-       "./clutch/clutchClient": [42610, 16],
-       "./containmentBreach/containmentBreachClient": [42614, 243, 17],
-       "./cooking/cookingClient": [42753, 18],
-       "./defusal/defusalClient": [42757, 19],
-       "./frontline/frontlineClient": [42764, 96, 93, 97, 94, 20],
-       "./goalRush/goalRushClient": [42790, 21],
-       "./greenville/greenvilleClient": [42799, 181, 244, 22],
-       "./hideseek/hideseekClient": [42841, 23],
-       "./luckyBedwars/luckyBedwarsClient": [42846, 24],
-       "./murderMystery/murderMysteryClient": [42848, 25],
- ... (10 more removed lines; see GitHub link above)
+       "./bedwars/bedwarsClient": [42591, 190, 185, 10],
+       "./bridgeBattle/bridgeBattleClient": [42693, 11],
+       "./buildAFactory2/buildAFactory2Client": [41744, 96, 93, 97, 94, 301, 12],
+       "./carDash/carDashClient": [42702, 97, 13],
+       "./classic/classicClient": [42709, 14],
+       "./classic/smp2/smp2Client": [42716, 15],
+       "./clutch/clutchClient": [42725, 16],
+       "./containmentBreach/containmentBreachClient": [42732, 243, 17],
+       "./cooking/cookingClient": [42848, 18],
+       "./defusal/defusalClient": [42851, 19],
+       "./frontline/frontlineClient": [42860, 96, 93, 97, 94, 20],
+       "./goalRush/goalRushClient": [42882, 21],
+       "./greenville/greenvilleClient": [42891, 181, 244, 22],
+       "./hideseek/hideseekClient": [42931, 23],
+       "./luckyBedwars/luckyBedwarsClient": [42934, 24],
+       "./murderMystery/murderMysteryClient": [42942, 25],
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43)

```diff
-     QI.keys = () => Object.keys(WI), QI.id = 54004, II.exports = QI
+     Bs.keys = () => Object.keys(fs), Bs.id = 53953, ss.exports = Bs
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45)

```diff
-   39420: (II, RI, sI) => {
+   39452: (ss, ds, xs) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L47-L48)

```diff
-       b: () => lI,
-       f: () => gI,
+       c: () => qs,
+       g: () => Xs,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L50-L51)

```diff
-       j: () => MI,
-       k: () => kI
+       m: () => rs,
+       o: () => ps
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L53-L55` → after: `L53-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L53-L55) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L53-L55)

```diff
-     var WI = sI(747),
-       QI = sI(2212),
-       TI = sI(6453);
+     var fs = xs(750),
+       Bs = xs(2116),
+       Gs = xs(6612);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L85-L88` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L85-L88) · [Before (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L85-L88)

```diff
-         gA: 1,
-         VY: 2,
-         fY: 3,
-         XX: 4
+         KE: 1,
+         B3: 2,
+         K3: 3,
+         SL: 4
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L122` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L122) · [Before (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L122)

```diff
-         this.steps = new eI(gI, AI), this.events = new eI(zI.length, AI), this.frames = new eI(JI.length, AI), this.cameraSets = new eI(TI.e, 256), this.changes = new eI(XI.length, 256)
+         this.steps = new Ys(Xs, Ns), this.events = new Ys(ws.length, Ns), this.frames = new Ys(Ls.length, Ns), this.cameraSets = new Ys(Gs.f, 256), this.changes = new Ys(Fs.length, 256)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L143)

```diff
-         II[RI + 6] !== MI.XX && (null === (sI = this.rings) || void 0 === sI || sI.steps.push(II, RI))
+         ss[ds + 6] !== rs.SL && (null === (xs = this.rings) || void 0 === xs || xs.steps.push(ss, ds))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L174` → after: `L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L174) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L174)

```diff
-         return [`look records (${this.startedClient}): ${cI.join(",")}`, ...null !== (II = null === sI || void 0 === sI ? void 0 : sI.steps.lines()) && void 0 !== II ? II : [], `mousemove events: ${zI.join(",")}`, ...null !== (RI = null === sI || void 0 === sI ? void 0 : sI.event … [truncated]
+         return [`look records (${this.startedClient}): ${Ks.join(",")}`, ...null !== (ss = null === xs || void 0 === xs ? void 0 : xs.steps.lines()) && void 0 !== ss ? ss : [], `mousemove events: ${ws.join(",")}`, ...null !== (ds = null === xs || void 0 === xs ? void 0 : xs.event … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L183)

```diff
-             const TI = null !== (sI = null === II || void 0 === II ? void 0 : II.rows(WI, QI)) && void 0 !== sI ? sI : [];
+             const Gs = null !== (xs = null === ss || void 0 === ss ? void 0 : ss.rows(fs, Bs)) && void 0 !== xs ? xs : [];
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L191-L192` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L191-L192) · [Before (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L191-L192)

```diff
-           version: WI.e,
-           client: null !== (sI = this.startedClient) && void 0 !== sI ? sI : "not started",
+           version: fs.b,
+           client: null !== (xs = this.startedClient) && void 0 !== xs ? xs : "not started",
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L203)

```diff
-           sw: null !== document.pointerLockElement,
+           FV: null !== document.pointerLockElement,
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L224)

```diff
-   10878: (II, RI, sI) => {
+   10927: (ss, ds, xs) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L228-L229` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L228-L229) · [Before (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L228-L229)

```diff
-       j: () => gI,
-       k: () => MI
+       h: () => Xs,
+       l: () => rs
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L231` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L231) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L231)

```diff
-     var WI = sI(35);
+     var fs = xs(19);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L240` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L240) · [Before (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L240)

```diff
-       II !== TI && (TI = II, WI.m.QA(QI, II))
+       ss !== Gs && (Gs = ss, fs.k.EE(Bs, ss))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L247` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L247) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L247)

```diff
-   53999: (II, RI, sI) => {
+   53946: (ss, ds, xs) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L259)

```diff
-   44225: (II, RI, sI) => {
+   44361: (ss, ds, xs) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L263` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L262-L263) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L263)

```diff
-       e: () => gI
+       f: () => rs,
+       g: () => Xs
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L265-L266` → after: `L265-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L265-L266) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L265-L266)

```diff
-     var WI = sI(1541),
-       QI = sI(44198);
+     var fs = xs(1495),
+       Bs = xs(44340);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L272` → after: `L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L272) · [Before (L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L272)

```diff
-       if (sI === QI.qc) return;
+       if (xs === Bs.Ec) return;
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L277)

```diff
-       return (0, WI.b)(MI, !1, gI === QI.Ed ? null : gI)
+       return (0, fs.c)(rs, !1, Xs === Bs.Od ? null : Xs)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L282)

```diff
-       if (WI.length > QI.pb) return !1;
+       if (fs.length > Bs.Ab) return !1;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L289)

```diff
-       if (eI === QI.qc) return;
+       if (Ys === Bs.Ec) return;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L294)

```diff
-   36525: (II, RI, sI) => {
+   36580: (ss, ds, xs) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L296-L297)

```diff
-       d: () => gI,
-       h: () => MI
+       c: () => Xs,
+       f: () => rs
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-     var WI = sI(30);
+     var fs = xs(16);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L306)

```diff
-       return null === (II = WI.b.get("showDistantNametags")) || void 0 === II || II
+       return null === (ss = fs.c.get("showDistantNametags")) || void 0 === ss || ss
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L315)

```diff
-       }()) && void 0 !== II ? II : gI() ? 0 : QI
+       }()) && void 0 !== ss ? ss : Xs() ? 0 : Bs
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L318)

```diff
-   45500: (II, RI, sI) => {
+   45591: (ss, ds, xs) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L320)

```diff
-       blockIdOf: () => MO.e,
+       blockIdOf: () => NX.c,
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L324)

```diff
-       drainTextRerasters: () => hg.e,
+       drainTextRerasters: () => fY.c,
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L331)

```diff
-       loadTextIcons: () => hg.i,
+       loadTextIcons: () => fY.e,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L335-L336` → after: `L335-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L335-L336) · [Before (L335-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L335-L336)

```diff
-       setTextHost: () => hg.n,
-       setTextLocalPlayer: () => hg.r,
+       setTextHost: () => fY.k,
+       setTextLocalPlayer: () => fY.m,
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L341)

```diff
-       textChanged: () => hg.t,
+       textChanged: () => fY.r,
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L345-L360` → after: `L345-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L345-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L345-L360) · [Before (L345-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L345-L360)

```diff
-     sI(39635);
-     var WI = sI(30),
-       QI = sI(39931),
-       TI = sI(42390),
-       eI = sI(35),
-       gI = sI(5338),
-       MI = sI(39923),
-       OI = sI(1587),
-       lI = sI(727),
-       AI = sI(41407),
-       cI = sI(6446),
-       zI = sI(39222),
-       JI = sI(44198);
-     const qI = JI.xb / 4,
-       XI = JI.n.PlaySound,
-       wI = JI.n.SoundReset,
+     xs(39674);
+     var fs = xs(16),
+       Bs = xs(39965),
+       Gs = xs(42502),
+       Ys = xs(19),
+       Xs = xs(5275),
+       rs = xs(39958),
+       Es = xs(1530),
+       qs = xs(726),
+       Ns = xs(41472),
+       Ks = xs(6603),
+       ws = xs(39200),
+       Ls = xs(44340);
+     const Vs = Ls.Fb / 4,
+       Fs = Ls.m.PlaySound,
+       is = Ls.m.SoundReset,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L366)

```diff
-         this.core = II, this.memory = RI, this.audio = sI, this.serverIds = new Int32Array(256).fill(JI.Ec), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = ss, this.memory = ds, this.audio = xs, this.serverIds = new Int32Array(256).fill(Ls.Wc), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L371)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.KgI(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.kYs(), this.ensureViews()), this.scratchPtr
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L384)

```diff
-         return JI.p.localId(this.apiView, 0)
+         return Ls.s.localId(this.apiView, 0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L387` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L387) · [Before (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L387)

```diff
-         return JI.p.localDeaths(this.apiView, 0)
+         return Ls.s.localDeaths(this.apiView, 0)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L391-L393` → after: `L391-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L391-L393) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L391-L393)

```diff
-           RI = JI.p.entRenderPtr(II, 0),
-           sI = JI.p.entVisPtr(II, 0),
-           WI = JI.p.entCapacity(II, 0);
+           ds = Ls.s.entRenderPtr(ss, 0),
+           xs = Ls.s.entVisPtr(ss, 0),
+           fs = Ls.s.entCapacity(ss, 0);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L398)

```diff
-           this.renderCapacity = II && QI ? WI : 0, this.render = II && QI ? II : new Float32Array(0), this.vis = II && QI ? QI : new Uint8Array(0)
+           this.renderCapacity = ss && Bs ? fs : 0, this.render = ss && Bs ? ss : new Float32Array(0), this.vis = ss && Bs ? Bs : new Uint8Array(0)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L403)

```diff
-           return (0, zI.u)(II, this.memory().buffer, RI, sI, WI)
+           return (0, ws.n)(ss, this.memory().buffer, ds, xs, fs)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L418` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L418) · [Before (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L418)

```diff
-         return (null === WI || void 0 === WI ? void 0 : WI.buffer) === this.memory().buffer && WI.byteOffset === sI && WI.byteLength >= II ? WI : (this.scratchView = this.memoryData(sI, II, 8, RI), this.scratchView)
+         return (null === fs || void 0 === fs ? void 0 : fs.buffer) === this.memory().buffer && fs.byteOffset === xs && fs.byteLength >= ss ? fs : (this.scratchView = this.memoryData(xs, ss, 8, ds), this.scratchView)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L421)

```diff
-         this.keepCorruption(new zI.b(II))
+         this.keepCorruption(new ws.c(ss))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L424)

```diff
-         if (!(II instanceof zI.b)) throw II;
+         if (!(ss instanceof ws.c)) throw ss;
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L443` → after: `L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L443) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L443)

```diff
-           if (sI === JI.n.EntitySpawned) {
+           if (xs === Ls.m.EntitySpawned) {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L445-L449` → after: `L445-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L445-L449) · [Before (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L445-L449)

```diff
-             if (WI !== JI.Db.BYTES) throw vI(sI, OI, WI);
-             const II = JI.Db.serverId(TI, QI);
-             this.spawned(II, JI.Db.index(TI, QI), JI.Db.kind(TI, QI)), null === (eI = RI.entityAdded) || void 0 === eI || eI.call(RI, II)
-           } else if ((sI === JI.n.ChunkSlot || sI === JI.n.EntityInfoChanged) && !(0, JI.Ud)(sI, TI, QI, WI, RI)) throw vI(sI, OI, WI);
-           OI = QI + (0, cI.Ge)(WI)
+             if (fs !== Ls.Kb.BYTES) throw bs(xs, Es, fs);
+             const ss = Ls.Kb.serverId(Gs, Bs);
+             this.spawned(ss, Ls.Kb.index(Gs, Bs), Ls.Kb.kind(Gs, Bs)), null === (Ys = ds.entityAdded) || void 0 === Ys || Ys.call(ds, ss)
+           } else if ((xs === Ls.m.ChunkSlot || xs === Ls.m.EntityInfoChanged) && !(0, Ls.ee)(xs, Gs, Bs, fs, ds)) throw bs(xs, Es, fs);
+           Es = Bs + (0, Ks.Fe)(fs)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L455` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L455) · [Before (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L455)

```diff
-           throw MI instanceof zI.b && (this.corruption ??= MI), MI
+           throw rs instanceof ws.c && (this.corruption ??= rs), rs
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L465-L466` → after: `L465-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L465-L466) · [Before (L465-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L465-L466)

```diff
-           if ((65535 & II) === JI.n.EntityDespawned && II >>> 16 === JI.Db.BYTES) {
-             const II = JI.Db.serverId(sI, TI);
+           if ((65535 & ss) === Ls.m.EntityDespawned && ss >>> 16 === Ls.Kb.BYTES) {
+             const ss = Ls.Kb.serverId(xs, Gs);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L468` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L468) · [Before (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L468)

```diff
-             if (this.despawned(II, JI.Db.index(sI, TI))) null === (WI = RI.entityRemoved) || void 0 === WI || WI.call(RI, II)
+             if (this.despawned(ss, Ls.Kb.index(xs, Gs))) null === (fs = ds.entityRemoved) || void 0 === fs || fs.call(ds, ss)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L470)

```diff
-           QI = TI + (0, cI.Ge)(II >>> 16)
+           Bs = Gs + (0, Ks.Fe)(ss >>> 16)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L491` → after: `L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L491) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L491)

```diff
-             if (KI !== cI.Ib) throw vI(WI, HI, KI);
+             if (Ws !== Ks.Mb) throw bs(fs, Rs, Ws);
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L495)

```diff
-             if (KI !== cI.Fb) throw vI(WI, HI, KI);
+             if (Ws !== Ks.Kb) throw bs(fs, Rs, Ws);
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L499)

```diff
-             if (KI !== cI.c) throw vI(WI, HI, KI);
+             if (Ws !== Ks.e) throw bs(fs, Rs, Ws);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L507)

```diff
-             if (KI !== cI.sc) throw vI(WI, HI, KI);
+             if (Ws !== Ks.kc) throw bs(fs, Rs, Ws);
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L516` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L516) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L516)

```diff
-             if (KI !== cI.pe) throw vI(WI, HI, KI);
+             if (Ws !== Ks.je) throw bs(fs, Rs, Ws);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L529` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L529) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L529)

```diff
-           } else if (WI === JI.n.ChunkSlot || WI === JI.n.EntityInfoChanged);
+           } else if (fs === Ls.m.ChunkSlot || fs === Ls.m.EntityInfoChanged);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L537-L538` → after: `L537-L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L537-L538) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L537-L538)

```diff
-           } else if (WI >= JI.Tc && WI <= JI.Vc && WI !== cI.W.EnvLighting) {
-             if (!(0, JI.Ud)(WI, eI, rI, KI, RI)) throw vI(WI, HI, KI);
+           } else if (fs >= Ls.hd && fs <= Ls.ld && fs !== Ks.W.EnvLighting) {
+             if (!(0, Ls.ee)(fs, Ys, cs, Ws, ds)) throw bs(fs, Rs, Ws);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L545)

```diff
-           HI = rI + (0, cI.Ge)(KI)
+           Rs = cs + (0, Ks.Fe)(Ws)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L552)

```diff
-         const RI = JI.p.audioViewPtr(this.apiView, 0),
+         const ds = Ls.s.audioViewPtr(this.apiView, 0),
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L555` → after: `L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L555) · [Before (L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L555)

```diff
-         (null === (II = WI) || void 0 === II ? void 0 : II.buffer) === sI && WI.byteOffset === RI || (WI = (0, zI.f)(sI, RI, JI.q.BYTES, 8, "the audio view"), this.audioView = WI), WI && this.audio.applyListener(WI)
+         (null === (ss = fs) || void 0 === ss ? void 0 : ss.buffer) === xs && fs.byteOffset === ds || (fs = (0, ws.f)(xs, ds, Ls.u.BYTES, 8, "the audio view"), this.audioView = fs), fs && this.audio.applyListener(fs)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L558` → after: `L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L558) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L558)

```diff
-         return this.indexById.get("number" === typeof II ? II : +II)
+         return this.indexById.get("number" === typeof ss ? ss : +ss)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L561)

```diff
-         return II !== JI.Ec && II === JI.p.localId(this.apiView, 0)
+         return ss !== Ls.Wc && ss === Ls.s.localId(this.apiView, 0)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L565)

```diff
-         return this.readPosition("number" === typeof II ? II : +II, RI) ? RI : null
+         return this.readPosition("number" === typeof ss ? ss : +ss, ds) ? ds : null
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L570` → after: `L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L570) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L570)

```diff
-           for (let II = 0; II < 3; II++) RI[II] = JI.p.localPos(sI, 0, II);
+           for (let ss = 0; ss < 3; ss++) ds[ss] = Ls.s.localPos(xs, 0, ss);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L580)

```diff
-         for (let TI = 0; TI < 3; TI++) RI[TI] = this.render[QI + TI] + JI.p.origin(sI, 0, TI);
+         for (let Gs = 0; Gs < 3; Gs++) ds[Gs] = this.render[Bs + Gs] + Ls.s.origin(xs, 0, Gs);
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L591` → after: `L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L591) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L591)

```diff
-         return 0 === sI ? null : 0 !== (sI & JI.Qd.Alive)
+         return 0 === xs ? null : 0 !== (xs & Ls.be.Alive)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L595)

```diff
-         return void 0 === RI ? this.isLocal("number" === typeof II ? II : +II) ? "Player" : null : SI(this.kinds[RI])
+         return void 0 === ds ? this.isLocal("number" === typeof ss ? ss : +ss) ? "Player" : null : es(this.kinds[ds])
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L598` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L598) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L598)

```diff
-         if (RI >= 1048576) throw new zI.b(`entity ${II} spawned at index ${RI}`);
+         if (ds >= 1048576) throw new ws.c(`entity ${ss} spawned at index ${ds}`);
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L603)

```diff
-         return this.indexById.get(II) === RI && (this.indexById.delete(II), sI = !0), RI < this.serverIds.length && this.serverIds[RI] === II && (this.serverIds[RI] = JI.Ec, this.kinds[RI] = 0, this.idStr[RI] = null), sI
+         return this.indexById.get(ss) === ds && (this.indexById.delete(ss), xs = !0), ds < this.serverIds.length && this.serverIds[ds] === ss && (this.serverIds[ds] = Ls.Wc, this.kinds[ds] = 0, this.idStr[ds] = null), xs
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L610)

```diff
-         const WI = new Int32Array(sI).fill(JI.Ec);
+         const fs = new Int32Array(xs).fill(Ls.Wc);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L622)

```diff
-         this.buffer = II, this.viewPtr < 0 && (this.viewPtr = this.core.peI()), this.view = new DataView(II, this.viewPtr, JI.p.BYTES), this.rereadDirectory()
+         this.buffer = ss, this.viewPtr < 0 && (this.viewPtr = this.core.IGs()), this.view = new DataView(ss, this.viewPtr, Ls.s.BYTES), this.rereadDirectory()
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L627` → after: `L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L627) · [Before (L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L627)

```diff
-       return II >>> JI.e === JI.o.Item
+       return ss >>> Ls.c === Ls.o.Item
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L632-L633` → after: `L632-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L632-L633) · [Before (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L632-L633)

```diff
-       const WI = II & JI.f;
-       switch (II >>> JI.e) {
+       const fs = ss & Ls.d;
+       switch (ss >>> Ls.c) {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L635)

```diff
-           return null !== (RI = lI.m[WI]) && void 0 !== RI ? RI : null;
+           return null !== (ds = qs.l[fs]) && void 0 !== ds ? ds : null;
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L637` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L637) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L637)

```diff
-           return null !== (sI = AI.f[WI]) && void 0 !== sI ? sI : null;
+           return null !== (xs = Ns.o[fs]) && void 0 !== xs ? xs : null;
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L651)

```diff
-       if (sI < cI.Wd.HEAD_BYTES) return null;
+       if (xs < Ks.Pd.HEAD_BYTES) return null;
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L655-L656)

```diff
-         eI = cI.Wd.HEAD_BYTES + (0, cI.Ge)(QI);
-       if (WI !== cI.Wd.UPDATE && WI !== cI.Wd.REMOVE || QI > sI || eI + TI > sI) return null;
+         Ys = Ks.Pd.HEAD_BYTES + (0, Ks.Fe)(Bs);
+       if (fs !== Ks.Pd.UPDATE && fs !== Ks.Pd.REMOVE || Bs > xs || Ys + Gs > xs) return null;
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L663)

```diff
-         name: gI(cI.Wd.HEAD_BYTES, QI),
+         name: Xs(Ks.Pd.HEAD_BYTES, Bs),
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L669-L685` → after: `L669-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L669-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L669-L685) · [Before (L669-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L669-L685)

```diff
-       return new zI.b(`event ${II} at ${RI} of ${sI} bytes`)
-     }
-     var KI = sI(8205),
-       rI = sI(421),
-       dI = sI(1498),
-       jI = sI(42384),
-       nI = sI(39962),
-       ZI = sI(2464),
-       LI = sI(44467),
-       CI = sI(2399),
-       FI = sI(39836),
-       iI = sI(42440),
-       mI = sI(42414),
-       VI = sI(42398),
-       DI = sI(44241),
-       BI = sI(3826),
- ... (1 more removed lines; see GitHub link above)
+       return new ws.c(`event ${ss} at ${ds} of ${xs} bytes`)
+     }
+     var Ws = xs(8215),
+       cs = xs(456),
+       Hs = xs(439),
+       vs = xs(42493),
+       Us = xs(39996),
+       Ts = xs(2381),
+       ys = xs(44617),
+       Zs = xs(2304),
+       Cs = xs(39868),
+       As = xs(42533),
+       zs = xs(42521),
+       as = xs(42507),
+       ls = xs(44383),
+       os = xs(3825),
+ ... (1 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L688)

```diff
-       if (!(0, tI.f)(II)) return null;
+       if (!(0, ms.g)(ss)) return null;
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L690)

```diff
-       return (0 | RI) === RI ? RI : null
+       return (0 | ds) === ds ? ds : null
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L694)

```diff
-         this.api = II, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, VI.l)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.rI = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
+         this.api = ss, this.bodyHeading = 0, this.viewHeading = 0, this.defaultPose = (0, as.j)(), this.defaultPoseRead = !1, this.defaultFov = 0, this.baseFov = 0, this.aspect = 1, this.wJ = null, this.entityLive = !1, this.entityFeet = [0, 0, 0], this.entityAim = [0, 0, 0], thi … [truncated]
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L697-L699` → after: `L697-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L697-L699) · [Before (L697-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L697-L699)

```diff
-         this.defaultPoseRead = !1, this.rI = null;
-         const II = this.api.queries.directorView() >= JI.jb.BYTES ? this.api.scratchData(JI.jb.BYTES, "the director's view") : null;
-         null !== II && (this.defaultFov = (0, CI.x)(JI.jb.fov(II, 0)), this.baseFov = (0, CI.x)(JI.jb.baseFov(II, 0)), this.aspect = JI.jb.aspect(II, 0), this.bodyHeading = JI.jb.bodyHeading(II, 0))
+         this.defaultPoseRead = !1, this.wJ = null;
+         const ss = this.api.queries.directorView() >= Ls.wb.BYTES ? this.api.scratchData(Ls.wb.BYTES, "the director's view") : null;
+         null !== ss && (this.defaultFov = (0, Zs.I)(Ls.wb.fov(ss, 0)), this.baseFov = (0, Zs.I)(Ls.wb.baseFov(ss, 0)), this.aspect = Ls.wb.aspect(ss, 0), this.bodyHeading = Ls.wb.bodyHeading(ss, 0))
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L708)

```diff
-         const II = JI.p.localId(this.api.apiView, 0);
+         const ss = Ls.s.localId(this.api.apiView, 0);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L720-L721` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L720-L721) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L720-L721)

```diff
-         const sI = JI.p.localId(this.api.apiView, 0);
-         return RI === sI && sI !== JI.Ec ? this.viewHeading : this.readEntity(II) ? this.entityHeading : null
+         const xs = Ls.s.localId(this.api.apiView, 0);
+         return ds === xs && xs !== Ls.Wc ? this.viewHeading : this.readEntity(ss) ? this.entityHeading : null
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L731` → after: `L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L731) · [Before (L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L731)

```diff
-         return WI < sI - 1e-6 ? WI : null
+         return fs < xs - 1e-6 ? fs : null
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L738` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L738) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L738)

```diff
-         const RI = this.api.queries.directorDefaultPose() >= JI.fb.BYTES ? this.api.scratchData(JI.fb.BYTES, "the director's default pose") : null;
+         const ds = this.api.queries.directorDefaultPose() >= Ls.qb.BYTES ? this.api.scratchData(Ls.qb.BYTES, "the director's default pose") : null;
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L740-L741` → after: `L740-L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L740-L741) · [Before (L740-L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L740-L741)

```diff
-         for (let sI = 0; sI < 3; sI++) II.position[sI] = JI.fb.eye(RI, 0, sI);
-         return II.heading = JI.fb.heading(RI, 0), II.pitch = JI.fb.pitch(RI, 0), II
+         for (let xs = 0; xs < 3; xs++) ss.position[xs] = Ls.qb.eye(ds, 0, xs);
+         return ss.heading = Ls.qb.heading(ds, 0), ss.pitch = Ls.qb.pitch(ds, 0), ss
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L755-L757` → after: `L755-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L755-L757) · [Before (L755-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L755-L757)

```diff
-         if (RI === this.rI) return this.entityLive;
-         this.rI = RI;
-         const sI = this.api.queries.directorEntity(RI) >= JI.hb.BYTES ? this.api.scratchData(JI.hb.BYTES, "the director's entity") : null;
+         if (ds === this.wJ) return this.entityLive;
+         this.wJ = ds;
+         const xs = this.api.queries.directorEntity(ds) >= Ls.tb.BYTES ? this.api.scratchData(Ls.tb.BYTES, "the director's entity") : null;
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L759-L761` → after: `L759-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L759-L761) · [Before (L759-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L759-L761)

```diff
-         for (let TI = 0; TI < 3; TI++) this.entityFeet[TI] = JI.hb.feet(sI, 0, TI), this.entityAim[TI] = this.entityFeet[TI];
-         this.entityAim[1] += JI.hb.eyeHeight(sI, 0), this.entityHeading = JI.hb.heading(sI, 0);
-         const WI = JI.hb.pitch(sI, 0);
+         for (let Gs = 0; Gs < 3; Gs++) this.entityFeet[Gs] = Ls.tb.feet(xs, 0, Gs), this.entityAim[Gs] = this.entityFeet[Gs];
+         this.entityAim[1] += Ls.tb.eyeHeight(xs, 0), this.entityHeading = Ls.tb.heading(xs, 0);
+         const fs = Ls.tb.pitch(xs, 0);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L763)

```diff
-         const QI = JI.hb.lookHeading(sI, 0);
+         const Bs = Ls.tb.lookHeading(xs, 0);
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L780-L782` → after: `L780-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L780-L782) · [Before (L780-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L780-L782)

```diff
-         this.options = II, this.FA = void 0, this.director = void 0, this.latest = UI, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
-           jB: 0,
-           YB: 0
+         this.options = ss, this.mE = void 0, this.director = void 0, this.latest = ks, this.pending = void 0, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.look = {
+           bD: 0,
+           zD: 0
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L791)

```diff
-         }, this.lastAnswer = JI.cb.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.TX = new Int32Array(3 * JI.Ad), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * JI.Ad), this.FA = new YI(II.api), this.director = new mI.e(this … [truncated]
+         }, this.lastAnswer = Ls.ob.None, this.threw = !1, this.lastCallMs = 0, this.answeredPose = !1, this.wL = new Int32Array(3 * Ls.Md), this.centresLen = 0, this.centresUnsent = !1, this.next = new Int32Array(3 * Ls.Md), this.mE = new Qs(ss.api), this.director = new zs.b(this … [truncated]
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L796)

```diff
-           RI = (0, DI.d)(II)
+           ds = (0, ls.c)(ss)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L803` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L803) · [Before (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L803)

```diff
-         const MI = this.answeredPose && 0 === (WI & JI.ib.Held);
+         const rs = this.answeredPose && 0 === (fs & Ls.ub.Held);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L809` → after: `L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L809) · [Before (L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L809)

```diff
-           OI = !this.threw && this.answeredPose && !MI ? this.sendLastPose() : JI.cb.None, this.threw = !0
+           Es = !this.threw && this.answeredPose && !rs ? this.sendLastPose() : Ls.ob.None, this.threw = !0
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L811)

```diff
-         return this.answeredPose = OI !== JI.cb.None, this.holding = this.answeredPose && !MI, null === (eI = (gI = this.options).showFacing) || void 0 === eI || eI.call(gI, this.holding ? this.facing : null), OI
+         return this.answeredPose = Es !== Ls.ob.None, this.holding = this.answeredPose && !rs, null === (Ys = (Xs = this.options).showFacing) || void 0 === Ys || Ys.call(Xs, this.holding ? this.facing : null), Es
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L819` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L819) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L819)

```diff
-           FA: eI
+           mE: Ys
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L822` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L822) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L822)

```diff
-         if (0 !== (WI & JI.ib.Held) || eI.setViewHeading((0, FI.t)(eI.bodyHeading)), void 0 !== this.pending) {
+         if (0 !== (fs & Ls.ub.Held) || Ys.setViewHeading((0, Cs.r)(Ys.bodyHeading)), void 0 !== this.pending) {
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L826` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L826) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L826)

```diff
-         this.readLook((0, BI.h)(RI), (0, BI.h)(sI), WI, (0, BI.h)(QI), (0, BI.h)(TI));
+         this.readLook((0, os.c)(ds), (0, os.c)(xs), fs, (0, os.c)(Bs), (0, os.c)(Gs));
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L828` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L828) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L828)

```diff
-         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !gI) return JI.cb.None;
+         if (this.syncShownSettings(), this.writeCentres(this.director.getLoadingPositions()), this.hidden() || this.screen().show(this.director.getScreenFade(), this.director.getSettings()), !Xs) return Ls.ob.None;
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L830)

```diff
-         return (0, VI.i)(gI.position, MI.position), MI.heading = (0, FI.t)(gI.heading), MI.pitch = (0, FI.g)(gI.pitch), MI.fovRadians = (0, CI.l)(gI.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
+         return (0, as.h)(Xs.position, rs.position), rs.heading = (0, Cs.r)(Xs.heading), rs.pitch = (0, Cs.f)(Xs.pitch), rs.fovRadians = (0, Zs.o)(Xs.fov), this.lastAnswer = this.facingAnswer(), this.sendLastPose()
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L833)

```diff
-         if ("default" === this.director.getSettings().mode) return JI.cb.Pose;
+         if ("default" === this.director.getSettings().mode) return Ls.ob.Pose;
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L836)

```diff
-             return JI.cb.FaceCamera;
+             return Ls.ob.FaceCamera;
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L838` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L838) · [Before (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L838)

```diff
-             return JI.cb.FaceCursor;
+             return Ls.ob.FaceCursor;
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L840)

```diff
-             return JI.cb.FaceMovement
+             return Ls.ob.FaceMovement
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L850` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L850) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L850)

```diff
-         return 0 === this.options.api.queries.directorPose(II[0], II[1], II[2], RI, sI, WI) ? JI.cb.None : this.lastAnswer
+         return 0 === this.options.api.queries.directorPose(ss[0], ss[1], ss[2], ds, xs, fs) ? Ls.ob.None : this.lastAnswer
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L864)

```diff
-         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new mI.e(this.FA), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (II … [truncated]
+         this.engaged && this.screen().clear(), this.engaged = !1, this.holding = !1, this.director = new zs.b(this.mE), this.pending = this.latest, this.shownSettings = null, this.facing = "movement", this.mouseTurns = "view", this.answeredPose = !1, this.threw = !1, null === (ss … [truncated]
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L870` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L870) · [Before (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L870)

```diff
-         const RI = (0, iI.d)(II);
+         const ds = (0, As.e)(ss);
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L875-L876` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L875-L876) · [Before (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L875-L876)

```diff
-           eI = 0 !== (sI & JI.ib.LookPointed);
-         if (null === this.mouseTurns && !eI) return TI.jB = 0, TI.YB = 0, void(TI.pointedAt = void 0);
+           Ys = 0 !== (xs & Ls.ub.LookPointed);
+         if (null === this.mouseTurns && !Ys) return Gs.bD = 0, Gs.zD = 0, void(Gs.pointedAt = void 0);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L880)

```diff
-           FA: MI
+           mE: rs
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L886) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L886)

```diff
-           sI = Math.min(II.length, JI.Ad);
+           xs = Math.min(ss.length, Ls.Md);
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L888)

```diff
-           for (let sI = 0; sI < 3; sI++) RI[3 * WI + sI] = Math.floor(II[WI][sI] / JI.z);
+           for (let xs = 0; xs < 3; xs++) ds[3 * fs + xs] = Math.floor(ss[fs][xs] / Ls.E);
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L893)

```diff
-           TX: RI,
+           wL: ds,
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L902` → after: `L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L902) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L902)

```diff
-         null !== II && (0, JI.yf)(II, 0, this.TX, this.centresLen) && (this.centresUnsent = !1)
+         null !== ss && (0, Ls.Ff)(ss, 0, this.wL, this.centresLen) && (this.centresUnsent = !1)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L906` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L906) · [Before (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L906)

```diff
-         return null !== (II = null === (RI = (sI = this.options).screen) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : GI
+         return null !== (ss = null === (ds = (xs = this.options).screen) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : Ps
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L910` → after: `L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L910) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L910)

```diff
-         return (null !== (II = this.options.isPageHidden) && void 0 !== II ? II : uI)()
+         return (null !== (ss = this.options.isPageHidden) && void 0 !== ss ? ss : ns)()
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L914` → after: `L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L914) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L914)

```diff
-         return null !== (II = null === (RI = (sI = this.options).now) || void 0 === RI ? void 0 : RI.call(sI)) && void 0 !== II ? II : performance.now()
+         return null !== (ss = null === (ds = (xs = this.options).now) || void 0 === ds ? void 0 : ds.call(xs)) && void 0 !== ss ? ss : performance.now()
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L917-L921` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L917-L921) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L917-L921)

```diff
-     var aI = sI(42328),
-       oI = sI(39232);
-     const PI = JI.z * JI.z * JI.z,
-       yI = Math.log2(JI.z),
-       hI = JI.z - 1,
+     var ts = xs(42435),
+       hs = xs(39207);
+     const Ds = Ls.E * Ls.E * Ls.E,
+       sj = Math.log2(Ls.E),
+       jj = Ls.E - 1,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L923)

```diff
-       RR = JI.J.BYTES / 4,
+       xj = Ls.S.BYTES / 4,
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L927` → after: `L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L927) · [Before (L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L927)

```diff
-       return II * JI.z * JI.z + RI * JI.z + sI
+       return ss * Ls.E * Ls.E + ds * Ls.E + xs
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L947` → after: `L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L947) · [Before (L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L947)

```diff
-         this.table = II, this.slot = RI, this.generation = sI, this.epoch = WI, this.Pc = new QR(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = sR, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
+         this.table = ss, this.slot = ds, this.generation = xs, this.epoch = fs, this.YN = new Bj(this), this.writes = null, this.writeCount = 0, this.shownVersion = 0, this.shownCore = -1, this.shownWrites = -1, this.data = fj, this.dataPtr = 0, this.dataBuffer = null, this.dataS … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L954` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L954) · [Before (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L954)

```diff
-           RI = this.layers ??= new Uint16Array(JI.z);
+           ds = this.layers ??= new Uint16Array(Ls.E);
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1011-L1012` → after: `L1011-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1011-L1012) · [Before (L1011-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1011-L1012)

```diff
-       const sI = II[RI * JI.z];
-       for (let WI = 0; WI < JI.z; WI++) {
+       const xs = ss[ds * Ls.E];
+       for (let fs = 0; fs < Ls.E; fs++) {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1014)

```diff
-         for (let RI = 0; RI < JI.z; RI++)
+         for (let ds = 0; ds < Ls.E; ds++)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1029-L1030` → after: `L1029-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030)

```diff
-         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, TI === JI.L.ResetAll) return this.chunks.clear(), void this.epoch++;
-         if (TI !== JI.L.Stored && TI !== JI.L.Unloaded) throw new zI.b(`ChunkSlot flags ${TI}`);
+         if (this.lastKey = -1, this.lastChunk = void 0, this.stamp++, Gs === Ls.T.ResetAll) return this.chunks.clear(), void this.epoch++;
+         if (Gs !== Ls.T.Stored && Gs !== Ls.T.Unloaded) throw new ws.c(`ChunkSlot flags ${Gs}`);
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1033` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1033) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1033)

```diff
-         if (TI === JI.L.Unloaded) return void this.chunks.delete(eI);
+         if (Gs === Ls.T.Unloaded) return void this.chunks.delete(Ys);
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1043-L1044` → after: `L1043-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1043-L1044) · [Before (L1043-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1043-L1044)

```diff
-           RI = JI.p.chunkSlotsPtr(II, 0),
-           sI = JI.p.chunkSlotsLen(II, 0);
+           ds = Ls.s.chunkSlotsPtr(ss, 0),
+           xs = Ls.s.chunkSlotsLen(ss, 0);
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1049-L1050` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1049-L1050) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1049-L1050)

```diff
-           RI = JI.p.walkThroughPtr(II, 0),
-           sI = JI.p.walkThroughLen(II, 0);
+           ds = Ls.s.walkThroughPtr(ss, 0),
+           xs = Ls.s.walkThroughLen(ss, 0);
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1063` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1063) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1063)

```diff
-         II !== this.slotsBuffer && (this.slotsBuffer = II, this.slots = null !== (RI = (0, zI.u)(Uint32Array, II, this.slotsPtr, this.slotsLen * RR, "the chunk directory")) && void 0 !== RI ? RI : MR);
+         ss !== this.slotsBuffer && (this.slotsBuffer = ss, this.slots = null !== (ds = (0, ws.n)(Uint32Array, ss, this.slotsPtr, this.slotsLen * xj, "the chunk directory")) && void 0 !== ds ? ds : rj);
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1069)

```diff
-           return null !== (sI = (0, zI.u)(Uint16Array, II, RI, PI, "a chunk's voxels")) && void 0 !== sI ? sI : sR
+           return null !== (xs = (0, ws.n)(Uint16Array, ss, ds, Ds, "a chunk's voxels")) && void 0 !== xs ? xs : fj
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1071)

```diff
-           if (!(WI instanceof zI.b)) throw WI;
+           if (!(fs instanceof ws.c)) throw fs;
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1077)

```diff
-         return null !== (WI = this.chunks.get((0, oI.d)(II, RI, sI))) && void 0 !== WI ? WI : null
+         return null !== (fs = this.chunks.get((0, hs.d)(ss, ds, xs))) && void 0 !== fs ? fs : null
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1090)

```diff
-         return null !== (WI = gI.written(MI)) && void 0 !== WI ? WI : gI.voxelData()[MI]
+         return null !== (fs = Xs.written(rs)) && void 0 !== fs ? fs : Xs.voxelData()[rs]
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1099` → after: `L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1099) · [Before (L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1099)

```diff
-         return null !== (WI = null === (QI = this.chunks.get((0, oI.d)(II, RI, sI))) || void 0 === QI ? void 0 : QI.hJ) && void 0 !== WI ? WI : null
+         return null !== (fs = null === (Bs = this.chunks.get((0, hs.d)(ss, ds, xs))) || void 0 === Bs ? void 0 : Bs.Gw) && void 0 !== fs ? fs : null
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1102)

```diff
-         const MI = JI.z;
+         const rs = Ls.E;
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1116)

```diff
-                 kI = qI.Nz,
+                 ps = Vs.dK,
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1137` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1137) · [Before (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1137)

```diff
-         (0, aI.c)(((II, RI, sI) => {
+         (0, ts.b)(((ss, ds, xs) => {
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1139` → after: `L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1139) · [Before (L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1139)

```diff
-           return null !== (WI = this.chunks.get((0, oI.d)(II, RI, sI))) && void 0 !== WI ? WI : null
+           return null !== (fs = this.chunks.get((0, hs.d)(ss, ds, xs))) && void 0 !== fs ? fs : null
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1158` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1158) · [Before (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1158)

```diff
-         II !== this.walkBuffer && (this.walkBuffer = II, this.walk = null !== (RI = (0, zI.u)(Uint32Array, II, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== RI ? RI : MR);
+         ss !== this.walkBuffer && (this.walkBuffer = ss, this.walk = null !== (ds = (0, ws.n)(Uint32Array, ss, this.walkPtr, this.walkLen, "the walk-through bits")) && void 0 !== ds ? ds : rj);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1167-L1176` → after: `L1167-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1167-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1167-L1177) · [Before (L1167-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1167-L1176)

```diff
-     var AR = sI(41709),
-       cR = sI(40977),
-       zR = sI(41391),
-       JR = sI(39498),
-       qR = sI(39809),
-       XR = sI(36537),
-       wR = sI(42335),
-       ER = sI(42343),
-       kR = sI(237);
-     const bR = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", … [truncated]
+     var Nj = xs(41790),
+       Kj = xs(41050),
+       wj = xs(41462),
+       Lj = xs(39542),
+       Vj = xs(39850),
+       Fj = xs(36595),
+       ij = xs(42440),
+       Oj = xs(42442),
+       pj = xs(39540),
+       uj = xs(856);
+     const gj = ["ambient", "cars", "crowd", "customGame_horror", "dig", "fire", "fishing", "gameStart", "gunMisc", "gunPistol", "gunRifle", "gunSemiAutomatic", "gunShotgun", "gunSubmachineGun", "liquid", "mobBear", "mobCat", "mobCow", "mobCrone", "mobDeer", "mobDog", "mobFennec", … [truncated]
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1595` → after: `L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1598) · [Before (L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1595)

```diff
-         ["thunderRain", 3],
+         ["thunderRain", 53],
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1662-L1689` → after: `L1669-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1669-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1669-L1697) · [Before (L1662-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1662-L1689)

```diff
-         [219, 2],
-         [221, 3],
-         [224, 3],
-         [227, 4],
-         [284, 4],
-         [289, 5],
-         [295, 5],
-         [300, 4],
-         [304, 8],
-         [319, 5],
-         [324, 8],
-         [332, 4],
-         [344, 4],
-         [354, 4],
-         [358, 5],
-         [363, 4],
- ... (12 more removed lines; see GitHub link above)
+         [221, 2],
+         [223, 3],
+         [226, 3],
+         [229, 4],
+         [286, 4],
+         [291, 5],
+         [297, 5],
+         [302, 4],
+         [306, 8],
+         [321, 5],
+         [326, 8],
+         [334, 4],
+         [346, 4],
+         [356, 4],
+         [360, 5],
+         [365, 4],
+ ... (13 more added lines; see GitHub link above)
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1691-L1697` → after: `L1699-L1705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1699-L1705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1699-L1705) · [Before (L1691-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1691-L1697)

```diff
-     var rR = sI(39450),
-       dR = sI(39464),
-       jR = sI(4371),
-       nR = sI(39494),
-       ZR = sI(42191),
-       LR = sI(39461),
-       CR = sI(299);
+     var Hj = xs(39493),
+       vj = xs(39512),
+       Uj = xs(4348),
+       Tj = xs(39538),
+       yj = xs(42284),
+       Zj = xs(39508),
+       Cj = xs(883);
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1700` → after: `L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1708) · [Before (L1700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1700)

```diff
-         let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : CR.e;
+         let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Cj.d;
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1743` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1751) · [Before (L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1743)

```diff
-     var iR = sI(44345);
+     var zj = xs(44507);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1765` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1773) · [Before (L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1765)

```diff
-       return 1 === sI ? RI : RI + Math.floor(WI() * sI)
+       return 1 === xs ? ds : ds + Math.floor(fs() * xs)
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1798` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1806) · [Before (L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1798)

```diff
-       YR = kR.i.gw * kR.i.playerEyeToHeightRatio,
+       kj = uj.e.gV * uj.e.playerEyeToHeightRatio,
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1827` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1835) · [Before (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1827)

```diff
-         this.createHowl = II, this.listener = RI, this.now = sI, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
+         this.createHowl = ss, this.listener = ds, this.now = xs, this.errors = 0, this.howls = new Map, this.live = new Map, this.core = new Map, this.level = 1, this.master = 1, this.pose = new Float64Array(9), this.nextPose = new Float64Array(9), this.posed = !1, this.underwate … [truncated]
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1837-L1838` → after: `L1845-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1845-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1845-L1846) · [Before (L1837-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1837-L1838)

```diff
-             const OI = 0 !== (QI & JI.Ld.Loop);
-             (0, jR.w)("audio") && SR[WI].startsWith("water") && (0, jR.o)("audio", `water: play ${SR[WI]} volume ${eI.toFixed(2)}${OI?" loop":""}${QI&JI.Ld.TwoD?"":" spatial (not the local player's)"}`), QI & JI.Ld.TwoD ? this.start(WI, !1, eI, TI, gI, OI, DR(WI)) : this.startSpa … [truncated]
+             const Es = 0 !== (Bs & Ls.Wd.Loop);
+             (0, Uj.p)("audio") && Rj[fs].startsWith("water") && (0, Uj.k)("audio", `water: play ${Rj[fs]} volume ${Ys.toFixed(2)}${Es?" loop":""}${Bs&Ls.Wd.TwoD?"":" spatial (not the local player's)"}`), Bs & Ls.Wd.TwoD ? this.start(fs, !1, Ys, Gs, Xs, Es, oj(fs)) : this.startSpa … [truncated]
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1854` → after: `L1862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1862) · [Before (L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1854)

```diff
-             void 0 !== QI && this.fade(QI, RI, sI, 0 !== (WI & JI.Kd.StopAfter))
+             void 0 !== Bs && this.fade(Bs, ds, xs, 0 !== (fs & Ls.Vd.StopAfter))
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1876` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1884) · [Before (L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1876)

```diff
-           if (dR.b.has(bR[HR[II]])) continue;
+           if (vj.e.has(gj[Sj[ss]])) continue;
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1900` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1908) · [Before (L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1900)

```diff
-         if (II < JI.n.PlaySound || II > JI.n.SoundReset) return !1;
+         if (ss < Ls.m.PlaySound || ss > Ls.m.SoundReset) return !1;
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1902` → after: `L1910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1910) · [Before (L1902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1902)

```diff
-           return (0, JI.Ud)(II, RI, sI, WI, this.handlers)
+           return (0, Ls.ee)(ss, ds, xs, fs, this.handlers)
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1908` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1916) · [Before (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1908)

```diff
-         const RI = 0 !== JI.q.underwater(II, 0);
+         const ds = 0 !== Ls.u.underwater(ss, 0);
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1910` → after: `L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1918) · [Before (L1910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1910)

```diff
-         const sI = 0 !== JI.q.waterNear(II, 0);
+         const xs = 0 !== Ls.u.waterNear(ss, 0);
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1912` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1920) · [Before (L1912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1912)

```diff
-           for (const II of BR([ZR.b])) {
+           for (const ss of mj(yj.d)) {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1920` → after: `L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1928) · [Before (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1920)

```diff
-         for (let eI = 0; eI < 3; eI++) WI[2 - eI] = JI.q.listener(II, 0, eI), WI[5 - eI] = JI.q.forward(II, 0, eI), WI[8 - eI] = JI.q.up(II, 0, eI);
+         for (let Ys = 0; Ys < 3; Ys++) fs[2 - Ys] = Ls.u.listener(ss, 0, Ys), fs[5 - Ys] = Ls.u.forward(ss, 0, Ys), fs[8 - Ys] = Ls.u.up(ss, 0, Ys);
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1934` → after: `L1942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1942) · [Before (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1934)

```diff
-         if (null === gI) return iR.d;
+         if (null === Xs) return zj.c;
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1936` → after: `L1944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1944) · [Before (L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1936)

```diff
-           OI = gI[1] > 1 ? gI : null;
+           Es = Xs[1] > 1 ? Xs : null;
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1947` → after: `L1955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1955) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1947)

```diff
-         if (!Number.isFinite(lI) || !Number.isFinite(AI) || !Number.isFinite(cI)) return iR.d;
+         if (!Number.isFinite(qs) || !Number.isFinite(Ns) || !Number.isFinite(Ks)) return zj.c;
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1953` → after: `L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1961) · [Before (L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1953)

```diff
-           if (zI = II * II + RI * RI + sI * sI, zI > QI * QI) return iR.d
+           if (ws = ss * ss + ds * ds + xs * xs, ws > Bs * Bs) return zj.c
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1956` → after: `L1964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1964) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1956)

```diff
-         return JI ? this.gameSound(JI.howl, JI.id, !0) : iR.d
+         return Ls ? this.gameSound(Ls.howl, Ls.id, !0) : zj.c
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1986` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1994) · [Before (L1986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1986)

```diff
-             const gI = this.level > 0 ? sI / this.level : sI > 0 && null !== (TI = null === (eI = this.live.get(RI)) || void 0 === eI ? void 0 : eI.rel) && void 0 !== TI ? TI : 0;
+             const Xs = this.level > 0 ? xs / this.level : xs > 0 && null !== (Gs = null === (Ys = this.live.get(ds)) || void 0 === Ys ? void 0 : Ys.rel) && void 0 !== Gs ? Gs : 0;
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1992` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2000) · [Before (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1992)

```diff
-               return II > 0 && II < 1 / 0 ? II : 1
+               return ss > 0 && ss < 1 / 0 ? ss : 1
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1997` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2005) · [Before (L1997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1997)

```diff
-             return (null !== (II = null === (sI = this.live.get(RI)) || void 0 === sI ? void 0 : sI.rel) && void 0 !== II ? II : 0) * this.level
+             return (null !== (ss = null === (xs = this.live.get(ds)) || void 0 === xs ? void 0 : xs.rel) && void 0 !== ss ? ss : 0) * this.level
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2001` → after: `L2009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2009) · [Before (L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2001)

```diff
-             return null !== (II = null === (sI = this.live.get(RI)) || void 0 === sI ? void 0 : sI.rel) && void 0 !== II ? II : 0
+             return null !== (ss = null === (xs = this.live.get(ds)) || void 0 === xs ? void 0 : xs.rel) && void 0 !== ss ? ss : 0
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2017` → after: `L2025-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2025-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2025-L2026) · [Before (L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2017)

```diff
-           setPosition: QI => (sI && this.live.has(RI) && Number.isFinite(QI[0] + QI[1] + QI[2]) && II.pos(QI[2], QI[1], QI[0], RI), WI)
+           setPosition: Bs => (xs && this.live.has(ds) && Number.isFinite(Bs[0] + Bs[1] + Bs[2]) && ss.pos(Bs[2], Bs[1], Bs[0], ds), fs),
+           setMuffle: xs => (this.live.has(ds) && this.listener.muffleSound(ss, ds, xs), fs)
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2036` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2045) · [Before (L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2036)

```diff
-         }, zI.id), AI.pos(gI, eI, TI, zI.id), !QI && this.posed && (0, nR.i)() && (0, nR.f)(bR[HR[II]], SR[II], TI - this.pose[2], gI - this.pose[0]), zI
+         }, ws.id), Ns.pos(Xs, Ys, Gs, ws.id), !Bs && this.posed && (0, Tj.f)() && (0, Tj.e)(gj[Sj[ss]], Rj[ss], Gs - this.pose[2], Xs - this.pose[0]), ws
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2056` → after: `L2065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2065) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2056)

```diff
-         const OI = MI.play(rR.c),
+         const Es = rs.play(Hj.d),
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2115` → after: `L2124-L2125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2124-L2125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2124-L2125) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2115)

```diff
-           MI = 0 === gI || eI === QI.gain;
+           rs = "loaded" !== Gs.state() || Gs._playLock,
+           Es = 0 === Xs || Ys === Bs.gain || rs && Gs._queue.some((ss => "fade" === ss.event));
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2142-L2143` → after: `L2152-L2153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2152-L2153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2152-L2153) · [Before (L2142-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2142-L2143)

```diff
-     var yR = sI(44225),
-       hR = sI(42345);
+     var jd = xs(44361),
+       dd = xs(42446);
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2146` → after: `L2156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2156) · [Before (L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2146)

```diff
-         this.key = II, this.model = RI, this.host = WI, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.wMI = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = v … [truncated]
+         this.key = ss, this.model = ds, this.host = fs, this.capacity = void 0, this.records = void 0, this.origin = [0, 0, 0], this.count = 0, this.CXs = Number.NaN, this.sentOrigin = [Number.NaN, Number.NaN, Number.NaN], this.dirtyList = [], this.isDirty = void 0, this.tail = v … [truncated]
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L2152` → after: `L2162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R2162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/2065de40c73cdbf33005d24ce33085d6f4154a13...build/preprod.bloxd.io/d74n7s.47e0d8cb#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/d74n7s.47e0d8cb/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2162) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/2065de40c73cdbf33005d24ce33085d6f4154a13/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L2152)

```diff
-         !this.pJ && II >= 0 && II < this.capacity && II < JI.Zb.Max && this.YJ(II, II + 1)
+         !this.UK && ss >= 0 && ss < this.capacity && ss < Ls.kc.Max && this.hK(ss, ss + 1)
```
