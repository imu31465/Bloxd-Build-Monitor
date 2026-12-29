# Changed — Bundle Modifications Report (Part 122 / 140)

- **Updated at**: `2026-12-30T00:22 JST`
- **Part**: `122 / 140` (**397** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 121](part-121.md) · [Part 123 →](part-123.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (163 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d)

#### 75. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1675-L1676` → after: `L1675-L1676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1675-L1676) · [Before (L1675-L1676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1675-L1676)

```diff
-               Tk = void 0 === kk.part ? "" : ` part ${kk.part.index}`;
-             if (console.warn(`Session replay ${kk.kind} segment ${kk.sequence}${Tk} upload failed:`, Xk), Xk instanceof ke.b && (403 === Xk.status && (ek = null, void 0 !== kk.part && this.targets.expire(kk.kind, kk.sequence, kk.part.index)), ++Ck >= this.options.maxAttempts)) re … [truncated]
+               kh = void 0 === hh.part ? "" : ` part ${hh.part.index}`;
+             if (console.warn(`Session replay ${hh.kind} segment ${hh.sequence}${kh} upload failed:`, xh), xh instanceof uh.b && (403 === xh.status && (bh = null, void 0 !== hh.part && this.targets.expire(hh.kind, hh.sequence, hh.part.index)), ++Bh >= this.options.maxAttempts)) re … [truncated]
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1694` → after: `L1694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1694) · [Before (L1694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1694)

```diff
-           return "rejected" in Ck ? Ck : {
+           return "rejected" in Bh ? Bh : {
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1717` → after: `L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1717) · [Before (L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1717)

```diff
-         return "rejected" in Sk ? Sk : {
+         return "rejected" in Vh ? Vh : {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1835` → after: `L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1835) · [Before (L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1835)

```diff
-           }, null !== (Xk = kk.completeUntilIndex) && void 0 !== Xk ? Xk : 0)
+           }, null !== (xh = hh.completeUntilIndex) && void 0 !== xh ? xh : 0)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1863-L1865` → after: `L1863-L1865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1863-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1863-L1865) · [Before (L1863-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1863-L1865)

```diff
-     var De = Ck(8018),
-       Ee = Ck(8006),
-       se = Ck(7983);
+     var qb = Bh(7773),
+       zb = Bh(7760),
+       cb = Bh(7736);
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1869` → after: `L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1869) · [Before (L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1869)

```diff
-       maxBytes: (te = 64, We = fk.n, 9 + te * ze(We))
+       maxBytes: (jb = 64, eb = Lh.j, 9 + jb * Fb(eb))
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1884` → after: `L1884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1884) · [Before (L1884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1884)

```diff
-             void 0 === kk.noVideo ? this.attachToCanvas(kk) : (0, Ee.q)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = kk.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === hh.noVideo ? this.attachToCanvas(hh) : (0, zb.k)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = hh.noVideo, this.setVideoStatus("unsupported", null))
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1916` → after: `L1916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1916) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1916)

```diff
-           console.warn(`Session replay couldn't start its ${Xk}; recording DOM and events without it.`, Sk), this.videoUnavailable(`${Xk} couldn't start: ${Sk instanceof Error?Sk.message:String(Sk)}`)
+           console.warn(`Session replay couldn't start its ${xh}; recording DOM and events without it.`, Vh), this.videoUnavailable(`${xh} couldn't start: ${Vh instanceof Error?Vh.message:String(Vh)}`)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1930)

```diff
-         this.beginCapture(Tk, Vk), this.joiner = Gk, this.deps.debug.joiner = null !== (Ck = null === Gk || void 0 === Gk ? void 0 : Gk.stats) && void 0 !== Ck ? Ck : null;
+         this.beginCapture(kh, Rh), this.joiner = Zh, this.deps.debug.joiner = null !== (Bh = null === Zh || void 0 === Zh ? void 0 : Zh.stats) && void 0 !== Bh ? Bh : null;
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1932` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1932) · [Before (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1932)

```diff
-           dk = (0, sk.b)();
+           oh = (0, ch.d)();
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1946` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1946) · [Before (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1946)

```diff
-           journalRecordingId: null !== (Xk = null === (Sk = this.deps.journal) || void 0 === Sk ? void 0 : Sk.recordingId) && void 0 !== Xk ? Xk : null
+           journalRecordingId: null !== (xh = null === (Vh = this.deps.journal) || void 0 === Vh ? void 0 : Vh.recordingId) && void 0 !== xh ? xh : null
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1994` → after: `L1994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1994) · [Before (L1994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L1994)

```diff
-           console.error("Session replay video worker error.", ek.message), this.worker === kk && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${ek.message||"it didn't load"}`))
+           console.error("Session replay video worker error.", bh.message), this.worker === hh && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${bh.message||"it didn't load"}`))
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2028)

```diff
-               atMs: (0, ak.c)(),
+               atMs: (0, dh.b)(),
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2032` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2032) · [Before (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2032)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${kk.level} (${kk.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${hh.level} (${hh.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2043` → after: `L2043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2043) · [Before (L2043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2043)

```diff
-         (0, Ee.q)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = ek, "stopped_error" === kk && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(kk, ek))
+         (0, zb.k)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = bh, "stopped_error" === hh && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(hh, bh))
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2046` → after: `L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2046) · [Before (L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2046)

```diff
-         this.videoStatus = kk, (0, Ee.q)(kk) || (0, De.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, se.o)(kk, ek)
+         this.videoStatus = hh, (0, zb.k)(hh) || (0, qb.k)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, cb.n)(hh, bh)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2051` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2051) · [Before (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2051)

```diff
-         console.warn(`Session replay stats: ${ek} fps encoded, ${kk.encodeWidth}x${kk.encodeHeight} ${kk.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${bh} fps encoded, ${hh.encodeWidth}x${hh.encodeHeight} ${hh.hardwareAcceleration}`)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2054` → after: `L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2054) · [Before (L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2054)

```diff
-         (0, Ee.q)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, zb.k)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2071` → after: `L2071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2071) · [Before (L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2071)

```diff
-     const Oe = 3 * rk.d / 4,
+     const rb = 3 * Sh.c / 4,
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2077` → after: `L2077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2077) · [Before (L2077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2077)

```diff
-     var Ne = Ck(43536);
+     var Ab = Bh(43258);
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2080` → after: `L2080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2080) · [Before (L2080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2080)

```diff
-         maxBytes: fk.n
+         maxBytes: Lh.j
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2099` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2099) · [Before (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2099)

```diff
-         const Tk = Ck.byteLength <= Be.maxBytes ? Ck : Xk;
+         const kh = Bh.byteLength <= Mb.maxBytes ? Bh : xh;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2109` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2109) · [Before (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2109)

```diff
-         if (this.stopped || null === Ck || Ck.atMs <= (null !== (kk = null === (ek = this.queued) || void 0 === ek ? void 0 : ek.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
+         if (this.stopped || null === Bh || Bh.atMs <= (null !== (hh = null === (bh = this.queued) || void 0 === bh ? void 0 : bh.atMs) && void 0 !== hh ? hh : -1 / 0)) return;
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2139)

```diff
-         if (this.stopped || null === Sk || Sk.atMs <= (null !== (kk = null === (ek = this.manifest.contents.still) || void 0 === ek ? void 0 : ek.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
+         if (this.stopped || null === Vh || Vh.atMs <= (null !== (hh = null === (bh = this.manifest.contents.still) || void 0 === bh ? void 0 : bh.atMs) && void 0 !== hh ? hh : -1 / 0)) return;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2142` → after: `L2142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2142) · [Before (L2142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2142)

```diff
-         const wk = null !== (Xk = null === Tk || void 0 === Tk ? void 0 : Tk.sequence) && void 0 !== Xk ? Xk : this.nextSequence,
+         const Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.sequence) && void 0 !== xh ? xh : this.nextSequence,
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2154` → after: `L2154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2154) · [Before (L2154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2154)

```diff
-         }, ek, Fe, this.keepalive)) && void 0 !== Ck ? Ck : null;
+         }, bh, Eb, this.keepalive)) && void 0 !== Bh ? Bh : null;
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2159` → after: `L2159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2159) · [Before (L2159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2159)

```diff
-         } = (0, Ne.i)(kk, ek, Fe);
+         } = (0, Ab.j)(hh, bh, Eb);
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2173-L2178` → after: `L2173-L2178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2173-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2173-L2178) · [Before (L2173-L2178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2173-L2178)

```diff
-     var eC = Ck(7996),
-       CC = Ck(43539),
-       XC = Ck(43545),
-       SC = Ck(43564),
-       oC = Ck(10442),
-       TC = Ck(10447);
+     var hB = Bh(7748),
+       bB = Bh(43261),
+       BB = Bh(43263),
+       xB = Bh(43282),
+       VB = Bh(10174),
+       kB = Bh(10179);
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2185` → after: `L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2185) · [Before (L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2185)

```diff
-         this.writer = new oC.b((0, ak.c)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new VB.d((0, dh.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2188-L2189` → after: `L2188-L2189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2188-L2189) · [Before (L2188-L2189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2188-L2189)

```diff
-         null !== kk && (this.setActionBits(kk.getActionBits(), (0, ak.c)()), this.setPointerLocked(kk.isPointerLocked(), (0, ak.c)()), this.unsubscribers.push(kk.onKey(((kk, ek, Xk, Sk, Tk, wk) => {
-           const ik = (0, TC.g)(kk);
+         null !== hh && (this.setActionBits(hh.getActionBits(), (0, dh.b)()), this.setPointerLocked(hh.isPointerLocked(), (0, dh.b)()), this.unsubscribers.push(hh.onKey(((hh, bh, xh, Vh, kh, Oh) => {
+           const vh = (0, kB.f)(hh);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2195-L2197` → after: `L2195-L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2195-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2197) · [Before (L2195-L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2195-L2197)

```diff
-         })))), this.unsubscribers.push((0, Pe.kb)((() => {
-           const kk = (0, Pe.i)();
-           this.writer.writeFrame((0, ak.c)() - kk, kk), this.framesSinceFpsSample++, ek()
+         })))), this.unsubscribers.push((0, fb.Cb)((() => {
+           const hh = (0, fb.j)();
+           this.writer.writeFrame((0, dh.b)() - hh, hh), this.framesSinceFpsSample++, bh()
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2201)

```diff
-         this.writer.writeState((0, ak.c)(), {
+         this.writer.writeState((0, dh.b)(), {
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2214` → after: `L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2214) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2214)

```diff
-         this.writer.writeEvent((0, ak.c)(), kk)
+         this.writer.writeEvent((0, dh.b)(), hh)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2230` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2230) · [Before (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2230)

```diff
-           ek = (0, ak.c)(),
+           bh = (0, dh.b)(),
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2249` → after: `L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2249) · [Before (L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2249)

```diff
-     var GC = Ck(43567);
+     var ZB = Bh(43286);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2254` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2254) · [Before (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2254)

```diff
-         const Xk = ek.dryRun ? null : null !== (Ck = kk.partJoiner) && void 0 !== Ck ? Ck : null,
+         const xh = bh.dryRun ? null : null !== (Bh = hh.partJoiner) && void 0 !== Bh ? Bh : null,
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2256` → after: `L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2256) · [Before (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2256)

```diff
-           wk = ek.dryRun ? new Ne.d : new Ne.f((0, bk.b)().segmentUploadUrl, {
+           Oh = bh.dryRun ? new Ab.e : new Ab.f((0, Jh.b)().segmentUploadUrl, {
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2265-L2268` → after: `L2265-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2265-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268) · [Before (L2265-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2265-L2268)

```diff
-               maxFps: null !== (ek = mk("replayMaxFps")) && void 0 !== ek ? ek : wk.maxFps,
-               maxMacroblocks: null !== (Ck = mk("replayMaxMacroblocks")) && void 0 !== Ck ? Ck : wk.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (Xk = mk("replayCaptureBudgetMs")) && void 0 !== Xk ? Xk : wk.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (Sk = mk("replayCaptureCostFloorMs")) && void 0 !== Sk ? Sk : wk.captureFrameCostFloorMs,
+               maxFps: null !== (bh = Ph("replayMaxFps")) && void 0 !== bh ? bh : Oh.maxFps,
+               maxMacroblocks: null !== (Bh = Ph("replayMaxMacroblocks")) && void 0 !== Bh ? Bh : Oh.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (xh = Ph("replayCaptureBudgetMs")) && void 0 !== xh ? xh : Oh.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (Vh = Ph("replayCaptureCostFloorMs")) && void 0 !== Vh ? Vh : Oh.captureFrameCostFloorMs,
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282-L2283` → after: `L2282-L2283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283) · [Before (L2282-L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2282-L2283)

```diff
-         const dk = (0, Ee.e)(ik);
-         this.videoConfig = ik && (0, Ee.m)(ik), (0, De.k)((0, Ee.q)(dk) ? "video" : "dom_only", kk), this.manifest = new hk(kk.recordingId, kk.uploadToken, !ek.dryRun, {
+         const oh = (0, zb.d)(vh);
+         this.videoConfig = vh && (0, zb.i)(vh), (0, qb.k)((0, zb.k)(oh) ? "video" : "dom_only", hh), this.manifest = new sh(hh.recordingId, hh.uploadToken, !bh.dryRun, {
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2296` → after: `L2296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2296) · [Before (L2296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2296)

```diff
-             if ("videoSegments" === ek) null === (Xk = this.video.uploads) || void 0 === Xk || Xk.listed(Ck.sequence, null !== (Sk = Ck.parts) && void 0 !== Sk ? Sk : null);
+             if ("videoSegments" === bh) null === (xh = this.video.uploads) || void 0 === xh || xh.listed(Bh.sequence, null !== (Vh = Bh.parts) && void 0 !== Vh ? Vh : null);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2305` → after: `L2305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2305) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2305)

```diff
-         }), !ek.dryRun && SC.e.supported && (this.journal = new Te(new SC.e, kk, this.manifest.contents, (0, bk.b)())), this.debug = function() {
+         }), !bh.dryRun && xB.c.supported && (this.journal = new kb(new xB.c, hh, this.manifest.contents, (0, Jh.b)())), this.debug = function() {
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2325` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2325) · [Before (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2325)

```diff
-             this.debug.uploadedBytesByKind[kk.kind] = (null !== (Ck = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== Ck ? Ck : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, ek, kk.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[hh.kind] = (null !== (Bh = this.debug.uploadedBytesByKind[hh.kind]) && void 0 !== Bh ? Bh : 0) + hh.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(hh.meta, bh, hh.bytes), this.pageExi … [truncated]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2329)

```diff
-             if (console.warn(`Session replay dropped a ${kk.kind} segment: ${ek}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Xk = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${hh.kind} segment: ${bh}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === hh.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (xh = this.video.uplo … [truncated]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2340` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2340) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2340)

```diff
-             this.stop(`uploads refused: ${kk}`)
+             this.stop(`uploads refused: ${hh}`)
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2376` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2376) · [Before (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2376)

```diff
-             logStats: !0 === Wk.f.getItem("replayLogStats")
+             logStats: !0 === eh.e.getItem("replayLogStats")
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2384` → after: `L2384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2384) · [Before (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2384)

```diff
-           const ek = null !== (kk = (0, Hk.f)() ? tk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : Wk.f.getItem("replayPostHogHost");
+           const bh = null !== (hh = (0, Gh.e)() ? jh.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== hh ? hh : eh.e.getItem("replayPostHogHost");
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2390` → after: `L2390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2390) · [Before (L2390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2390)

```diff
-         if (this.ownFpsMonitor = null === uk ? new GC.c({
+         if (this.ownFpsMonitor = null === Wh ? new ZB.e({
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2397` → after: `L2397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2397) · [Before (L2397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2397)

```diff
-           }) : null, Gk.k.subscribe("sessionReplayLowFps", (kk => {
+           }) : null, Zh.i.subscribe("sessionReplayLowFps", (hh => {
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2402` → after: `L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2402) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2402)

```diff
-           })), Gk.k.subscribe("sessionReplayStayProgress", (kk => {
+           })), Zh.i.subscribe("sessionReplayStayProgress", (hh => {
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2404` → after: `L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2404) · [Before (L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2404)

```diff
-           })), Gk.k.subscribe("sessionReplayGameQuit", (kk => {
+           })), Zh.i.subscribe("sessionReplayGameQuit", (hh => {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2410` → after: `L2410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2410) · [Before (L2410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2410)

```diff
-           })), null !== ek.currentGame && (this.listStay(ek.currentGame), Gk.k.Xd("sessionReplayStayOpened", ek.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== uk) {
+           })), null !== bh.currentGame && (this.listStay(bh.currentGame), Zh.i.OW("sessionReplayStayOpened", bh.currentGame.gameNameWithVariation)), this.start(hh.expiresAtMs), this.dom = null, null !== Wh) {
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2415` → after: `L2415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2415) · [Before (L2415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2415)

```diff
-           this.dom = Ck, (0, se.c)({
+           this.dom = Bh, (0, cb.b)({
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2429` → after: `L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2429) · [Before (L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2429)

```diff
-         return null !== (kk = null === (ek = this.videoConfig) || void 0 === ek ? void 0 : ek.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
+         return null !== (hh = null === (bh = this.videoConfig) || void 0 === bh ? void 0 : bh.manifestIntervalMs) && void 0 !== hh ? hh : 3e4
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2439` → after: `L2439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2439) · [Before (L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2439)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === ek ? Ck : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === bh ? Bh : {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2447` → after: `L2447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2447) · [Before (L2447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2447)

```diff
-         }), this.flushTelemetry(), this.listStay(kk), Gk.k.Xd("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(hh), Zh.i.OW("sessionReplayStayOpened", hh.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2472` → after: `L2472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2472) · [Before (L2472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2472)

```diff
-         }), (0, wk.C)(this.recording));
+         }), (0, Oh.r)(this.recording));
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2474` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2474) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2474)

```diff
-           (0, CC.d)(kk) && this.manifest.flagCurrentGame("hadError")
+           (0, bB.c)(hh) && this.manifest.flagCurrentGame("hadError")
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         (0, Ee.i)((() => {
+         (0, zb.h)((() => {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2480` → after: `L2480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2480) · [Before (L2480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2480)

```diff
-         }), ek), null !== this.journal && (0, eC.b)(ek)
+         }), bh), null !== this.journal && (0, hB.d)(bh)
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2485` → after: `L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2485) · [Before (L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2485)

```diff
-           console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${hh}`), this.debug.stoppedReason = hh, this.lifetime.abort();
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2487` → after: `L2487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2487) · [Before (L2487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2487)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, se.s)(), this.telemetry.stop(), this.flushTelemetry(), null === (ek = this.dom) || void 0 === ek || ek.cut(), null === (Ck = this.dom) || void 0 === Ck || Ck.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, cb.q)(), this.telemetry.stop(), this.flushTelemetry(), null === (bh = this.dom) || void 0 === bh || bh.cut(), null === (Bh = this.dom) || void 0 === Bh || Bh.close(), this.video.endVideo(), this … [truncated]
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2496` → after: `L2496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2496) · [Before (L2496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2496)

```diff
-         } = this.video.canvasWatch, Sk = (0, ik.g)();
+         } = this.video.canvasWatch, Vh = (0, vh.f)();
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-           canvas: null !== (kk = Ck.backing) && void 0 !== kk ? kk : Ck.canvas,
+           canvas: null !== (hh = Bh.backing) && void 0 !== hh ? hh : Bh.canvas,
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2561` → after: `L2561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2561) · [Before (L2561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2561)

```diff
-   40078: (kk, ek, Ck) => {
+   39741: (hh, bh, Bh) => {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2563` → after: `L2563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2563) · [Before (L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2563)

```diff
-       b: () => Xk,
+       c: () => xh,
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2567` → after: `L2567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2567) · [Before (L2567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2567)

```diff
-       n: () => wk
+       l: () => Oh
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2575` → after: `L2575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2575) · [Before (L2575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2575)

```diff
-   40075: (kk, ek, Ck) => {
+   39739: (hh, bh, Bh) => {
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2577-L2579` → after: `L2577-L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2577-L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2577-L2578) · [Before (L2577-L2579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2577-L2579)

```diff
-       c: () => Tk,
-       e: () => Gk,
-       h: () => Sk,
+       b: () => kh,
+       f: () => Zh,
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583-L2584` → after: `L2582-L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2582-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2582-L2584) · [Before (L2583-L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2583-L2584)

```diff
-       q: () => Vk,
-       t: () => dk
+       p: () => nh,
+       r: () => Rh,
+       s: () => oh
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2586` → after: `L2586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2586) · [Before (L2586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2586)

```diff
-     var Xk = Ck(40078);
+     var xh = Bh(39741);
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2591` → after: `L2591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2591) · [Before (L2591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2591)

```diff
-       Gk = Xk.b,
+       Zh = xh.c,
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2599)

```diff
-   10442: (kk, ek, Ck) => {
+   10174: (hh, bh, Bh) => {
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2601-L2602` → after: `L2601-L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602) · [Before (L2601-L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2601-L2602)

```diff
-       b: () => fk,
-       e: () => Zk
+       d: () => Lh,
+       h: () => ph
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2604` → after: `L2604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2604) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2604)

```diff
-     var Xk = Ck(10447);
+     var xh = Bh(10179);
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2650` → after: `L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2650) · [Before (L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2650)

```diff
-         Ck.setUint8(Xk, Vk), Ck.setUint32(Xk + 1, this.timeUnits(kk), !0), Ck.setUint16(Xk + 5, nk(ek.backingWidth), !0), Ck.setUint16(Xk + 7, nk(ek.backingHeight), !0), Ck.setUint16(Xk + 9, nk(ek.cssWidth), !0), Ck.setUint16(Xk + 11, nk(ek.cssHeight), !0), Ck.setUint16(Xk + 13,  … [truncated]
+         Bh.setUint8(xh, Rh), Bh.setUint32(xh + 1, this.timeUnits(hh), !0), Bh.setUint16(xh + 5, Qh(bh.backingWidth), !0), Bh.setUint16(xh + 7, Qh(bh.backingHeight), !0), Bh.setUint16(xh + 9, Qh(bh.cssWidth), !0), Bh.setUint16(xh + 11, Qh(bh.cssHeight), !0), Bh.setUint16(xh + 13,  … [truncated]
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2665) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2665)

```diff
-         this.view.setUint8(Tk, uk), this.view.setUint32(Tk + 1, this.timeUnits(kk), !0), this.view.setUint8(Tk + 5, ek), this.view.setUint8(Tk + 6, (Ck ? ck : 0) | (Xk ? Ak : 0) | (Sk ? yk : 0)), this.length += xk
+         this.view.setUint8(kh, Wh), this.view.setUint32(kh + 1, this.timeUnits(hh), !0), this.view.setUint8(kh + 5, bh), this.view.setUint8(kh + 6, (Bh ? Kh : 0) | (xh ? mh : 0) | (Vh ? wh : 0)), this.length += Xh
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2687` → after: `L2687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2687) · [Before (L2687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2687)

```diff
-       if (Ck < wk || Ck > Tk || ek.getUint32(0, !0) !== Sk) throw new Error(`Not a version ${wk}-${Tk} replay telemetry chunk`);
+       if (Bh < Oh || Bh > kh || bh.getUint32(0, !0) !== Vh) throw new Error(`Not a version ${Oh}-${kh} replay telemetry chunk`);
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2717` → after: `L2717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2717) · [Before (L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2717)

```diff
-             renderer: null !== (qk = lk[ek.getUint8(ak + 15)]) && void 0 !== qk ? qk : "unknown",
+             renderer: null !== (Ih = ih[bh.getUint8(dh + 15)]) && void 0 !== Ih ? Ih : "unknown",
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2726` → after: `L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2726) · [Before (L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2726)

```diff
-             event: null !== (bk = pk[ek.getUint8(ak + 5)]) && void 0 !== bk ? bk : "none"
+             event: null !== (Jh = Yh[bh.getUint8(dh + 5)]) && void 0 !== Jh ? Jh : "none"
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2733` → after: `L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2733) · [Before (L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2733)

```diff
-           if (kk !== uk || !fk.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${ak}`);
+           if (hh !== Wh || !Lh.inputRecorded) throw new Error(`Unknown replay telemetry record type ${hh} at byte ${dh}`);
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2739` → after: `L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2739) · [Before (L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2739)

```diff
-               code: null !== (rk = Xk.c[ek.getUint8(ak + 5)]) && void 0 !== rk ? rk : Xk.c[0],
+               code: null !== (Sh = xh.b[bh.getUint8(dh + 5)]) && void 0 !== Sh ? Sh : xh.b[0],
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2750) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2750)

```diff
-   43447: (kk, ek, Ck) => {
+   43189: (hh, bh, Bh) => {
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2766-L2767` → after: `L2766-L2767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767) · [Before (L2766-L2767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2766-L2767)

```diff
-     var ik = Ck(43456).b,
-       Gk = Ck(43465).d,
+     var vh = Bh(43197).c,
+       Zh = Bh(43201).e,
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2769` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2769) · [Before (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2769)

```diff
-     ek.d = function(kk) {
+     bh.e = function(hh) {
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2785` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2785) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2785)

```diff
-   43465: (kk, ek) => {
+   43201: (hh, bh) => {
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2871` → after: `L2871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2871) · [Before (L2871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2871)

```diff
-     }, ek.d = Yk
+     }, bh.e = nh
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2873)

```diff
-   43456: (kk, ek) => {
+   43197: (hh, bh) => {
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2921` → after: `L2921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2921) · [Before (L2921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2921)

```diff
-     }, ek.b = Tk
+     }, bh.c = kh
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8dR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-736114fe781ed455f094072e5221c6360e06dca249458b5f04a8fc2b6714ac8d) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   42245: kk => {
+   41990: hh => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   43603: (kk, ek, Ck) => {
+   43319: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8)

```diff
-     var Xk = Ck(43496),
+     var xh = Bh(43225),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L10-L13` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L10-L13) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L10-L13)

```diff
-       Tk = Ck(43474),
-       wk = Ck(43442),
-       ik = Ck(43487),
-       Gk = Ck(1541);
+       kh = Bh(43209),
+       Oh = Bh(43186),
+       vh = Bh(43219),
+       Zh = Bh(1493);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L21)

```diff
-         Tk = void 0 === Ck ? Sk : (0, Gk.t)([Ck, Sk]);
+         kh = void 0 === Bh ? Vh : (0, Zh.p)([Bh, Vh]);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!ek.ok) throw new Error(`HTTP ${ek.status}`);
+         if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${ek}; uploading it from the journal.`, ik), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${bh}; uploading it from the journal.`, vh), null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var dk = Ck(43513),
-       uk = Ck(43564),
-       Kk = Ck(8004),
-       Qk = Ck(43596);
-     var Jk = Ck(43520);
+     var oh = Bh(43242),
+       Wh = Bh(43282),
+       Th = Bh(7757),
+       Hh = Bh(43311);
+     var th = Bh(43248);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${Xk} segment ${Sk}; skipping it.`, ik), "refused"
+         return console.warn(`Session replay couldn't mux late ${xh} segment ${Vh}; skipping it.`, vh), "refused"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in ik ? (console.warn(`Session replay late ${Xk} segment ${Sk} refused: ${ik.reason}`), ik.retryable ? "retryLater" : "refused") : (await Ck.put(ik.uploadUrl, wk, Tk, ik.ifNoneMatch), "uploaded")
+         return "rejected" in vh ? (console.warn(`Session replay late ${xh} segment ${Vh} refused: ${vh.reason}`), vh.retryable ? "retryLater" : "refused") : (await Bh.put(vh.uploadUrl, Oh, kh, vh.ifNoneMatch), "uploaded")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${Xk} segment ${Sk} upload failed; trying again later.`, ik), "retryLater"
+         return console.warn(`Session replay late ${xh} segment ${Vh} upload failed; trying again later.`, vh), "retryLater"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         Tk = (null !== (Xk = Ck.domSegments) && void 0 !== Xk ? Xk : []).filter((kk => kk.endMs <= Sk));
+         kh = (null !== (xh = Bh.domSegments) && void 0 !== xh ? xh : []).filter((hh => hh.endMs <= Vh));
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const wk of (0, Jk.e)({
+       for (const Oh of (0, th.f)({
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var ck = Ck(43609),
-       Ak = Ck(43625),
-       yk = Ck(43678),
-       Uk = Ck(43705),
-       Rk = Ck(43691);
+     var Kh = Bh(43323),
+       mh = Bh(43336),
+       wh = Bh(43386),
+       lh = Bh(43409),
+       Ch = Bh(43396);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L107` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L107) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L107)

```diff
-           format: new Ak.h({
+           format: new mh.d({
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117-L118` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117-L118)

```diff
-           target: new yk.g
-         }), this.source = new Uk.l(kk), this.output.addVideoTrack(this.source), this.pending = this.output.start()
+           target: new wh.e
+         }), this.source = new lh.g(hh), this.output.addVideoTrack(this.source), this.pending = this.output.start()
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const Sk = new Rk.d(kk, ek, (Ck - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const Vh = new Ch.e(hh, bh, (Bh - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (kk = this.addingTimestampUs) && void 0 !== kk ? kk : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (hh = this.addingTimestampUs) && void 0 !== hh ? hh : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     Ck(43482);
+     Bh(43212);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== Sk && (null === Ck || Sk.partsLanded > Ck.partsLanded) ? Sk : Ck
+       return void 0 !== Vh && (null === Bh || Vh.partsLanded > Bh.partsLanded) ? Vh : Bh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${Vk} in time; uploading it from the journal.`, ik), ek = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${Rh} in time; uploading it from the journal.`, vh), bh = null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${ek.recordingId}; trying again later.`, Uk), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${bh.recordingId}; trying again later.`, lh), {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === Ck ? kk : Math.max(kk, Ck + 1)
+             return null === Bh ? hh : Math.max(hh, Bh + 1)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 Qk = null !== (Tk = null !== (wk = null === uk || void 0 === uk ? void 0 : uk.completeUntilUs) && void 0 !== wk ? wk : null === dk || void 0 === dk ? void 0 : dk.completeUntilUs) && void 0 !== Tk ? Tk : null,
+                 Hh = null !== (kh = null !== (Oh = null === Wh || void 0 === Wh ? void 0 : Wh.completeUntilUs) && void 0 !== Oh ? Oh : null === oh || void 0 === oh ? void 0 : oh.completeUntilUs) && void 0 !== kh ? kh : null,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === Qk ? Yk : Yk.filter((kk => kk.timestampUs >= Qk))),
+                 }(null === Hh ? nh : nh.filter((hh => hh.timestampUs >= Hh))),
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (Ck = ek.nextDomSequence) && void 0 !== Ck ? Ck : 0);
+           }), null !== (Bh = bh.nextDomSequence) && void 0 !== Bh ? Bh : 0);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${ek.recordingId} from its journal.`, Uk)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${bh.recordingId} from its journal.`, lh)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 Xk = null !== (dk = null === Ck || void 0 === Ck ? void 0 : Ck.sequence) && void 0 !== dk ? dk : Vk.nextSequence;
+                 xh = null !== (oh = null === Bh || void 0 === Bh ? void 0 : Bh.sequence) && void 0 !== oh ? oh : Rh.nextSequence;
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${ek.recordingId} from its journal.`, Uk)
+               console.warn(`Session replay couldn't drop what it sent of ${bh.recordingId} from its journal.`, lh)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           Gk = (0, Qk.k)(ek.uploadToken, ik, Tk, kk.nowMs());
+           Zh = (0, Hh.f)(bh.uploadToken, vh, kh, hh.nowMs());
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var jk = Ck(43525),
-       Lk = Ck(43536);
+     var Nh = Bh(43253),
+       gh = Bh(43258);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L555` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L555) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L555)

```diff
-       if (!uk.e.supported || void 0 === kk) return;
-       const ek = new uk.e,
+       if (!Wh.c.supported || void 0 === hh) return;
+       const bh = new Wh.c,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Xk.recordingId}; forgetting it.`, Ck), Sk = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${xh.recordingId}; forgetting it.`, Bh), Vh = {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${Xk.recordingId}'s journal.`, Ck)
+               console.warn(`Session replay couldn't forget ${xh.recordingId}'s journal.`, Bh)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new Lk.f((null !== (ek = kk.endpoints) && void 0 !== ek ? ek : (0, ik.b)()).segmentUploadUrl, {
+             return new gh.f((null !== (bh = hh.endpoints) && void 0 !== bh ? bh : (0, vh.b)()).segmentUploadUrl, {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, dk.c)((null !== (Ck = kk.endpoints) && void 0 !== Ck ? Ck : (0, ik.b)()).manifestUrl, ek)
+             return (0, oh.d)((null !== (Bh = hh.endpoints) && void 0 !== Bh ? Bh : (0, vh.b)()).manifestUrl, bh)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await kk.request((0, Kk.w)(ek), {
+             await hh.request((0, Th.u)(bh), {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: kk => Gk.pack(kk).catch((() => (0, wk.c)(kk))),
+           packDom: hh => Zh.pack(hh).catch((() => (0, Oh.b)(hh))),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (ek = kk.lateUploadUntilMs) && void 0 !== ek ? ek : kk.expiresAtMs + Xk.f
+             return null !== (bh = hh.lateUploadUntilMs) && void 0 !== bh ? bh : hh.expiresAtMs + xh.e
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const Xk of Vk) "live" !== Xk.outcome && console.info(`Session replay: ${Xk.outcome} what an earlier page load left of ${Xk.recordingId} (${Xk.videoSegments} video, ${Xk.telemetrySegments} telemetry, ${Xk.domSegments} page recording, ${Xk.timelineEvents} timeline event … [truncated]
-       0 === (await ek.listRecordings()).length && Sk.f.removeItem(Kk.o)
+       for (const xh of Rh) "live" !== xh.outcome && console.info(`Session replay: ${xh.outcome} what an earlier page load left of ${xh.recordingId} (${xh.videoSegments} video, ${xh.telemetrySegments} telemetry, ${xh.domSegments} page recording, ${xh.timelineEvents} timeline event … [truncated]
+       0 === (await bh.listRecordings()).length && Vh.e.removeItem(Th.l)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L634)

```diff
-   43596: (kk, ek, Ck) => {
+   43311: (hh, bh, Bh) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L637-L638` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L637-L638) · [Before (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L637-L638)

```diff
-       g: () => ik,
-       k: () => wk
+       e: () => vh,
+       f: () => Oh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L640-L641` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L640-L641)

```diff
-     var Xk = Ck(43507),
-       Sk = Ck(1541);
+     var xh = Bh(43237),
+       Vh = Bh(1493);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L645` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645) · [Before (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L645)

```diff
-       const Tk = (0, Xk.i)(JSON.stringify({
+       const kh = (0, xh.g)(JSON.stringify({
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L654)

```diff
-         const ek = (0, Xk.i)(JSON.stringify(Vk)) + 1;
+         const bh = (0, xh.g)(JSON.stringify(Rh)) + 1;
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L688)

```diff
-             signal: void 0 === Ck ? Xk : (0, Sk.t)([Xk, Ck])
+             signal: void 0 === Bh ? xh : (0, Vh.p)([xh, Bh])
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L694` → after: `L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694) · [Before (L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L694)

```diff
-         return "refused" === wk || "dropped" === wk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Gk&&void 0!==Gk?Gk:Tk.status}`), wk) : "sent" === wk ? "uploaded" : "retryLater"
+         return "refused" === Oh || "dropped" === Oh ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==Zh&&void 0!==Zh?Zh:kh.status}`), Oh) : "sent" === Oh ? "uploaded" : "retryLater"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L700` → after: `L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-8274059e965328429d2020a39cc9ed8e218a810a06d5e4bd5c03caa901a0a4e3) · [After (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/sessionReplayTailRecovery.js#L700)

```diff
-   43682: () => {}
+   43391: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258)

#### 1. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L4)

```diff
-   56173: (kk, ek, Ck) => {
+   56049: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L8)

```diff
-     var Xk = Ck(2417);
+     var xh = Bh(2275);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L12)

```diff
-       return `${kk[0].toFixed(1)}, ${kk[1].toFixed(1)}, ${kk[2].toFixed(1)}`
+       return `${hh[0].toFixed(1)}, ${hh[1].toFixed(1)}, ${hh[2].toFixed(1)}`
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L30)

```diff
-         null !== this.timer && this.spawnMs >= 0 && (0, Xk.i)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
+         null !== this.timer && this.spawnMs >= 0 && (0, xh.h)("spawn", `left ${Math.round(this.now()-this.spawnMs)} ms after spawn, before the chunks were stored`), this.stop()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L46-L47` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L46-L47) · [Before (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L46-L47)

```diff
-             (0, Xk.i)("spawn", `spawn at ${Tk(ek)}, ${Math.round(kk-this.joinedMs)} ms after join: chunk ${wk(Ck)}, chunk under ${wk(Sk)}`), Ck && Sk && this.stop()
-           } else kk - this.joinedMs >= Sk && ((0, Xk.i)("spawn", "no spawn position 60 s after join"), this.stop());
+             (0, xh.h)("spawn", `spawn at ${kh(bh)}, ${Math.round(hh-this.joinedMs)} ms after join: chunk ${Oh(Bh)}, chunk under ${Oh(Vh)}`), Bh && Vh && this.stop()
+           } else hh - this.joinedMs >= Vh && ((0, xh.h)("spawn", "no spawn position 60 s after join"), this.stop());
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L51)

```diff
-         if (ik && Gk)(0, Xk.i)("spawn", `chunk and chunk under stored ${Math.round(kk-this.spawnMs)} ms after spawn, at ${Tk(ek)}`), this.stop();
+         if (vh && Zh)(0, xh.h)("spawn", `chunk and chunk under stored ${Math.round(hh-this.spawnMs)} ms after spawn, at ${kh(bh)}`), this.stop();
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/spawnDebug.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-96ea46fe43e36f9d3f3f1efaa9ab679d67fbe0f5d341bf5c921386c85cdd7258) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/spawnDebug.js#L53-L54)

```diff
-           const kk = Ck ? `at ${Tk(ek)}: chunk ${wk(ik)}, chunk under ${wk(Gk)}` : "position unknown";
-           (0, Xk.i)("spawn", `chunks still not both stored 60 s after spawn, ${kk}`), this.stop()
+           const hh = Bh ? `at ${kh(bh)}: chunk ${Oh(vh)}, chunk under ${Oh(Zh)}` : "position unknown";
+           (0, xh.h)("spawn", `chunks still not both stored 60 s after spawn, ${hh}`), this.stop()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L4)

```diff
-   8329: (kk, ek, Ck) => {
+   8114: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L7` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L8-L9) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L7)

```diff
-       G: () => Qk,
+       D: () => wh,
+       H: () => lh,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L10` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L12) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L10)

```diff
-       O: () => pk,
+       M: () => kh,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L12-L16` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L14-L15) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L12-L16)

```diff
-       R: () => Tk,
-       U: () => xk,
-       X: () => Ak,
-       b: () => Gk,
-       e: () => Vk,
+       S: () => mh,
+       c: () => Zh,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L20)

```diff
-       n: () => ik,
+       o: () => vh,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L110` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L110)

```diff
-       return kk.replace(`\nvec3 ${Sk} = vec3(0);\n`, `\nout vec3 ${Sk};\n`)
+       return hh.replace(`\nvec3 ${Vh} = vec3(0);\n`, `\nout vec3 ${Vh};\n`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L125)

```diff
-       return null === kk.name ? `#${kk.id}` : `#${kk.id} ${kk.name}`
+       return null === hh.name ? `#${hh.id}` : `#${hh.id} ${hh.name}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L146` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146) · [Before (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L146)

```diff
-   8338: (kk, ek, Ck) => {
+   8122: (hh, bh, Bh) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L149-L151` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L149-L151) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L149-L151)

```diff
-       i: () => Tk,
-       k: () => wk,
-       m: () => ik
+       f: () => kh,
+       g: () => Oh,
+       j: () => vh
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L153)

```diff
-     var Xk = Ck(8340);
+     var xh = Bh(8124);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L163)

```diff
-         kk[ek] = Tk, (0, Xk.h)(Tk, Sk)
+         hh[bh] = kh, (0, xh.i)(kh, Vh)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L167` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167) · [Before (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L167)

```diff
-   56167: (kk, ek, Ck) => {
+   56044: (hh, bh, Bh) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L171-L175` → after: `L171-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175) · [Before (L171-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L171-L175)

```diff
-     var Xk = Ck(8612),
-       Sk = Ck(2417),
-       Tk = Ck(7671),
-       wk = Ck(8329),
-       ik = Ck(8338);
+     var xh = Bh(8393),
+       Vh = Bh(2275),
+       kh = Bh(7456),
+       Oh = Bh(8114),
+       vh = Bh(8122);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L232-L234` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234) · [Before (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L232-L234)

```diff
-         case Kk:
-         case Qk:
-         case Jk:
+         case Th:
+         case Hh:
+         case th:
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L236-L239` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239) · [Before (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L236-L239)

```diff
-         case Pk:
-         case xk:
-         case ck:
-         case Ak:
+         case fh:
+         case Xh:
+         case Kh:
+         case mh:
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L241)

```diff
-         case yk:
+         case wh:
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L246-L248` → after: `L246-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248) · [Before (L246-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L246-L248)

```diff
-           case Uk:
-           case Rk:
-           case lk:
+           case lh:
+           case Ch:
+           case ih:
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L250-L251` → after: `L250-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L250-L251)

```diff
-           case pk:
-           case nk:
+           case Yh:
+           case Qh:
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L253-L254` → after: `L253-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L253-L254)

```diff
-           case fk:
-           case Zk:
+           case Lh:
+           case ph:
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L264)

```diff
-       return null !== (ek = ak.get(kk)) && void 0 !== ek ? ek : 4
+       return null !== (bh = dh.get(hh)) && void 0 !== bh ? bh : 4
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L281)

```diff
-         Tk = Ck > 0 ? Ck : Sk - ek;
+         kh = Bh > 0 ? Bh : Vh - bh;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L286)

```diff
-       return "number" === typeof kk ? kk : 0
+       return "number" === typeof hh ? hh : 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L294` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294) · [Before (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L294)

```diff
-           const Vk = null !== (ek = null === (Ck = kk.constructor) || void 0 === Ck ? void 0 : Ck.name) && void 0 !== ek ? ek : "image",
+           const Rh = null !== (bh = null === (Bh = hh.constructor) || void 0 === Bh ? void 0 : Bh.name) && void 0 !== bh ? bh : "image",
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L296-L297` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L296-L297)

```diff
-             dk = null !== (Xk = null !== (Sk = null !== (Tk = Yk.naturalWidth) && void 0 !== Tk ? Tk : Yk.videoWidth) && void 0 !== Sk ? Sk : Yk.displayWidth) && void 0 !== Xk ? Xk : Yk.width,
-             uk = null !== (wk = null !== (ik = null !== (Gk = Yk.naturalHeight) && void 0 !== Gk ? Gk : Yk.videoHeight) && void 0 !== ik ? ik : Yk.displayHeight) && void 0 !== wk ? wk : Yk.height;
+             oh = null !== (xh = null !== (Vh = null !== (kh = nh.naturalWidth) && void 0 !== kh ? kh : nh.videoWidth) && void 0 !== Vh ? Vh : nh.displayWidth) && void 0 !== xh ? xh : nh.width,
+             Wh = null !== (Oh = null !== (vh = null !== (Zh = nh.naturalHeight) && void 0 !== Zh ? Zh : nh.videoHeight) && void 0 !== vh ? vh : nh.displayHeight) && void 0 !== Oh ? Oh : nh.height;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L304-L305)

```diff
-         Vk = "number" === typeof Xk ? Xk : null !== (Tk = null === Gk || void 0 === Gk ? void 0 : Gk.width) && void 0 !== Tk ? Tk : 0,
-         Yk = "number" === typeof Sk ? Sk : null !== (wk = null === Gk || void 0 === Gk ? void 0 : Gk.height) && void 0 !== wk ? wk : 0;
+         Rh = "number" === typeof xh ? xh : null !== (kh = null === Zh || void 0 === Zh ? void 0 : Zh.width) && void 0 !== kh ? kh : 0,
+         nh = "number" === typeof Vh ? Vh : null !== (Oh = null === Zh || void 0 === Zh ? void 0 : Zh.height) && void 0 !== Oh ? Oh : 0;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L311` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L311)

```diff
-         kind: null !== (ik = null === Gk || void 0 === Gk ? void 0 : Gk.kind) && void 0 !== ik ? ik : "image"
+         kind: null !== (vh = null === Zh || void 0 === Zh ? void 0 : Zh.kind) && void 0 !== vh ? vh : "image"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L342)

```diff
-         bytes: "number" === typeof kk ? kk : Mk(kk),
+         bytes: "number" === typeof hh ? hh : ah(hh),
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L447)

```diff
-           Fk(kk, ek, ((kk, ek, Xk) => (this.counted(kk) && Ck(kk, ek), (0, ik.k)(Xk, kk, ek))))
+           Eh(hh, bh, ((hh, bh, xh) => (this.counted(hh) && Bh(hh, bh), (0, vh.g)(xh, hh, bh))))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L449` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L449)

```diff
-         Fk(kk, "fenceSync", ((kk, ek, Ck) => (this.main = kk, (0, ik.k)(Ck, kk, ek))));
+         Eh(hh, "fenceSync", ((hh, bh, Bh) => (this.main = hh, (0, vh.g)(Bh, hh, bh))));
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L452` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L452)

```diff
-           const Sk = (0, ik.k)(Ck, kk, ek),
+           const Vh = (0, vh.g)(Bh, hh, bh),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L466` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466) · [Before (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L466)

```diff
-           ek[0] === wk.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = Xk : this.elements.set(this.vao, Xk) : this.buffers.set(ek[0], Xk)
+           bh[0] === Oh.j.ELEMENT_ARRAY_BUFFER ? null === this.vao ? this.defaultElements = xh : this.elements.set(this.vao, xh) : this.buffers.set(bh[0], xh)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L470` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L470)

```diff
-           this.frame.binds++, this.vao = null !== Ck && void 0 !== Ck ? Ck : null
+           this.frame.binds++, this.vao = null !== Bh && void 0 !== Bh ? Bh : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L475` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L475)

```diff
-           this.frame.binds++, this.program = null !== Ck && void 0 !== Ck ? Ck : null
+           this.frame.binds++, this.program = null !== Bh && void 0 !== Bh ? Bh : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L479)

```diff
-           const Sk = null !== Xk && void 0 !== Xk ? Xk : null;
+           const Vh = null !== xh && void 0 !== xh ? xh : null;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L497` → after: `L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497) · [Before (L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L497)

```diff
-           const Xk = (0, ik.k)(Ck, kk, ek);
+           const xh = (0, vh.g)(Bh, hh, bh);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L509` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509) · [Before (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L509)

```diff
-         null !== Sk && void 0 !== Sk && Sk.link && null === Sk.link[Nk] && (Sk.link[Nk] = Xk), this.pipes.push([Xk, null !== (kk = null === Sk || void 0 === Sk ? void 0 : Sk.name) && void 0 !== kk ? kk : "?", null !== (ek = null === Sk || void 0 === Sk ? void 0 : Sk.id) && void 0 … [truncated]
+         null !== Vh && void 0 !== Vh && Vh.link && null === Vh.link[Ah] && (Vh.link[Ah] = xh), this.pipes.push([xh, null !== (hh = null === Vh || void 0 === Vh ? void 0 : Vh.name) && void 0 !== hh ? hh : "?", null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.id) && void 0 … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L521` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521) · [Before (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L521)

```diff
-               return (0, ik.k)(Tk, ek, Sk)
+               return (0, vh.g)(kh, bh, Vh)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L544` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544) · [Before (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L544)

```diff
-             if (!this.counted(kk)) return (0, ik.k)(Sk, kk, Xk);
+             if (!this.counted(hh)) return (0, vh.g)(Vh, hh, xh);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L546` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L546)

```diff
-               wk = (0, ik.k)(Sk, kk, Xk);
+               Oh = (0, vh.g)(Vh, hh, xh);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L556)

```diff
-             this.ups.push([Ik(Xk), Tk, Ck.kind ? `${kk}:${Ck.kind}` : kk, Ck.w, Ck.h, Ck.bytes, Ik(Sk)])
+             this.ups.push([Dh(xh), kh, Bh.kind ? `${hh}:${Bh.kind}` : hh, Bh.w, Bh.h, Bh.bytes, Dh(Vh)])
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L578)

```diff
-           const Tk = null !== (Ck = this.attached.get(Xk)) && void 0 !== Ck ? Ck : [];
+           const kh = null !== (Bh = this.attached.get(xh)) && void 0 !== Bh ? Bh : [];
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L583)

```diff
-           const Sk = null !== (Ck = this.programs.get(Xk)) && void 0 !== Ck ? Ck : {
+           const Vh = null !== (Bh = this.programs.get(xh)) && void 0 !== Bh ? Bh : {
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L592` → after: `L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L592) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L592)

```diff
-           if (null !== (null === Sk || void 0 === Sk || null === (Xk = Sk.link) || void 0 === Xk ? void 0 : Xk[mk])) return (0, ik.k)(Ck, kk, ek);
+           if (null !== (null === Vh || void 0 === Vh || null === (xh = Vh.link) || void 0 === xh ? void 0 : xh[Ph])) return (0, vh.g)(Bh, hh, bh);
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L594)

```diff
-             Gk = (0, ik.k)(Ck, kk, ek),
+             Zh = (0, vh.g)(Bh, hh, bh),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L601)

```diff
-         for (const Sk of null !== (ek = this.attached.get(kk)) && void 0 !== ek ? ek : []) {
+         for (const Vh of null !== (bh = this.attached.get(hh)) && void 0 !== bh ? bh : []) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L603)

```diff
-           const kk = null === (Ck = wk.y.exec(null !== (Xk = this.sources.get(Sk)) && void 0 !== Xk ? Xk : "")) || void 0 === Ck ? void 0 : Ck[1];
+           const hh = null === (Bh = Oh.y.exec(null !== (xh = this.sources.get(Vh)) && void 0 !== xh ? xh : "")) || void 0 === Bh ? void 0 : Bh[1];
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L611)

```diff
-       (0, ik.m)(kk, ek, (kk => function() {
+       (0, vh.j)(hh, bh, (hh => function() {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L661` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661) · [Before (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L661)

```diff
-         this.clock = kk, this.Iy = ek, this.rows = new Ek(Xe, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.pd = () => {
+         this.clock = hh, this.ZC = bh, this.rows = new zh(Bb, 2e4), this.timer = null, this.due = 0, this.stopAtMs = 1 / 0, this.lastRan = null, this.run = null, this.pW = () => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L665` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L665)

```diff
-           this.lastRan = kk, this.Iy(kk, ek), kk >= this.stopAtMs ? this.timer = null : this.schedule()
+           this.lastRan = hh, this.ZC(hh, bh), hh >= this.stopAtMs ? this.timer = null : this.schedule()
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L678)

```diff
-         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.pd, 4)
+         this.due = this.clock.now() + 4, this.timer = this.clock.setTimeout(this.pW, 4)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L684)

```diff
-         this.run = this.rows.push(Xk) && Ck ? Xk : null
+         this.run = this.rows.push(xh) && Bh ? xh : null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L687)

```diff
-     var oe = Ck(1727);
+     var Vb = Bh(1681);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L705)

```diff
-       const ek = String(null !== kk && void 0 !== kk ? kk : ""),
+       const bh = String(null !== hh && void 0 !== hh ? hh : ""),
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L707` → after: `L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707) · [Before (L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L707)

```diff
-       return (Ck < 0 ? ek : ek.slice(0, Ck)).slice(0, 300)
+       return (Bh < 0 ? bh : bh.slice(0, Bh)).slice(0, 300)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L711` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L711)

```diff
-       const ek = String(null !== kk && void 0 !== kk ? kk : "");
+       const bh = String(null !== hh && void 0 !== hh ? hh : "");
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L721` → after: `L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L721) · [Before (L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L721)

```diff
-       return kk.supported = null !== (0, oe.d)("long-animation-frame", (ek => {
+       return hh.supported = null !== (0, Vb.c)("long-animation-frame", (bh => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L726` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726) · [Before (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L726)

```diff
-             return [String(null !== (ek = kk.name) && void 0 !== ek ? ek : "").slice(0, 80), Ye(kk.invoker), String(null !== (Ck = kk.invokerType) && void 0 !== Ck ? Ck : ""), Ve(kk.sourceURL), String(null !== (Xk = kk.sourceFunctionName) && void 0 !== Xk ? Xk : "").slice(0, 120) … [truncated]
+             return [String(null !== (bh = hh.name) && void 0 !== bh ? bh : "").slice(0, 80), nb(hh.invoker), String(null !== (Bh = hh.invokerType) && void 0 !== Bh ? Bh : ""), Rb(hh.sourceURL), String(null !== (xh = hh.sourceFunctionName) && void 0 !== xh ? xh : "").slice(0, 120) … [truncated]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L740)

```diff
-         this.gl = kk, this.clock = Ck, this.options = Sk, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.pd =  … [truncated]
+         this.gl = hh, this.clock = Bh, this.options = Vh, this.record = void 0, this.fences = void 0, this.heartbeat = void 0, this.until = null, this.framesSinceView = null, this.lastFenced = null, this.segsThisFrame = [], this.watchedNow = null, this.uploadOwed = !1, this.pW =  … [truncated]
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L751` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751) · [Before (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L751)

```diff
-         }, this.fences = new ee(ek), this.heartbeat = new Se(Ck, this.pd), kk.onTargetSwitch = this.targetSwitch, kk.onBigUpload = this.bigUpload;
+         }, this.fences = new hb(bh), this.heartbeat = new xb(Bh, this.pW), hh.onTargetSwitch = this.targetSwitch, hh.onBigUpload = this.bigUpload;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L796` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796) · [Before (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L796)

```diff
-         const wk = kk.headerWord(Xk.ob.FrameIndex);
+         const Oh = hh.headerWord(xh.Z.FrameIndex);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L799)

```diff
-         const ik = kk.headerWord(Xk.ob.Pacing) & Xk.Pb.AheadMask,
+         const vh = hh.headerWord(xh.Z.Pacing) & xh.tb.AheadMask,
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L830)

```diff
-       (0, Tk.g)().stallLabels = "1";
+       (0, kh.f)().stallLabels = "1";
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/stallDebug.js` (Changed code · before: `L836` → after: `L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088cR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-69bc8af3caef25e93fdd8a1bc0092bd72277355d931c479a50525553eb0c088c) · [After (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/stallDebug.js#L836)

```diff
-           segFences: "0" !== (0, Sk.m)("stallSegs")
+           segFences: "0" !== (0, Vh.i)("stallSegs")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/textureNameTable.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-a329c7a0001748ed9b6875b73f8094b77d7e32e5f2cf2980129cdf5a416e905b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/textureNameTable.js#L4)

```diff
-   56242: (kk, ek, Ck) => {
+   56121: (hh, bh, Bh) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L4)

```diff
-   56215: (kk, ek, Ck) => {
+   56095: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L8` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L8)

```diff
-     var Xk = Ck(1522),
+     var xh = Bh(1473),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L10) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L10)

```diff
-       Tk = Ck(56206);
+       kh = Bh(56090);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L13-L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L13-L14)

```diff
-       const Ck = new Tk.d({
-         store: Sk.d,
+       const Bh = new kh.b({
+         store: Vh.c,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L18` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L18)

```diff
-           const ek = await fetch(`${Xk.clientSideServerUrls.texturePackUrl}/${kk}.json`, {
+           const bh = await fetch(`${xh.clientSideServerUrls.texturePackUrl}/${hh}.json`, {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L21)

```diff
-           if (!ek.ok) throw new Error(`fetching texture pack ${kk} answered HTTP ${ek.status}`);
+           if (!bh.ok) throw new Error(`fetching texture pack ${hh} answered HTTP ${bh.status}`);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-06706b575ba0ef5f381f4d6cef16cfe72e0adb2c0cb19a9cd6beb0842784df8f) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackFeed.js#L25)

```diff
-       return (0, Tk.h)(Ck), Ck
+       return (0, kh.d)(Bh), Bh
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L4)

```diff
-   40363: (kk, ek, Ck) => {
+   40007: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L7)

```diff
-       takeOneShotTexturePack: () => Xk.j
+       takeOneShotTexturePack: () => xh.g
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L9-L10)

```diff
-     var Xk = Ck(40371),
-       Sk = Ck(40374)
+     var xh = Bh(40010),
+       Vh = Bh(40017)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L12)

```diff
-   40374: (kk, ek, Ck) => {
+   40017: (hh, bh, Bh) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L15)

```diff
-       i: () => Tk
+       h: () => kh
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L17)

```diff
-     var Xk = Ck(6880);
+     var xh = Bh(6768);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L23)

```diff
-         const ek = new BroadcastChannel(Xk.j);
+         const bh = new BroadcastChannel(xh.n);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L35)

```diff
-       return "string" === typeof ek ? ek : null
+       return "string" === typeof bh ? bh : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L38)

```diff
-   40371: (kk, ek, Ck) => {
+   40010: (hh, bh, Bh) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L41-L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L41-L42)

```diff
-       i: () => Sk,
-       j: () => Tk
+       g: () => kh
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L44` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44) · [Before (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L44)

```diff
-     var Xk = Ck(6880);
+     var xh = Bh(6768);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L47` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L47)

```diff
-       const Tk = wk(await kk.getItem(Xk.f, ek));
+       const kh = Oh(await hh.getItem(xh.h, bh));
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L49` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L49)

```diff
-       const ik = await kk.getItem(Xk.i, ek);
+       const vh = await hh.getItem(xh.l, bh);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L51)

```diff
-         await Promise.all([kk.removeItem(Xk.f), kk.removeItem(Xk.i)])
+         await Promise.all([hh.removeItem(xh.h), hh.removeItem(xh.l)])
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L54)

```diff
-         source: "string" === typeof ik ? ik : null
+         source: "string" === typeof vh ? vh : null
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L59)

```diff
-       return (0, Xk.s)() ? Promise.resolve(null) : Sk(kk, !1, (kk => {
+       return (0, xh.w)() ? Promise.resolve(null) : Vh(hh, !1, (hh => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js` (Changed code · before: `L61` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390fR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-ffe52e4cfbae5deca773491492a3fb3c1560c8db815f3d074610c7820f1c390f) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/texturePackStorage.js#L61)

```diff
-       }), Xk.s)
+       }), xh.w)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L4)

```diff
-   8372: (kk, ek, Ck) => {
+   8157: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L8-L10` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L8-L10) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L8-L10)

```diff
-     var Xk = Ck(21),
-       Sk = Ck(1627),
-       Tk = Ck(8380);
+     var xh = Bh(19),
+       Vh = Bh(1578),
+       kh = Bh(8162);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L30)

```diff
-       return Ck > 0 && Xk > 0 ? Ck * Xk : 0
+       return Bh > 0 && xh > 0 ? Bh * xh : 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L41)

```diff
-     var Yk = Ck(2945);
+     var nh = Bh(2811);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L46` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L46) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L46)

```diff
-       Jk = `#${Qk}, .HudPreviewInGameUi`;
+       th = `#${Hh}, .HudPreviewInGameUi`;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L50-L52` → after: `L50-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L50-L52) · [Before (L50-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L50-L52)

```diff
-       const Xk = [...kk.classList].slice(0, 2).map((kk => `.${kk}`)).join(""),
-         Sk = (null !== (ek = null !== (Ck = kk.getAttribute("aria-label")) && void 0 !== Ck ? Ck : kk.textContent) && void 0 !== ek ? ek : "").trim().replace(/\s+/g, " ").slice(0, 24);
-       return `${kk.tagName.toLowerCase()}${Xk}${Sk?` "${Sk}"`:""}`
+       const xh = [...hh.classList].slice(0, 2).map((hh => `.${hh}`)).join(""),
+         Vh = (null !== (bh = null !== (Bh = hh.getAttribute("aria-label")) && void 0 !== Bh ? Bh : hh.textContent) && void 0 !== bh ? bh : "").trim().replace(/\s+/g, " ").slice(0, 24);
+       return `${hh.tagName.toLowerCase()}${xh}${Vh?` "${Vh}"`:""}`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L114)

```diff
-     var Rk = Ck(2417);
+     var Ch = Bh(2275);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L128)

```diff
-       (0, Rk.g)("touch", (() => Ck.textContent));
+       (0, Ch.f)("touch", (() => Bh.textContent));
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L130)

```diff
-         const kk = !(0, Sk.q)(),
+         const hh = !(0, Vh.E)(),
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L165` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L165) · [Before (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L165)

```diff
-                   ik.push(`${Pk(dk)} under ${Pk(Yk)}`);
+                   vh.push(`${fh(oh)} under ${fh(nh)}`);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L168)

```diff
-                 Qk = Pk(null !== Xk && void 0 !== Xk ? Xk : Yk)
+                 Hh = fh(null !== xh && void 0 !== xh ? xh : nh)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L220` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L220) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L220)

```diff
-           Zk = "inGame" === Xk.b.get("gameState") && !kk && pk > nk,
+           ph = "inGame" === xh.d.get("gameState") && !hh && Yh > Qh,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L241)

```diff
-               if ((wk.x < -1 || wk.y < -1 || wk.x + wk.w > Ck + 1 || wk.y + wk.h > Xk + 1) && dk("off-screen", "error", wk, `${wk.w}\xd7${wk.h} at ${wk.x},${wk.y} runs off the ${Ck}\xd7${Xk} screen`), null !== wk.coveredBy && dk("covered", "error", wk, `a tap on its centre lands  … [truncated]
+               if ((Oh.x < -1 || Oh.y < -1 || Oh.x + Oh.w > Bh + 1 || Oh.y + Oh.h > xh + 1) && oh("off-screen", "error", Oh, `${Oh.w}\xd7${Oh.h} at ${Oh.x},${Oh.y} runs off the ${Bh}\xd7${xh} screen`), null !== Oh.coveredBy && oh("covered", "error", Oh, `a tap on its centre lands  … [truncated]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L245)

```diff
-                 Sk > Tk.d.reachPx && dk("out-of-reach", "warn", wk, `centre ${Math.round(Sk)} px from the nearer thumb, beyond ${Tk.d.reachPx} px`)
+                 Vh > kh.d.reachPx && oh("out-of-reach", "warn", Oh, `centre ${Math.round(Vh)} px from the nearer thumb, beyond ${kh.d.reachPx} px`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L256)

```diff
-                 Gk(ek, Ck) > 1 ? (dk("overlap", "error", ek, `overlaps ${Ck.label}: a tap there is ambiguous`), dk("overlap", "error", Ck, `overlaps ${ek.label}: a tap there is ambiguous`)) : !Vk && Xk < Tk.d.minGap && (dk("crowded", "warn", ek, `${Xk} px from ${Ck.label}, under  … [truncated]
+                 Zh(bh, Bh) > 1 ? (oh("overlap", "error", bh, `overlaps ${Bh.label}: a tap there is ambiguous`), oh("overlap", "error", Bh, `overlaps ${bh.label}: a tap there is ambiguous`)) : !Rh && xh < kh.d.minGap && (oh("crowded", "warn", bh, `${xh} px from ${Bh.label}, under  … [truncated]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L264)

```diff
-                 detail: `${wk.size} px text, under ${Tk.d.minText} px`
+                 detail: `${Oh.size} px text, under ${kh.d.minText} px`
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L268` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L268) · [Before (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L268)

```diff
-                 !wk.within.includes(kk.id) && ek && dk("text-over-target", "warn", kk, `${wk.label} lies over it: a tap there may miss, and the text hides the control`)
+                 !Oh.within.includes(hh.id) && bh && oh("text-over-target", "warn", hh, `${Oh.label} lies over it: a tap there may miss, and the text hides the control`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L273)

```diff
-         let qk = `<svg width="${pk}" height="${nk}" style="position:absolute;inset:0">`;
+         let Ih = `<svg width="${Yh}" height="${Qh}" style="position:absolute;inset:0">`;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L275)

```diff
-           for (const ek of [0, pk]) qk += `<circle cx="${ek}" cy="${nk}" r="${Tk.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
+           for (const bh of [0, Yh]) Ih += `<circle cx="${bh}" cy="${Qh}" r="${kh.d.reachPx}" fill="rgba(52,199,89,0.1)" stroke="#34c759" stroke-dasharray="6 4"/>`;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L277)

```diff
-           qk += `<rect x="${kk.x}" y="${kk.y}" width="${kk.w}" height="${kk.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
+           Ih += `<rect x="${hh.x}" y="${hh.y}" width="${hh.w}" height="${hh.h}" fill="none" stroke="#fff" stroke-dasharray="4 4"/>`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L279)

```diff
-         ek.innerHTML = `${qk}</svg>`;
+         bh.innerHTML = `${Ih}</svg>`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L283)

```diff
-           Xk.style.cssText = `position:absolute;left:${Ck.x}px;top:${Ck.y}px;width:${Ck.w}px;height:${Ck.h}px;box-sizing:border-box;border:2px solid ${kk}`;
+           xh.style.cssText = `position:absolute;left:${Bh.x}px;top:${Bh.y}px;width:${Bh.w}px;height:${Bh.h}px;box-sizing:border-box;border:2px solid ${hh}`;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L285)

```diff
-           Sk.textContent = `${Ck.w}\xd7${Ck.h}`, Sk.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${kk};color:#000`, Xk.append(Sk), ek.append(Xk)
+           Vh.textContent = `${Bh.w}\xd7${Bh.h}`, Vh.style.cssText = `position:absolute;left:0;top:0;padding:0 2px;background:${hh};color:#000`, xh.append(Vh), bh.append(xh)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L290-L291` → after: `L290-L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L290-L291) · [Before (L290-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L290-L291)

```diff
-           jk = `touch audit ${pk}\xd7${nk}${Zk?", game HUD":""}: ${fk.length} targets${Mk.length>0?`, smallest ${Math.min(...Mk)} px`:""}, ${bk.length} errors, ${rk.length} warnings`;
-         Ck.textContent = [jk, ...[...bk, ...rk].map((kk => `${kk.severity} ${kk.rule}: ${kk.label}: ${kk.detail}`)), ...Qk.underOverlay.map((kk => `left out: ${kk}`)), "targets:", ...fk.map((kk => `${kk.label} ${kk.w}\xd7${kk.h} at ${kk.x},${kk.y}${kk.frequent?" (frequent)":""}`) … [truncated]
+           Nh = `touch audit ${Yh}\xd7${Qh}${ph?", game HUD":""}: ${Lh.length} targets${ah.length>0?`, smallest ${Math.min(...ah)} px`:""}, ${Jh.length} errors, ${Sh.length} warnings`;
+         Bh.textContent = [Nh, ...[...Jh, ...Sh].map((hh => `${hh.severity} ${hh.rule}: ${hh.label}: ${hh.detail}`)), ...Hh.underOverlay.map((hh => `left out: ${hh}`)), "targets:", ...Lh.map((hh => `${hh.label} ${hh.w}\xd7${hh.h} at ${hh.x},${hh.y}${hh.frequent?" (frequent)":""}`) … [truncated]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/touchAudit.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557ebR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-c8d34cca7b842cb12ff8fa43d45446f744a7f1cba7600a275a051a5a644557eb) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/touchAudit.js#L296)

```diff
-   8380: (kk, ek, Ck) => {
+   8162: (hh, bh, Bh) => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (gzjsf9.ce86c1f8 → vzkonn.8dead62b)

- **File**: `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (1439 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226)

#### 1. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L4)

```diff
-   54943: (kk, ek, Ck) => {
+   54825: (hh, bh, Bh) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L6-L31` → after: `L6-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31) · [Before (L6-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L6-L31)

```diff
-       "./bedwars/bedwarsClient": [66201, 191, 229, 144, 233, 10],
-       "./bridgeBattle/bridgeBattleClient": [66328, 11],
-       "./buildAFactory2/buildAFactory2Client": [66331, 104, 103, 105, 101, 230, 12],
-       "./carDash/carDashClient": [66402, 105, 13],
-       "./classic/classicClient": [66409, 14],
-       "./classic/smp2/smp2Client": [66416, 15],
-       "./clutch/clutchClient": [66435, 16],
-       "./containmentBreach/containmentBreachClient": [66443, 17],
-       "./cooking/cookingClient": [66594, 18],
-       "./defusal/defusalClient": [66596, 19],
-       "./frontline/frontlineClient": [66599, 104, 103, 105, 101, 20],
-       "./goalRush/goalRushClient": [66624, 21],
-       "./greenville/greenvilleClient": [66633, 180, 22],
-       "./hideseek/hideseekClient": [66718, 23],
-       "./luckyBedwars/luckyBedwarsClient": [66720, 191, 229, 144, 233, 24],
-       "./murderMystery/murderMysteryClient": [66723, 25],
- ... (10 more removed lines; see GitHub link above)
+       "./bedwars/bedwarsClient": [66052, 191, 229, 144, 233, 10],
+       "./bridgeBattle/bridgeBattleClient": [66158, 11],
+       "./buildAFactory2/buildAFactory2Client": [66164, 104, 103, 105, 101, 230, 12],
+       "./carDash/carDashClient": [66221, 105, 13],
+       "./classic/classicClient": [66228, 14],
+       "./classic/smp2/smp2Client": [66236, 15],
+       "./clutch/clutchClient": [66249, 16],
+       "./containmentBreach/containmentBreachClient": [66252, 17],
+       "./cooking/cookingClient": [66389, 18],
+       "./defusal/defusalClient": [66391, 19],
+       "./frontline/frontlineClient": [66400, 104, 103, 105, 101, 20],
+       "./goalRush/goalRushClient": [66429, 21],
+       "./greenville/greenvilleClient": [66432, 180, 22],
+       "./hideseek/hideseekClient": [66518, 23],
+       "./luckyBedwars/luckyBedwarsClient": [66521, 191, 229, 144, 233, 24],
+       "./murderMystery/murderMysteryClient": [66529, 25],
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L43)

```diff
-     Sk.keys = () => Object.keys(Xk), Sk.id = 54943, kk.exports = Sk
+     Vh.keys = () => Object.keys(xh), Vh.id = 54825, hh.exports = Vh
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L45` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L45)

```diff
-   54938: (kk, ek, Ck) => {
+   54817: (hh, bh, Bh) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L48-L49)

```diff
-       e: () => Gk,
-       h: () => Jk,
+       f: () => Zh,
+       j: () => th,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L51)

```diff
-       p: () => Qk
+       n: () => Hh
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L53-L56` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L53-L56) · [Before (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L53-L56)

```diff
-     var Xk = Ck(886),
-       Sk = Ck(4139),
-       Tk = Ck(3502),
-       wk = Ck(413);
+     var xh = Bh(879),
+       Vh = Bh(4584),
+       kh = Bh(3643),
+       Oh = Bh(391);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L74)

```diff
-       for (const ek of Sk.n) kk[ek] = 0
+       for (const bh of Vh.o) hh[bh] = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L89)

```diff
-       return void 0 !== Sk && "default" !== (null !== (Ck = null === (Xk = (0, Tk.g)(ek, Sk)) || void 0 === Xk ? void 0 : Xk.cosmeticPack) && void 0 !== Ck ? Ck : "default")
+       return void 0 !== Vh && "default" !== (null !== (Bh = null === (xh = (0, kh.j)(bh, Vh)) || void 0 === xh ? void 0 : xh.cosmeticPack) && void 0 !== Bh ? Bh : "default")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L93` → after: `L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L93) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L93)

```diff
-       kk.players++, kk.aura += Ck ? 1 : 0, kk.pet += Xk ? 1 : 0, kk.cape += void 0 !== ek.cape && ek.cape !== wk.f ? 1 : 0, kk.other += Kk(ek, "walk") || Kk(ek, "hands") ? 1 : 0
+       hh.players++, hh.aura += Bh ? 1 : 0, hh.pet += xh ? 1 : 0, hh.cape += void 0 !== bh.cape && bh.cape !== Oh.c ? 1 : 0, hh.other += Th(bh, "walk") || Th(bh, "hands") ? 1 : 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L97)

```diff
-       for (const Ck of Sk.n) Yk[Ck] += kk[Ck];
+       for (const Bh of Vh.o) nh[Bh] += hh[Bh];
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L110-L112` → after: `L110-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L110-L112) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L110-L112)

```diff
-         wearers: Sk.n.map((kk => Yk[kk] / uk)),
-         shownBand: Pk(dk / uk, [1, 4, 12], Xk.K),
-         nearBand: Pk(Yk.players / uk, [2, 6, 16], Xk.A)
+         wearers: Vh.o.map((hh => nh[hh] / Wh)),
+         shownBand: fh(oh / Wh, [1, 4, 12], xh.L),
+         nearBand: fh(nh.players / Wh, [2, 6, 16], xh.z)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L117)

```diff
-   46034: (kk, ek, Ck) => {
+   45785: (hh, bh, Bh) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L119-L120` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L119-L120) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L119-L120)

```diff
-       b: () => Tk,
-       c: () => wk
+       d: () => kh,
+       f: () => Oh
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L122-L123` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L122-L123) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L122-L123)

```diff
-     var Xk = Ck(145),
-       Sk = Ck(40164);
+     var xh = Bh(119),
+       Vh = Bh(39837);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L126` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L126) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L126)

```diff
-       return "pet" === kk || "aura" === kk ? (0, Sk.d)(ek, kk) : null
+       return "pet" === hh || "aura" === hh ? (0, Vh.e)(bh, hh) : null
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L131)

```diff
-       return null !== (Ck = null !== (Tk = (0, Xk.e)(kk, ek)) && void 0 !== Tk ? Tk : null === (wk = (0, Sk.h)(ek)) || void 0 === wk ? void 0 : wk.ownInFirstPerson) && void 0 !== Ck && Ck
+       return null !== (Bh = null !== (kh = (0, xh.c)(hh, bh)) && void 0 !== kh ? kh : null === (Oh = (0, Vh.g)(bh)) || void 0 === Oh ? void 0 : Oh.ownInFirstPerson) && void 0 !== Bh && Bh
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L134)

```diff
-   10993: (kk, ek, Ck) => {
+   10701: (hh, bh, Bh) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L136-L137` → after: `L136-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L136-L137) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L136-L137)

```diff
-       e: () => wk,
-       g: () => Tk
+       d: () => Oh,
+       h: () => kh
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L139` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L139) · [Before (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L139)

```diff
-     var Xk = Ck(10969);
+     var xh = Bh(10688);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L158)

```diff
-   54928: (kk, ek, Ck) => {
+   54807: (hh, bh, Bh) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L160)

```diff
-       d: () => Tk,
+       b: () => kh,
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L173) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L173)

```diff
-   10969: (kk, ek, Ck) => {
+   10688: (hh, bh, Bh) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L177-L178` → after: `L177-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L177-L178) · [Before (L177-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L177-L178)

```diff
-       l: () => Yk,
-       o: () => Gk
+       j: () => nh,
+       l: () => Zh
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L180)

```diff
-     var Xk = Ck(26);
+     var xh = Bh(23);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L299)

```diff
-       Xk.k.Xd("hideBottomMessage", kk.text)
+       xh.i.OW("hideBottomMessage", hh.text)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L304-L305` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L304-L305) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L304-L305)

```diff
-       const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
-       Xk.k.Xd("showBottomMessage", {
+       const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
+       xh.i.OW("showBottomMessage", {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L312)

```diff
-   46025: (kk, ek, Ck) => {
+   45776: (hh, bh, Bh) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L324)

```diff
-       b: () => Tk,
+       d: () => kh,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L326)

```diff
-       f: () => Sk,
+       g: () => Vh,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L333)

```diff
-   54933: (kk, ek, Ck) => {
+   54815: (hh, bh, Bh) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L335` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L335) · [Before (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L335)

```diff
-       return ek < 0 || kk < ek ? kk : kk - ek
+       return bh < 0 || hh < bh ? hh : hh - bh
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L338)

```diff
-       b: () => Xk
+       c: () => xh
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L341)

```diff
-   13933: (kk, ek, Ck) => {
+   13758: (hh, bh, Bh) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L343)

```diff
-       d: () => wk
+       b: () => Oh
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L345-L347` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L345-L347) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L345-L347)

```diff
-     var Xk = Ck(21),
-       Sk = Ck(1165),
-       Tk = Ck(116);
+     var xh = Bh(19),
+       Vh = Bh(1109),
+       kh = Bh(87);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L350-L351` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L350-L351) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L350-L351)

```diff
-       const kk = Xk.b.get("clientEscMenuOptions");
-       return Xk.b.get("isTouchScreen") || (0, Tk.isMobile)() ? (0, Sk.u)(kk) : kk.mouseSensitivity
+       const hh = xh.d.get("clientEscMenuOptions");
+       return xh.d.get("isTouchScreen") || (0, kh.isMobile)() ? (0, Vh.v)(hh) : hh.mouseSensitivity
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L354)

```diff
-   54926: (kk, ek, Ck) => {
+   54799: (hh, bh, Bh) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L356-L357` → after: `L356-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L356-L357) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L356-L357)

```diff
-       b: () => Xk,
-       d: () => Sk
+       c: () => xh,
+       f: () => Vh
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L366)

```diff
-   44655: (kk, ek, Ck) => {
+   44404: (hh, bh, Bh) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L368-L370` → after: `L368-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L368-L370) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L368-L370)

```diff
-       d: () => Vk,
-       h: () => Gk,
-       l: () => ik
+       c: () => Rh,
+       f: () => Zh,
+       h: () => vh
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L372-L373` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L372-L373) · [Before (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L372-L373)

```diff
-     var Xk = Ck(1573),
-       Sk = Ck(44626);
+     var xh = Bh(1535),
+       Vh = Bh(44382);
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L379` → after: `L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L379) · [Before (L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L379)

```diff
-       if (Ck === Sk.Fc) return;
+       if (Bh === Vh.Hc) return;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L384)

```diff
-       return (0, Xk.e)(Gk, !1, ik === Sk.Xd ? null : ik)
+       return (0, xh.c)(Zh, !1, vh === Vh.Vd ? null : vh)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L389)

```diff
-       if (Xk.length > Sk.Gb) return !1;
+       if (xh.length > Vh.ub) return !1;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L396)

```diff
-       if (wk === Sk.Fc) return;
+       if (Oh === Vh.Hc) return;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L401)

```diff
-   40029: (kk, ek, Ck) => {
+   39663: (hh, bh, Bh) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L403` → after: `L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L403) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L403)

```diff
-       d: () => ik,
+       c: () => vh,
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L406)

```diff
-     var Xk = Ck(21);
+     var xh = Bh(19);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L413)

```diff
-       return null === (kk = Xk.b.get("showDistantNametags")) || void 0 === kk || kk
+       return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L422)

```diff
-       }()) && void 0 !== kk ? kk : ik() ? 0 : Sk
+       }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L425)

```diff
-   46023: (kk, ek, Ck) => {
+   45768: (hh, bh, Bh) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L431` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L431) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L431)

```diff
-       drainTextRerasters: () => aY.b,
+       drainTextRerasters: () => Jo.c,
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L438-L439` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L438-L439) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L438-L439)

```diff
-       loadTextIcons: () => aY.c,
-       rasterText: () => ZY.e,
+       loadTextIcons: () => Jo.g,
+       rasterText: () => Io.c,
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L443-L444` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L443-L444) · [Before (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L443-L444)

```diff
-       setTextHost: () => aY.q,
-       setTextLocalPlayer: () => aY.r,
+       setTextHost: () => Jo.o,
+       setTextLocalPlayer: () => Jo.p,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L449-L450` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L449-L450) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L449-L450)

```diff
-       textChanged: () => aY.w,
-       warmText: () => ZY.j,
+       textChanged: () => Jo.t,
+       warmText: () => Io.h,
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L454-L457` → after: `L454-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L454-L457) · [Before (L454-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L454-L457)

```diff
-     var Xk = Ck(83),
-       Sk = (Ck(42957), Ck(1369)),
-       Tk = Ck(43165),
-       wk = Ck(156);
+     var xh = Bh(66),
+       Vh = (Bh(42740), Bh(1334)),
+       kh = Bh(42930),
+       Oh = Bh(133);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L459-L474` → after: `L459-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L459-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L459-L474) · [Before (L459-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L459-L474)

```diff
-     var Gk = Ck(26),
-       Vk = Ck(7056),
-       Yk = Ck(43160),
-       dk = Ck(1627),
-       uk = Ck(422),
-       Kk = Ck(164),
-       Qk = Ck(428);
-     const Jk = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Qk.n.map((kk => `${kk} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
-     var Pk = Ck(8610),
-       xk = Ck(42553),
-       ck = Ck(44626);
-     const Ak = ck.Jb / 4,
-       yk = ck.o.PlaySound,
-       Uk = ck.o.SoundReset,
-       Rk = Pk.sb.ReplayFailed,
-       lk = Pk.sb.RecorderEvent;
+     var Zh = Bh(23),
+       Rh = Bh(6909),
+       nh = Bh(42925),
+       oh = Bh(1578),
+       Wh = Bh(402),
+       Th = Bh(138),
+       Hh = Bh(410);
+     const th = [...["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Hh.j.map((hh => `${hh} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", "S … [truncated]
+     var fh = Bh(8389),
+       Xh = Bh(42340),
+       Kh = Bh(44382);
+     const mh = Kh.Bb / 4,
+       wh = Kh.n.PlaySound,
+       lh = Kh.n.SoundReset,
+       Ch = fh.lb.ReplayFailed,
+       ih = fh.lb.RecorderEvent;
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L478` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L478) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L478)

```diff
-         this.core = kk, this.memory = ek, this.audio = Ck, this.serverIds = new Int32Array(256).fill(ck.$c), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
+         this.core = hh, this.memory = bh, this.audio = Bh, this.serverIds = new Int32Array(256).fill(Kh.dd), this.kinds = new Uint16Array(256), this.idStr = new Array(256).fill(null), this.indexById = new Map, this.queries = void 0, this.buffer = null, this.viewPtr = -1, this.vie … [truncated]
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L483)

```diff
-         return this.scratchPtr < 0 && (this.scratchPtr = this.core.lkk(), this.ensureViews()), this.scratchPtr
+         return this.scratchPtr < 0 && (this.scratchPtr = this.core.Khh(), this.ensureViews()), this.scratchPtr
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L496)

```diff
-         return ck.u.localId(this.apiView, 0)
+         return Kh.r.localId(this.apiView, 0)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L499)

```diff
-         return ck.u.localDeaths(this.apiView, 0)
+         return Kh.r.localDeaths(this.apiView, 0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L503-L505` → after: `L503-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L503-L505) · [Before (L503-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L503-L505)

```diff
-           ek = ck.u.entRenderPtr(kk, 0),
-           Ck = ck.u.entVisPtr(kk, 0),
-           Xk = ck.u.entCapacity(kk, 0);
+           bh = Kh.r.entRenderPtr(hh, 0),
+           Bh = Kh.r.entVisPtr(hh, 0),
+           xh = Kh.r.entCapacity(hh, 0);
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L510)

```diff
-           this.renderCapacity = kk && Sk ? Xk : 0, this.render = kk && Sk ? kk : new Float32Array(0), this.vis = kk && Sk ? Sk : new Uint8Array(0)
+           this.renderCapacity = hh && Vh ? xh : 0, this.render = hh && Vh ? hh : new Float32Array(0), this.vis = hh && Vh ? Vh : new Uint8Array(0)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L515` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L515) · [Before (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L515)

```diff
-           return (0, xk.r)(kk, this.memory().buffer, ek, Ck, Xk)
+           return (0, Xh.q)(hh, this.memory().buffer, bh, Bh, xh)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L522` → after: `L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L522) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L522)

```diff
-           return (0, xk.g)(this.memory().buffer, kk, ek, Ck, Xk)
+           return (0, Xh.f)(this.memory().buffer, hh, bh, Bh, xh)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L530` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L530) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L530)

```diff
-         return (null === Xk || void 0 === Xk ? void 0 : Xk.buffer) === this.memory().buffer && Xk.byteOffset === Ck && Xk.byteLength >= kk ? Xk : (this.scratchView = this.memoryData(Ck, kk, 8, ek), this.scratchView)
+         return (null === xh || void 0 === xh ? void 0 : xh.buffer) === this.memory().buffer && xh.byteOffset === Bh && xh.byteLength >= hh ? xh : (this.scratchView = this.memoryData(Bh, hh, 8, bh), this.scratchView)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L533` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L533) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L533)

```diff
-         this.keepCorruption(new xk.d(kk))
+         this.keepCorruption(new Xh.c(hh))
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L536)

```diff
-         if (!(kk instanceof xk.d)) throw kk;
+         if (!(hh instanceof Xh.c)) throw hh;
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L554-L555` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L554-L555) · [Before (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L554-L555)

```diff
-             Sk = Vk + Pk.pb;
-           if (Ck === ck.o.EntitySpawned) {
+             Vh = Rh + fh.jb;
+           if (Bh === Kh.n.EntitySpawned) {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L557-L561` → after: `L557-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L557-L561) · [Before (L557-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L557-L561)

```diff
-             if (Xk !== ck.Lb.BYTES) throw qk(Ck, Vk, Xk);
-             const kk = ck.Lb.serverId(Tk, Sk);
-             this.spawned(kk, ck.Lb.index(Tk, Sk), ck.Lb.kind(Tk, Sk)), null === (wk = ek.entityAdded) || void 0 === wk || wk.call(ek, kk)
-           } else if ((Ck === ck.o.ChunkSlot || Ck === ck.o.EntityInfoChanged) && !(0, ck.ne)(Ck, Tk, Sk, Xk, ek)) throw qk(Ck, Vk, Xk);
-           Vk = Sk + (0, Pk.ff)(Xk)
+             if (xh !== Kh.Ib.BYTES) throw Ih(Bh, Rh, xh);
+             const hh = Kh.Ib.serverId(kh, Vh);
+             this.spawned(hh, Kh.Ib.index(kh, Vh), Kh.Ib.kind(kh, Vh)), null === (Oh = bh.entityAdded) || void 0 === Oh || Oh.call(bh, hh)
+           } else if ((Bh === Kh.n.ChunkSlot || Bh === Kh.n.EntityInfoChanged) && !(0, Kh.ne)(Bh, kh, Vh, xh, bh)) throw Ih(Bh, Rh, xh);
+           Rh = Vh + (0, fh.Ce)(xh)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L567` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L567) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L567)

```diff
-           throw Gk instanceof xk.d && (this.corruption ??= Gk), Gk
+           throw Zh instanceof Xh.c && (this.corruption ??= Zh), Zh
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L576-L578` → after: `L576-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L576-L578) · [Before (L576-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L576-L578)

```diff
-             Tk = Sk + Pk.pb;
-           if ((65535 & kk) === ck.o.EntityDespawned && kk >>> 16 === ck.Lb.BYTES) {
-             const kk = ck.Lb.serverId(Ck, Tk);
+             kh = Vh + fh.jb;
+           if ((65535 & hh) === Kh.n.EntityDespawned && hh >>> 16 === Kh.Ib.BYTES) {
+             const hh = Kh.Ib.serverId(Bh, kh);
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L580)

```diff
-             if (this.despawned(kk, ck.Lb.index(Ck, Tk))) null === (Xk = ek.entityRemoved) || void 0 === Xk || Xk.call(ek, kk)
+             if (this.despawned(hh, Kh.Ib.index(Bh, kh))) null === (xh = bh.entityRemoved) || void 0 === xh || xh.call(bh, hh)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L582` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L582) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L582)

```diff
-           Sk = Tk + (0, Pk.ff)(kk >>> 16)
+           Vh = kh + (0, fh.Ce)(hh >>> 16)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L599)

```diff
-             Zk = pk + Pk.pb,
+             ph = Yh + fh.jb,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L603-L604` → after: `L603-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L603-L604) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L603-L604)

```diff
-             let Vk = Zk + (0, Pk.ff)(fk);
-             for (ik++; Vk < Xk && ik < Sk.length && Tk[ik] === Vk && Gk.joins(Sk[ik]);) Vk += Pk.pb + (0, Pk.ff)(wk.getUint32(Vk, !0) >>> 16), ik++;
+             let Rh = ph + (0, fh.Ce)(Lh);
+             for (vh++; Rh < xh && vh < Vh.length && kh[vh] === Rh && Zh.joins(Vh[vh]);) Rh += fh.jb + (0, fh.Ce)(Oh.getUint32(Rh, !0) >>> 16), vh++;
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L614` → after: `L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L614) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L614)

```diff
-           else if (nk === Pk.sb.LocalPlayerBound) {
+           else if (Qh === fh.lb.LocalPlayerBound) {
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L616` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L616) · [Before (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L616)

```diff
-             if (fk !== Pk.ic) throw qk(nk, pk, fk);
+             if (Lh !== fh.Xb) throw Ih(Qh, Yh, Lh);
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L618` → after: `L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L618) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L618)

```diff
-           } else if (nk === Pk.sb.LocalHurt) {
+           } else if (Qh === fh.lb.LocalHurt) {
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L620)

```diff
-             if (fk !== Pk.gc) throw qk(nk, pk, fk);
+             if (Lh !== fh.Wb) throw Ih(Qh, Yh, Lh);
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L622)

```diff
-           } else if (nk === Pk.sb.AttackHit) {
+           } else if (Qh === fh.lb.AttackHit) {
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L624)

```diff
-             if (fk !== Pk.n) throw qk(nk, pk, fk);
+             if (Lh !== fh.m) throw Ih(Qh, Yh, Lh);
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L629-L630` → after: `L629-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L629-L630) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L629-L630)

```diff
-             null === (dk = ek.attackHit) || void 0 === dk || dk.call(ek, kk, Ck, Xk, 0 !== (Sk & Pk.C.Crit), 0 !== (Sk & Pk.C.HitSelf))
-           } else if (nk === Pk.sb.PhysicsType) {
+             null === (oh = bh.attackHit) || void 0 === oh || oh.call(bh, hh, Bh, xh, 0 !== (Vh & fh.y.Crit), 0 !== (Vh & fh.y.HitSelf))
+           } else if (Qh === fh.lb.PhysicsType) {
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L632` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L632) · [Before (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L632)

```diff
-             if (fk !== Pk.Kc) throw qk(nk, pk, fk);
+             if (Lh !== fh.yc) throw Ih(Qh, Yh, Lh);
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L634` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L634) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L634)

```diff
-           } else if (nk === Pk.sb.VehicleEffect) {
+           } else if (Qh === fh.lb.VehicleEffect) {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L639` → after: `L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L639) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L639)

```diff
-           } else if (nk === Pk.sb.ZoomChanged) {
+           } else if (Qh === fh.lb.ZoomChanged) {
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L641` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L641) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L641)

```diff
-             if (fk !== Pk.Re) throw qk(nk, pk, fk);
+             if (Lh !== fh.me) throw Ih(Qh, Yh, Lh);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L643` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L643) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L643)

```diff
-           } else if (nk === Pk.sb.ZoomDisabled) {
+           } else if (Qh === fh.lb.ZoomDisabled) {
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L647` → after: `L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L647) · [Before (L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L647)

```diff
-           } else if (nk === Pk.sb.BhopDisabled) {
+           } else if (Qh === fh.lb.BhopDisabled) {
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L651)

```diff
-           } else if (nk === Pk.sb.GameCamera) {
+           } else if (Qh === fh.lb.GameCamera) {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L654` → after: `L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L654) · [Before (L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L654)

```diff
-           } else if (nk === ck.o.ChunkSlot || nk === ck.o.EntityInfoChanged);
+           } else if (Qh === Kh.n.ChunkSlot || Qh === Kh.n.EntityInfoChanged);
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L662` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L662) · [Before (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L662)

```diff
-           } else if (nk >= ck.jd && nk <= ck.md && nk !== Pk.sb.EnvLighting) {
+           } else if (Qh >= Kh.od && Qh <= Kh.rd && Qh !== fh.lb.EnvLighting) {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L670` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L670) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L670)

```diff
-           pk = Zk + (0, Pk.ff)(fk)
+           Yh = ph + (0, fh.Ce)(Lh)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L677)

```diff
-         const ek = ck.u.audioViewPtr(this.apiView, 0),
+         const bh = Kh.r.audioViewPtr(this.apiView, 0),
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L680` → after: `L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L680) · [Before (L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L680)

```diff
-         (null === (kk = Xk) || void 0 === kk ? void 0 : kk.buffer) === Ck && Xk.byteOffset === ek || (Xk = (0, xk.g)(Ck, ek, ck.y.BYTES, 8, "the audio view"), this.audioView = Xk), Xk && this.audio.applyListener(Xk)
+         (null === (hh = xh) || void 0 === hh ? void 0 : hh.buffer) === Bh && xh.byteOffset === bh || (xh = (0, Xh.f)(Bh, bh, Kh.s.BYTES, 8, "the audio view"), this.audioView = xh), xh && this.audio.applyListener(xh)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L683` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L683) · [Before (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L683)

```diff
-         return this.indexById.get("number" === typeof kk ? kk : +kk)
+         return this.indexById.get("number" === typeof hh ? hh : +hh)
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L686)

```diff
-         return kk !== ck.$c && kk === ck.u.localId(this.apiView, 0)
+         return hh !== Kh.dd && hh === Kh.r.localId(this.apiView, 0)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L690` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L690) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L690)

```diff
-         return this.readPosition("number" === typeof kk ? kk : +kk, ek) ? ek : null
+         return this.readPosition("number" === typeof hh ? hh : +hh, bh) ? bh : null
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L695` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L695) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L695)

```diff
-           for (let kk = 0; kk < 3; kk++) ek[kk] = ck.u.localPos(Ck, 0, kk);
+           for (let hh = 0; hh < 3; hh++) bh[hh] = Kh.r.localPos(Bh, 0, hh);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L705)

```diff
-         for (let Tk = 0; Tk < 3; Tk++) ek[Tk] = this.render[Sk + Tk] + ck.u.origin(Ck, 0, Tk);
+         for (let kh = 0; kh < 3; kh++) bh[kh] = this.render[Vh + kh] + Kh.r.origin(Bh, 0, kh);
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L720)

```diff
-         return void 0 === ek ? this.isLocal("number" === typeof kk ? kk : +kk) ? "Player" : null : fk(this.kinds[ek])
+         return void 0 === bh ? this.isLocal("number" === typeof hh ? hh : +hh) ? "Player" : null : Lh(this.kinds[bh])
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L723` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L723) · [Before (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L723)

```diff
-         if (ek >= 1048576) throw new xk.d(`entity ${kk} spawned at index ${ek}`);
+         if (bh >= 1048576) throw new Xh.c(`entity ${hh} spawned at index ${bh}`);
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L728` → after: `L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L728) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L728)

```diff
-         return this.indexById.get(kk) === ek && (this.indexById.delete(kk), Ck = !0), ek < this.serverIds.length && this.serverIds[ek] === kk && (this.serverIds[ek] = ck.$c, this.kinds[ek] = 0, this.idStr[ek] = null), Ck
+         return this.indexById.get(hh) === bh && (this.indexById.delete(hh), Bh = !0), bh < this.serverIds.length && this.serverIds[bh] === hh && (this.serverIds[bh] = Kh.dd, this.kinds[bh] = 0, this.idStr[bh] = null), Bh
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L735)

```diff
-         const Xk = new Int32Array(Ck).fill(ck.$c);
+         const xh = new Int32Array(Bh).fill(Kh.dd);
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L747` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L747) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L747)

```diff
-         this.buffer = kk, this.viewPtr < 0 && (this.viewPtr = this.core.e_()), this.view = new DataView(kk, this.viewPtr, ck.u.BYTES), this.rereadDirectory()
+         this.buffer = hh, this.viewPtr < 0 && (this.viewPtr = this.core.G9()), this.view = new DataView(hh, this.viewPtr, Kh.r.BYTES), this.rereadDirectory()
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L752` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L752) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L752)

```diff
-       return kk >>> ck.e === ck.q.Item
+       return hh >>> Kh.c === Kh.o.Item
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L757-L763` → after: `L757-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L757-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L757-L763) · [Before (L757-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L757-L763)

```diff
-       const Xk = kk & ck.g;
-       switch (kk >>> ck.e) {
-         case ck.q.Lifeform:
-           return null !== (ek = uk.i[Xk]) && void 0 !== ek ? ek : null;
-         case ck.q.Throwable:
-           return null !== (Ck = Jk[Xk]) && void 0 !== Ck ? Ck : null;
-         case ck.q.Mesh:
+       const xh = hh & Kh.f;
+       switch (hh >>> Kh.c) {
+         case Kh.o.Lifeform:
+           return null !== (bh = Wh.h[xh]) && void 0 !== bh ? bh : null;
+         case Kh.o.Throwable:
+           return null !== (Bh = th[xh]) && void 0 !== Bh ? Bh : null;
+         case Kh.o.Mesh:
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L765` → after: `L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L765) · [Before (L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L765)

```diff
-         case ck.q.Audio:
+         case Kh.o.Audio:
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L767` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L767) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L767)

```diff
-         case ck.q.Item:
+         case Kh.o.Item:
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L776` → after: `L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L776) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L776)

```diff
-       if (Ck < Pk.te.HEAD_BYTES) return null;
+       if (Bh < fh.Nd.HEAD_BYTES) return null;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L780-L781` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L780-L781) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L780-L781)

```diff
-         wk = Pk.te.HEAD_BYTES + (0, Pk.ff)(Sk);
-       if (Xk !== Pk.te.UPDATE && Xk !== Pk.te.REMOVE || Sk > Ck || wk + Tk > Ck) return null;
+         Oh = fh.Nd.HEAD_BYTES + (0, fh.Ce)(Vh);
+       if (xh !== fh.Nd.UPDATE && xh !== fh.Nd.REMOVE || Vh > Bh || Oh + kh > Bh) return null;
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L788` → after: `L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L788) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L788)

```diff
-         name: ik(Pk.te.HEAD_BYTES, Sk),
+         name: vh(fh.Nd.HEAD_BYTES, Vh),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L794-L805` → after: `L794-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L794-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L794-L805) · [Before (L794-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L794-L805)

```diff
-       return new xk.d(`event ${kk} at ${ek} of ${Ck} bytes`)
-     }
-     var bk = Ck(43343),
-       rk = Ck(745),
-       Mk = Ck(44726);
-     var jk = Ck(14307),
-       Lk = Ck(43188),
-       zk = Ck(2778),
-       hk = Ck(13626),
-       Dk = Ck(45069),
-       Ek = Ck(2713),
-       sk = Ck(43094);
+       return new Xh.c(`event ${hh} at ${bh} of ${Bh} bytes`)
+     }
+     var Jh = Bh(43086),
+       Sh = Bh(734),
+       ah = Bh(44466);
+     var Nh = Bh(14167),
+       gh = Bh(42950),
+       Fh = Bh(2662),
+       sh = Bh(13467),
+       qh = Bh(44801),
+       zh = Bh(2598),
+       ch = Bh(42866);
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L842` → after: `L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L842) · [Before (L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L842)

```diff
-     var Qe = Ck(43386);
+     var Hb = Bh(43127);
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L847` → after: `L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L847)

```diff
-       return Math.abs(ek - Sk) < 1e-9 ? ek : Sk
+       return Math.abs(bh - Vh) < 1e-9 ? bh : Vh
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L851` → after: `L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L851) · [Before (L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L851)

```diff
-         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.vy = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
+         this.phase = null, this.outMs = 0, this.holdMs = 0, this.inMs = 0, this.fC = 0, this.sinceTurnMs = 1 / 0, this.clearMs = 1 / 0, this.waiting = null, this.screen = {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L896)

```diff
-           this.phase = "hold", this.vy = 0, Xk = Math.max(0, kk - Sk), Ck = !0
+           this.phase = "hold", this.fC = 0, xh = Math.max(0, hh - Vh), Bh = !0
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L900-L901)

```diff
-           this.vy += Xk;
-           const kk = Math.min(this.vy - this.holdMs, this.sinceTurnMs - Ce);
+           this.fC += xh;
+           const hh = Math.min(this.fC - this.holdMs, this.sinceTurnMs - bb);
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L909-L910` → after: `L909-L910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L909-L910) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L909-L910)

```diff
-       rD: 0,
-       zD: 0
+       YF: 0,
+       SF: 0
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L946` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L946) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L946)

```diff
-       return "string" === typeof kk ? kk : ye(kk, 3) ? Ze(kk) : void 0
+       return "string" === typeof hh ? hh : wb(hh, 3) ? pb(hh) : void 0
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L972` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L972) · [Before (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L972)

```diff
-       if (void 0 !== kk) return "string" === typeof kk ? Re.includes(kk) ? kk : void 0 : ye(kk, 4) ? [ne(kk[0], 0, 1, 0), ne(kk[1], de, ue, 0), ne(kk[2], 0, 1, 1), ne(kk[3], de, ue, 1)] : "linear"
+       if (void 0 !== hh) return "string" === typeof hh ? Cb.includes(hh) ? hh : void 0 : wb(hh, 4) ? [Qb(hh[0], 0, 1, 0), Qb(hh[1], ob, Wb, 0), Qb(hh[2], 0, 1, 1), Qb(hh[3], ob, Wb, 1)] : "linear"
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L992` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L992) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L992)

```diff
-         holdMs: ne(null !== (ek = kk.holdMs) && void 0 !== ek ? ek : 0, 0, Ck, 0),
+         holdMs: Qb(null !== (bh = hh.holdMs) && void 0 !== bh ? bh : 0, 0, Bh, 0),
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1029-L1030` → after: `L1029-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1029-L1030)

```diff
-     var te = Ck(43388),
-       We = Ck(4198);
+     var jb = Bh(43130),
+       eb = Bh(4644);
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1038` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1038) · [Before (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1038)

```diff
-       return null !== (Ck = kk.fov) && void 0 !== Ck ? Ck : ek.getDefaultFov()
+       return null !== (Bh = hh.fov) && void 0 !== Bh ? Bh : bh.getDefaultFov()
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1053)

```diff
-         this.settings = kk, this.fd = ek, this.targets = Ck, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.rM = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
+         this.settings = hh, this.IW = bh, this.targets = Bh, this.base = void 0, this.closestDistance = void 0, this.furthestDistance = void 0, this.goal = void 0, this.framedTargets = !1, this.smoothed = [0, 0, 0, 0, 0, 0], this.gJ = [0, 0, 0, 0, 0, 0], this.started = !1, this.a … [truncated]
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1057-L1060` → after: `L1057-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1057-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1057-L1060) · [Before (L1057-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1057-L1060)

```diff
-           heading: (0, sk.o)((0, Ek.h)(null !== (Sk = kk.viewHeading) && void 0 !== Sk ? Sk : 0)),
-           pitch: (0, sk.h)((0, Ek.h)(null !== (Tk = kk.viewElevation) && void 0 !== Tk ? Tk : 45))
-         }, this.closestDistance = null !== (wk = kk.closestDistance) && void 0 !== wk ? wk : Math.min(6, null !== (ik = kk.furthestDistance) && void 0 !== ik ? ik : 1 / 0), this.furthestDistance = null !== (Gk = kk.furthestDistance) && void 0 !== Gk ? Gk : Math.max(64, this.close … [truncated]
-         const Vk = (0, sk.g)(this.base.heading, this.base.pitch, this.forward),
+           heading: (0, ch.r)((0, zh.e)(null !== (Vh = hh.viewHeading) && void 0 !== Vh ? Vh : 0)),
+           pitch: (0, ch.i)((0, zh.e)(null !== (kh = hh.viewElevation) && void 0 !== kh ? kh : 45))
+         }, this.closestDistance = null !== (Oh = hh.closestDistance) && void 0 !== Oh ? Oh : Math.min(6, null !== (vh = hh.furthestDistance) && void 0 !== vh ? vh : 1 / 0), this.furthestDistance = null !== (Zh = hh.furthestDistance) && void 0 !== Zh ? Zh : Math.max(64, this.close … [truncated]
+         const Rh = (0, ch.f)(this.base.heading, this.base.pitch, this.forward),
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1067-L1070` → after: `L1067-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1067-L1070) · [Before (L1067-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1067-L1070)

```diff
-         this.placeGoal(null !== (Xk = this.settings.fov) && void 0 !== Xk ? Xk : this.fd.getBaseFov()), this.goal[4] = (0, sk.u)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
-         const Tk = null !== (Sk = this.settings.smoothMs) && void 0 !== Sk ? Sk : 400;
-         !this.started || Tk < 1 ? (He(this.goal, this.smoothed), this.rM.fill(0), this.started = !0) : me(this.smoothed, this.rM, this.goal, Tk, kk), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, sk.h)(this.smoothed[5]), ek.apply(this.angles, Ck);
-         const wk = (0, sk.g)(Ck.heading, Ck.pitch, this.forward);
+         this.placeGoal(null !== (xh = this.settings.fov) && void 0 !== xh ? xh : this.IW.getBaseFov()), this.goal[4] = (0, ch.v)(this.smoothed[4], this.base.heading), this.goal[5] = this.base.pitch;
+         const kh = null !== (Vh = this.settings.smoothMs) && void 0 !== Vh ? Vh : 400;
+         !this.started || kh < 1 ? (Gb(this.goal, this.smoothed), this.gJ.fill(0), this.started = !0) : Pb(this.smoothed, this.gJ, this.goal, kh, hh), this.angles.heading = this.smoothed[4], this.angles.pitch = (0, ch.i)(this.smoothed[5]), bh.apply(this.angles, Bh);
+         const Oh = (0, ch.f)(Bh.heading, Bh.pitch, this.forward);
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1072` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1072) · [Before (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1072)

```diff
-         Ck.fov = ve(this.settings, this.fd)
+         Bh.fov = yb(this.settings, this.IW)
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1075` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1075) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1075)

```diff
-         kk instanceof Oe && (He(kk.goal, this.goal), He(kk.smoothed, this.smoothed), He(kk.rM, this.rM), this.framedTargets = kk.framedTargets, this.started = kk.started)
+         hh instanceof rb && (Gb(hh.goal, this.goal), Gb(hh.smoothed, this.smoothed), Gb(hh.gJ, this.gJ), this.framedTargets = hh.framedTargets, this.started = hh.started)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1078` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1078) · [Before (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1078)

```diff
-         this.rM.fill(0), this.started = !1
+         this.gJ.fill(0), this.started = !1
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1089` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1089) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1089)

```diff
-           const kk = this.targets.aimPoint(this.fd.localPlayerId);
+           const hh = this.targets.aimPoint(this.IW.localPlayerId);
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1105-L1108` → after: `L1105-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1105-L1108) · [Before (L1105-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1105-L1108)

```diff
-         const Tk = Math.tan((0, Ek.h)(kk) / 2),
-           wk = Math.atan(Tk * (!0 === this.settings.letterbox ? We.g : 1)),
-           ik = Math.atan(Tk * this.fd.getAspectRatio()),
-           Gk = (Sk + (null !== (ek = this.settings.padding) && void 0 !== ek ? ek : 2)) / Math.sin(Math.min(wk, ik));
+         const kh = Math.tan((0, zh.e)(hh) / 2),
+           Oh = Math.atan(kh * (!0 === this.settings.letterbox ? eb.h : 1)),
+           vh = Math.atan(kh * this.IW.getAspectRatio()),
+           Zh = (Vh + (null !== (bh = this.settings.padding) && void 0 !== bh ? bh : 2)) / Math.sin(Math.min(Oh, vh));
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1120` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1120) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1120)

```diff
-         this.limits = kk, this.yawOffset = 0, this.pitchOffset = 0, this.gI = 0, this.pointedAt = null
+         this.limits = hh, this.yawOffset = 0, this.pitchOffset = 0, this.mD = 0, this.pointedAt = null
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1123` → after: `L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1123) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1123)

```diff
-         this.limits && (this.yawOffset = kk.yawOffset, this.pitchOffset = kk.pitchOffset, this.gI = kk.gI)
+         this.limits && (this.yawOffset = hh.yawOffset, this.pitchOffset = hh.pitchOffset, this.mD = hh.mD)
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1128-L1130` → after: `L1128-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1128-L1130) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1128-L1130)

```diff
-         const Xk = Number.isFinite(ek.rD) ? ek.rD : 0,
-           Sk = Number.isFinite(ek.zD) ? ek.zD : 0;
-         if (ek.pointedAt) this.gI = 0, this.pointedAt = {
+         const xh = Number.isFinite(bh.YF) ? bh.YF : 0,
+           Vh = Number.isFinite(bh.SF) ? bh.SF : 0;
+         if (bh.pointedAt) this.mD = 0, this.pointedAt = {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1134` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1134) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1134)

```diff
-         else if (0 !== Xk || 0 !== Sk) this.gI = 0, this.yawOffset += Xk, this.pitchOffset += Sk;
+         else if (0 !== xh || 0 !== Vh) this.mD = 0, this.yawOffset += xh, this.pitchOffset += Vh;
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1136-L1137` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1136-L1137) · [Before (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1136-L1137)

```diff
-           const ek = Math.max(0, this.gI + kk - 200) - Math.max(0, this.gI - 200);
-           if (this.gI += kk, void 0 !== Ck.returnMs && ek > 0) {
+           const bh = Math.max(0, this.mD + hh - 200) - Math.max(0, this.mD - 200);
+           if (this.mD += hh, void 0 !== Bh.returnMs && bh > 0) {
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1145` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1145) · [Before (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1145)

```diff
-         if (kk.maxYaw >= 180) this.yawOffset = (0, sk.r)(0, this.yawOffset);
+         if (hh.maxYaw >= 180) this.yawOffset = (0, ch.u)(0, this.yawOffset);
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1147` → after: `L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1147) · [Before (L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1147)

```diff
-           const ek = (0, Ek.h)(kk.maxYaw);
+           const bh = (0, zh.e)(hh.maxYaw);
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js` (Changed code · before: `L1150` → after: `L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1...build/preprod.bloxd.io/vzkonn.8dead62b#diff-d5a9db6f98e266ac5e5e3706e17624f51f7351618d3542009df4173f175d5226) · [After (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vzkonn.8dead62b/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1150) · [Before (L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a38b1ba6d6f3cdee3b35f326c863e483f9b98fe1/bundles/preprod.bloxd.io/chunks/js/wasmClientGame.js#L1150)

```diff
-         const ek = (0, Ek.h)(kk.maxPitch);
+         const bh = (0, zh.e)(hh.maxPitch);
```
