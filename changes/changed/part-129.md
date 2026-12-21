# Changed — Bundle Modifications Report (Part 129 / 145)

- **Updated at**: `2026-12-21T13:26 JST`
- **Part**: `129 / 145` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 128](part-128.md) · [Part 130 →](part-130.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (wnn0nb.b9159c50 → dgk76.0ac415f8 · continued)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (179 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab)

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1773` → after: `L1773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1773)

```diff
-         this.flows.tR();
+         this.flows.vA();
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1775-L1776` → after: `L1775-L1776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776) · [Before (L1775-L1776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1775-L1776)

```diff
-         this.replay.addFpsSample(ye && Ne && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Pe : null);
-         const Ye = ye ? (0, pP.f)() : null;
+         this.replay.addFpsSample(Qk && jk && this.framesThisTick > 0 ? 1e3 * this.framesThisTick / Rk : null);
+         const wk = Qk ? (0, tR.e)() : null;
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1778` → after: `L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1778)

```diff
-         (null !== Ye && this.replay.addPingSample(Ye), this.framesThisTick = 0, this.lastTickMs = ee, this.ticks++, this.ticks % 2 === 0) && (ye && (this.inputSinceActiveMarker || !0 === (null === (te = (0, oP.b)()) || void 0 === te ? void 0 : te.isHeld())) && this.replay.addRepl … [truncated]
+         (null !== wk && this.replay.addPingSample(wk), this.framesThisTick = 0, this.lastTickMs = kk, this.ticks++, this.ticks % 2 === 0) && (Qk && (this.inputSinceActiveMarker || !0 === (null === (Tk = (0, iR.d)()) || void 0 === Tk ? void 0 : Tk.isHeld())) && this.replay.addRepl … [truncated]
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1782-L1786` → after: `L1782-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786) · [Before (L1782-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1782-L1786)

```diff
-     var SN = Ne(42448),
-       ZN = Ne(1565),
-       jN = Ne(1541),
-       KN = Ne(42452),
-       zN = Ne(42528);
+     var qj = jk(42681),
+       nj = jk(1556),
+       Kj = jk(1543),
+       aj = jk(42689),
+       pj = jk(42776);
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1805` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805) · [Before (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1805)

```diff
-       return KN.c.fetch(ee, {
+       return aj.h.fetch(kk, {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1811` → after: `L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811) · [Before (L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1811)

```diff
-         signal: (0, ZN.x)(3e4)
+         signal: (0, nj.v)(3e4)
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1818` → after: `L1818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818) · [Before (L1818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1818)

```diff
-         this.uploadToken = ee, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Pe = … [truncated]
+         this.uploadToken = kk, this.url = void 0, this.post = void 0, this.isHidden = void 0, this.journal = void 0, this.queue = [], this.retries = [], this.refusedTokens = new Set, this.overflowWarned = !1, this.unloading = !1, this.sendScheduled = !1, this.url = null !== (Rk = … [truncated]
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1851-L1852` → after: `L1851-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852) · [Before (L1851-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1851-L1852)

```diff
-           Me = (0, KN.d)(JSON.stringify(Ne));
-         Ne.properties.length > SN.m || Ne.event.length > SN.i || kN(this.uploadToken) + Me > SN.b ? console.warn(`Session replay timeline event ${Ne.event.slice(0,SN.i)} is too large for index-server; dropped.`) : (this.queue.push({
+           rk = (0, aj.j)(JSON.stringify(jk));
+         jk.properties.length > qj.l || jk.event.length > qj.h || Fj(this.uploadToken) + rk > qj.c ? console.warn(`Session replay timeline event ${jk.event.slice(0,qj.h)} is too large for index-server; dropped.`) : (this.queue.push({
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1901` → after: `L1901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901) · [Before (L1901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1901)

```diff
-         for (; this.queue.length > 0 && Pe.length < SN.e && this.queue[0].uploadToken === ee.uploadToken && Ne + this.queue[0].bytes <= 32768;) {
+         for (; this.queue.length > 0 && Rk.length < qj.d && this.queue[0].uploadToken === kk.uploadToken && jk + this.queue[0].bytes <= 32768;) {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1918-L1919` → after: `L1918-L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919) · [Before (L1918-L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1918-L1919)

```diff
-         for (const ye of ee.events)(++ye.attempts < 3 ? Me : qe).push(ye);
-         qe.length > 0 && (this.settle(ee, qe), console.error(`Session replay timeline: dropped ${qe.length} events after 3 attempts.`)), this.rejournal(ee, Me), this.retries.push(...Me), this.trimToCap()
+         for (const Qk of kk.events)(++Qk.attempts < 3 ? rk : Yk).push(Qk);
+         Yk.length > 0 && (this.settle(kk, Yk), console.error(`Session replay timeline: dropped ${Yk.length} events after 3 attempts.`)), this.rejournal(kk, rk), this.retries.push(...rk), this.trimToCap()
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1930` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930) · [Before (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1930)

```diff
-           qe = await this.post(this.url, Me, (0, KN.d)(Me), Pe), ye = await (0, zN.h)(qe)
+           Yk = await this.post(this.url, rk, (0, aj.j)(rk), Rk), Qk = await (0, pj.e)(Yk)
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1934` → after: `L1934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934) · [Before (L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1934)

```diff
-         return "dropped" === ye.outcome ? console.error(`Session replay timeline upload failed with ${qe.status}; dropped ${ee.events.length} events.`) : "refused" === ye.outcome && console.warn(`Session replay timeline refused: ${ye.reason}; dropping this recording's events.`),  … [truncated]
+         return "dropped" === Qk.outcome ? console.error(`Session replay timeline upload failed with ${Yk.status}; dropped ${kk.events.length} events.`) : "refused" === Qk.outcome && console.warn(`Session replay timeline refused: ${Qk.reason}; dropping this recording's events.`),  … [truncated]
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1937-L1939` → after: `L1937-L1939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939) · [Before (L1937-L1939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1937-L1939)

```diff
-     var pN = Ne(42429),
-       AN = Ne(7338),
-       nN = Ne(1670);
+     var tj = jk(42659),
+       Xj = jk(7313),
+       xj = jk(1671);
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1956` → after: `L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956) · [Before (L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1956)

```diff
-                 supportedCompression: [qe.e.GZipJS],
+                 supportedCompression: [Yk.b.GZipJS],
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1973)

```diff
-           }(ee.posthog.projectApiKey), qe.h.init(ee.posthog.projectApiKey, Ge({
+           }(kk.posthog.projectApiKey), Yk.c.init(kk.posthog.projectApiKey, sk({
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1979-L1981` → after: `L1979-L1981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981) · [Before (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1979-L1981)

```diff
-             showsChat: (0, Me.B)(Ne),
-             showsInputs: (0, Me.D)(Ne),
-             allowAutomatedBrowsers: (0, AN.e)((0, AN.k)(), !1),
+             showsChat: (0, rk.K)(jk),
+             showsInputs: (0, rk.N)(jk),
+             allowAutomatedBrowsers: (0, Xj.c)((0, Xj.f)(), !1),
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1990)

```diff
-           })), te && qe.h.startSessionRecording({
+           })), Tk && Yk.c.startSessionRecording({
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L1992-L1993` → after: `L1992-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993) · [Before (L1992-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L1992-L1993)

```diff
-           }), this.expectedSessionId = Ne.recordingId, qe.h.onSessionId((ee => {
-             ee !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${ee} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
+           }), this.expectedSessionId = jk.recordingId, Yk.c.onSessionId((kk => {
+             kk !== this.expectedSessionId && console.warn(`Session replay: PostHog session ${kk} differs from recording ${this.expectedSessionId}; events carry recording_id.`)
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2006` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2006)

```diff
-               client_build: RP.b
+               client_build: ER.d
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2008)

```diff
-             qe.h.register(Me), null !== ee.videoStatus && qe.h.register({
+             Yk.c.register(rk), null !== kk.videoStatus && Yk.c.register({
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2010` → after: `L2010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010) · [Before (L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2010)

```diff
-             }), qe.h.setPersonProperties(Me, {
+             }), Yk.c.setPersonProperties(rk, {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2018` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018) · [Before (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2018)

```diff
-                 qe.h.register({
+                 Yk.c.register({
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2028` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028) · [Before (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2028)

```diff
-               }), AP.l.Dx("sessionReplayLowFps", {
+               }), XR.l.EA("sessionReplayLowFps", {
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2037` → after: `L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037) · [Before (L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2037)

```diff
-               }), AP.l.Dx("sessionReplayLowFps", {
+               }), XR.l.EA("sessionReplayLowFps", {
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2042)

```diff
-             dashboardHost: null !== (Pe = ee.posthog.dashboardHost) && void 0 !== Pe ? Pe : ee.posthog.apiHost,
+             dashboardHost: null !== (Rk = kk.posthog.dashboardHost) && void 0 !== Rk ? Rk : kk.posthog.apiHost,
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2044` → after: `L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044) · [Before (L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2044)

```diff
-             getSessionId: () => qe.h.get_session_id(),
+             getSessionId: () => Yk.c.get_session_id(),
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2053` → after: `L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053) · [Before (L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2053)

```diff
-         qe.h.capture(ee, Pe)
+         Yk.c.capture(kk, Rk)
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2056` → after: `L2056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056) · [Before (L2056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2056)

```diff
-         qe.h.capture(ee, Pe, {
+         Yk.c.capture(kk, Rk, {
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2062` → after: `L2062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062) · [Before (L2062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2062)

```diff
-         qe.h.capture(ee, Pe, {
+         Yk.c.capture(kk, Rk, {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2083` → after: `L2083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083) · [Before (L2083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2083)

```diff
-         qe.h.register({
+         Yk.c.register({
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2095)

```diff
-         this.heldMarkers.add(Me.p.videoPaused, {
+         this.heldMarkers.add(rk.s.videoPaused, {
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2101` → after: `L2101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101) · [Before (L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2101)

```diff
-         qe.h.stopSessionRecording(), qe.h.register({
+         Yk.c.stopSessionRecording(), Yk.c.register({
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2106` → after: `L2106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2106)

```diff
-         this.stopDomRecording(), qe.h.set_config({
+         this.stopDomRecording(), Yk.c.set_config({
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2115` → after: `L2115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2115)

```diff
-         return !(null === (ee = qe.h.sessionRecording) || void 0 === ee || !ee.started) && (re().rrweb.record.takeFullSnapshot(), !0)
+         return !(null === (kk = Yk.c.sessionRecording) || void 0 === kk || !kk.started) && (uk().rrweb.record.takeFullSnapshot(), !0)
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2134-L2135` → after: `L2134-L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135) · [Before (L2134-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2134-L2135)

```diff
-         this.clockMarked = this.addReplayMarker(Me.p.clock, {
-           epochMs: (0, pN.b)(),
+         this.clockMarked = this.addReplayMarker(rk.s.clock, {
+           epochMs: (0, tj.d)(),
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2145` → after: `L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145) · [Before (L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2145)

```diff
-         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || qe.h.sessionRecordingStarted()) && null !== (Pe = null === (Ne = qe.h.sessionRecording) || void 0 === Ne ? void 0 : Ne.tryAddCustomEvent(ee, Me)) && void 0 !== Pe && Pe
+         return (!(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]) || Yk.c.sessionRecordingStarted()) && null !== (Rk = null === (jk = Yk.c.sessionRecording) || void 0 === jk ? void 0 : jk.tryAddCustomEvent(kk, rk)) && void 0 !== Rk && Rk
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2148` → after: `L2148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148) · [Before (L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2148)

```diff
-         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Pe), qe.h.register(Pe), this.firstGameJoined || (this.firstGameJoined = !0, qe.h.setPersonProperties(void 0, {
+         this.unregisterGameContext(), this.gameContextKeys = Object.keys(Rk), Yk.c.register(Rk), this.firstGameJoined || (this.firstGameJoined = !0, Yk.c.setPersonProperties(void 0, {
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2165)

```diff
-         qe.h.register(ee), Pe && qe.h.setPersonProperties(ee)
+         Yk.c.register(kk), Rk && Yk.c.setPersonProperties(kk)
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2187-L2188` → after: `L2187-L2188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188) · [Before (L2187-L2188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2187-L2188)

```diff
-         Pe !== this.lastTagsJson && (this.lastTagsJson = Pe, qe.h.register(ee), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
-           this.personUpdateTimer = null, qe.h.setPersonProperties(this.tags.toProperties())
+         Rk !== this.lastTagsJson && (this.lastTagsJson = Rk, Yk.c.register(kk), null === this.personUpdateTimer && (this.personUpdateTimer = setTimeout((() => {
+           this.personUpdateTimer = null, Yk.c.setPersonProperties(this.tags.toProperties())
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2192` → after: `L2192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192) · [Before (L2192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2192)

```diff
-         for (const ee of this.gameContextKeys) qe.h.unregister(ee);
+         for (const kk of this.gameContextKeys) Yk.c.unregister(kk);
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2197` → after: `L2197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197) · [Before (L2197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2197)

```diff
-   42429: (ee, Pe, Ne) => {
+   42659: (kk, Rk, jk) => {
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2199)

```diff
-       b: () => ye
+       d: () => Qk
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2210` → after: `L2210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210) · [Before (L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2210)

```diff
-   42452: (ee, Pe, Ne) => {
+   42689: (kk, Rk, jk) => {
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2212-L2214` → after: `L2212-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2212-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214) · [Before (L2212-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2212-L2214)

```diff
-       b: () => qe,
-       c: () => Ye,
-       d: () => ye
+       e: () => Yk,
+       h: () => wk,
+       j: () => Qk
```

#### 163. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2216)

```diff
-     var Me = Ne(2289);
+     var rk = jk(2268);
```

#### 164. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2240` → after: `L2240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2240)

```diff
-           if (Ye(), null !== (le = Pe.signal) && void 0 !== le && le.aborted || (0, Me.c)()) throw se;
+           if (wk(), null !== (ck = Rk.signal) && void 0 !== ck && ck.aborted || (0, rk.b)()) throw yk;
```

#### 165. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2247` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247) · [Before (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2247)

```diff
-         return (null !== (Pe = this.inFlightLabels.get(ee)) && void 0 !== Pe ? Pe : 0) > 0
+         return (null !== (Rk = this.inFlightLabels.get(kk)) && void 0 !== Rk ? Rk : 0) > 0
```

#### 166. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2260` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260) · [Before (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2260)

```diff
-         void 0 !== ee && this.inFlightLabels.set(ee, (null !== (Ne = this.inFlightLabels.get(ee)) && void 0 !== Ne ? Ne : 0) + Pe)
+         void 0 !== kk && this.inFlightLabels.set(kk, (null !== (jk = this.inFlightLabels.get(kk)) && void 0 !== jk ? jk : 0) + Rk)
```

#### 167. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2269` → after: `L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269) · [Before (L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2269)

```diff
-   42528: (ee, Pe, Ne) => {
+   42776: (kk, Rk, jk) => {
```

#### 168. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2272-L2273` → after: `L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2273) · [Before (L2272-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2272-L2273)

```diff
-       h: () => te,
-       j: () => Ye
+       h: () => wk
```

#### 169. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2275-L2276` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276) · [Before (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2275-L2276)

```diff
-     var Me = Ne(42452),
-       qe = Ne(1565);
+     var rk = jk(42689),
+       Yk = jk(1556);
```

#### 170. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2280` → after: `L2280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280) · [Before (L2280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2280)

```diff
-       const ye = (0, Me.d)(JSON.stringify({
+       const Qk = (0, rk.j)(JSON.stringify({
```

#### 171. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2289` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289) · [Before (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2289)

```diff
-         const Pe = (0, Me.d)(JSON.stringify(se)) + 1;
+         const Rk = (0, rk.j)(JSON.stringify(yk)) + 1;
```

#### 172. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2315)

```diff
-       const Me = (0, qe.x)(ye);
+       const rk = (0, Yk.v)(Qk);
```

#### 173. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2323` → after: `L2323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323) · [Before (L2323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2323)

```diff
-             signal: void 0 === Ne ? Me : (0, qe.q)([Me, Ne])
+             signal: void 0 === jk ? rk : (0, Yk.n)([rk, jk])
```

#### 174. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2329` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2329)

```diff
-         return "refused" === Ye || "dropped" === Ye ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==le&&void 0!==le?le:ye.status}`), Ye) : "sent" === Ye ? "uploaded" : "retryLater"
+         return "refused" === wk || "dropped" === wk ? (console.warn(`Session replay: an earlier page load's timeline events were refused: ${null!==ck&&void 0!==ck?ck:Qk.status}`), wk) : "sent" === wk ? "uploaded" : "retryLater"
```

#### 175. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2335` → after: `L2335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335) · [Before (L2335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2335)

```diff
-   10343: (ee, Pe, Ne) => {
+   10219: (kk, Rk, jk) => {
```

#### 176. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2337` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337) · [Before (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2337)

```diff
-       b: () => qe
+       e: () => Yk
```

#### 177. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2347` → after: `L2347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347) · [Before (L2347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2347)

```diff
-           return `failed (${String(ee)})`
+           return `failed (${String(kk)})`
```

#### 178. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2352` → after: `L2352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352) · [Before (L2352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2352)

```diff
-   42448: (ee, Pe, Ne) => {
+   42681: (kk, Rk, jk) => {
```

#### 179. `bundles/bloxd.io/chunks/js/sessionReplayPostHog.js` (Changed code · before: `L2354-L2358` → after: `L2354-L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9abR2354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-a1d0305752552c66269319ce613cd17ef83a3c22f3a21807f95c8a42c98bf9ab) · [After (L2354-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354-L2358) · [Before (L2354-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHog.js#L2354-L2358)

```diff
-       b: () => qe,
-       e: () => ye,
-       i: () => Ye,
-       m: () => te,
-       n: () => Me
+       c: () => Yk,
+       d: () => Qk,
+       h: () => wk,
+       l: () => Tk,
+       o: () => rk
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (140 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4)

```diff
-   42518: () => {
+   42758: () => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L26)

```diff
-           return "symbol" == ee(Ne) ? Ne : Ne + ""
+           return "symbol" == kk(jk) ? jk : jk + ""
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L114)

```diff
-       new RegExp(`^${he.source}`, "i"), new RegExp(he.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Lk.source}`, "i"), new RegExp(Lk.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L179` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L179)

```diff
-         const Me = `${ee}.${String(Ne)}`;
+         const rk = `${kk}.${String(jk)}`;
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L213` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L213)

```diff
-               return "function" == typeof ee ? null !== (Pe = ee.__rrweb_layer__) && void 0 !== Pe ? Pe : ee.__posthog_layer__ : void 0
+               return "function" == typeof kk ? null !== (Rk = kk.__rrweb_layer__) && void 0 !== Rk ? Rk : kk.__posthog_layer__ : void 0
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L235)

```diff
-             Se = (null == ee ? void 0 : ee.toString().includes("[native code]")) ? ee : null
+             Sk = (null == kk ? void 0 : kk.toString().includes("[native code]")) ? kk : null
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L306)

```diff
-         }, ge = [], Ge = 0, oe = (Pe = ee) && Pe > 0 ? Pe : null, Ue = ke(), we = De)
+         }, Vk = [], sk = 0, ik = (Rk = kk) && Rk > 0 ? Rk : null, Jk = zk(), Nk = Fk)
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L317)

```diff
-         } : (ne -= 1) > 0 ? Ee : (Ee.durationMs = ke() - Ue, Ee.deferredStylesheetCount = Ge, Ce.deferredCount += Ge, oe = null, Ae(Ee.durationMs, we) ? Ee : Te = Ee)
+         } : (xk -= 1) > 0 ? vk : (vk.durationMs = zk() - Jk, vk.deferredStylesheetCount = sk, mk.deferredCount += sk, ik = null, Xk(vk.durationMs, Nk) ? vk : fk = vk)
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L408)

```diff
-           return "symbol" == MP(Pe) ? Pe : Pe + ""
+           return "symbol" == YR(Rk) ? Rk : Rk + ""
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L439-L440)

```diff
-         const Ne = ["@import", `url(${JSON.stringify(ee.href)})`];
-         return "" === ee.layerName ? Ne.push("layer") : ee.layerName && Ne.push(`layer(${ee.layerName})`), ee.supportsText && Ne.push(`supports(${ee.supportsText})`), ee.media.length && Ne.push(ee.media.mediaText), Ne.join(" ") + ";"
+         const jk = ["@import", `url(${JSON.stringify(kk.href)})`];
+         return "" === kk.layerName ? jk.push("layer") : kk.layerName && jk.push(`layer(${kk.layerName})`), kk.supportsText && jk.push(`supports(${kk.supportsText})`), kk.media.length && jk.push(kk.media.mediaText), jk.join(" ") + ";"
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L499)

```diff
-           return ee && null !== (Pe = null === (Ne = this.getMeta(ee)) || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : -1
+           return kk && null !== (Rk = null === (jk = this.getMeta(kk)) || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : -1
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L527` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L527)

```diff
-           const Ne = this.WU(ee);
+           const jk = this.JN(kk);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L566)

```diff
-         return Me ? qe ? Ye && FP.has(VP(Ne)) ? Me : "*".repeat(Me.length) : ye ? ye(Ne, Me, Pe) : Me : Me
+         return rk ? Yk ? wk && SR.has(lR(jk)) ? rk : "*".repeat(rk.length) : Qk ? Qk(jk, rk, Rk) : rk : rk
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L588-L590` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590) · [Before (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L588-L590)

```diff
-           if (zP.test(te) || WP.test(te)) return `url(${le}${te}${le})`;
-           if (kP.test(te)) return `url(${le}${te}${le})`;
-           if ("/" === te[0]) return `url(${le}${function(ee){let Pe="";return Pe=ee.indexOf("//")>-1?ee.split("/").slice(0,3).join("/"):ee.split("/")[0],Pe=Pe.split("?")[0],Pe}(Pe)+te}${le})`;
+           if (pR.test(Tk) || zR.test(Tk)) return `url(${ck}${Tk}${ck})`;
+           if (FR.test(Tk)) return `url(${ck}${Tk}${ck})`;
+           if ("/" === Tk[0]) return `url(${ck}${function(kk){let Rk="";return Rk=kk.indexOf("//")>-1?kk.split("/").slice(0,3).join("/"):kk.split("/")[0],Rk=Rk.split("?")[0],Rk}(Rk)+Tk}${ck})`;
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L595` → after: `L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L595)

```diff
-           return `url(${le}${se.join("/")}${le})`
+           return `url(${ck}${yk.join("/")}${ck})`
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L652-L653` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L652-L653)

```diff
-                   const Ye = qe.toDataURL(Ne || "image/webp", null != Me ? Me : .4),
-                     te = Pe.length > Ye.length ? Ye : Pe;
+                   const wk = Yk.toDataURL(jk || "image/webp", null != rk ? rk : .4),
+                     Tk = Rk.length > wk.length ? wk : Rk;
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L712` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L712)

```diff
-         }(ee, Me) : "style" === Ne ? DP(Me, GP(ee)) : "object" === Pe && "data" === Ne ? gP(ee, Me) : Me : gP(ee, Me)
+         }(kk, rk) : "style" === jk ? HR(rk, sR(kk)) : "object" === Rk && "data" === jk ? VR(kk, rk) : rk : VR(kk, rk)
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L742` → after: `L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L742)

```diff
-               if (qe.closest(`.${Pe}`)) return !0
+               if (Yk.closest(`.${Rk}`)) return !0
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L805)

```diff
-         if (Je >= ve) return PN = !0, eN || (eN = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${ve}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
+         if (Hk >= Zk) return jj = !0, Rj || (Rj = !0, console.warn(`[rrweb-snapshot] DOM tree depth exceeded max depth of ${Zk}. Children beyond this depth will not be recorded. This may indicate deeply nested DOM structures.`)), null;
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L967` → after: `L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967) · [Before (L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L967)

```diff
-                         console.warn(`Cannot inline img src=${Me}! Error: ${ee}`)
+                         console.warn(`Cannot inline img src=${rk}! Error: ${kk}`)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L987-L990` → after: `L987-L990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990) · [Before (L987-L990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L987-L990)

```diff
-                     rr_width: `${Pe}px`,
-                     rr_height: `${Me}px`,
-                     rr_left: `${Math.floor(qe+((null===(ke=Ne.defaultView)||void 0===ke?void 0:ke.scrollX)||0))}px`,
-                     rr_top: `${Math.floor(ye+((null===(De=Ne.defaultView)||void 0===De?void 0:De.scrollY)||0))}px`
+                     rr_width: `${Rk}px`,
+                     rr_height: `${rk}px`,
+                     rr_left: `${Math.floor(Yk+((null===(zk=jk.defaultView)||void 0===zk?void 0:zk.scrollX)||0))}px`,
+                     rr_top: `${Math.floor(Qk+((null===(Fk=jk.defaultView)||void 0===Fk?void 0:Fk.scrollY)||0))}px`
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1054` → after: `L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054) · [Before (L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1054)

```diff
-                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Pe}`, ee)
+                     console.warn(`Cannot get CSS styles from text's parentNode. Error: ${Rk}`, kk)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1114` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114) · [Before (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1114)

```diff
-                 return null !== (Pe = null == Me ? void 0 : Me[1]) && void 0 !== Pe ? Pe : null
+                 return null !== (Rk = null == rk ? void 0 : rk[1]) && void 0 !== Rk ? Rk : null
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1413` → after: `L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1413)

```diff
-           WU: () => (console.warn(sN), null),
+           JN: () => (console.warn(Uj), null),
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1500)

```diff
-         return ee ? ee.nodeType === ee.ELEMENT_NODE ? ee : We.parentElement(ee) : null
+         return kk ? kk.nodeType === kk.ELEMENT_NODE ? kk : pk.parentElement(kk) : null
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1554)

```diff
-           return null !== (Pe = this.styleIDMap.get(ee)) && void 0 !== Pe ? Pe : -1
+           return null !== (Rk = this.styleIDMap.get(kk)) && void 0 !== Rk ? Rk : -1
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1586` → after: `L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586) · [Before (L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1586)

```diff
-         return "boolean" == typeof Ne ? Ne : function(ee) {
+         return "boolean" == typeof jk ? jk : function(kk) {
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1631` → after: `L1631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631) · [Before (L1631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1631)

```diff
-         vN = (ee, Pe) => `${ee}@${Pe}`,
+         oj = (kk, Rk) => `${kk}@${Rk}`,
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1643` → after: `L1643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643) · [Before (L1643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1643)

```diff
-                 Ne = ke() - ee, Me = Pe, ne > 0 || Ae(Ne, null != Me ? Me : De) || Ne > Be.slowestBatchMs && (Be.slowestBatchMs = Ne)
+                 jk = zk() - kk, rk = Rk, xk > 0 || Xk(jk, null != rk ? rk : Fk) || jk > Pk.slowestBatchMs && (Pk.slowestBatchMs = jk)
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1815` → after: `L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815) · [Before (L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1815)

```diff
-                     Ye = null !== (Pe = ee.attributeNamespace) && void 0 !== Pe ? Pe : null;
+                     wk = null !== (Rk = kk.attributeNamespace) && void 0 !== Rk ? Rk : null;
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1820-L1822` → after: `L1820-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822) · [Before (L1820-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1820-L1822)

```diff
-                       if ("http://www.w3.org/1999/xlink" === Ne) return `xlink:${Pe}`;
-                       if ("http://www.w3.org/XML/1998/namespace" === Ne) return `xml:${Pe}`;
-                       if ("http://www.w3.org/2000/xmlns/" === Ne) return "xmlns" === Pe ? Pe : `xmlns:${Pe}`;
+                       if ("http://www.w3.org/1999/xlink" === jk) return `xlink:${Rk}`;
+                       if ("http://www.w3.org/XML/1998/namespace" === jk) return `xml:${Rk}`;
+                       if ("http://www.w3.org/2000/xmlns/" === jk) return "xmlns" === Rk ? Rk : `xmlns:${Rk}`;
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1824)

```diff
-                       return qe ? `${qe}:${Pe}` : Pe
+                       return Yk ? `${Yk}:${Rk}` : Rk
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L1864` → after: `L1864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR1864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864) · [Before (L1864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L1864)

```diff
-                         Me !== Pe.style.getPropertyValue(ee) || qe !== Pe.style.getPropertyPriority(ee) ? se.styleDiff[ee] = "" === qe ? Me : [Me, qe] : se._unchangedStyles[ee] = [Me, qe]
+                         rk !== Rk.style.getPropertyValue(kk) || Yk !== Rk.style.getPropertyPriority(kk) ? yk.styleDiff[kk] = "" === Yk ? rk : [rk, Yk] : yk._unchangedStyles[kk] = [rk, Yk]
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2066` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066) · [Before (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2066)

```diff
-             const xe = `${se},${Qe}`;
+             const Ak = `${yk},${Uk}`;
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2117` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117) · [Before (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2117)

```diff
-         Ye = Ne.getId("#document" === Pe.nodeName ? Pe : We.host(Pe));
+         wk = jk.getId("#document" === Rk.nodeName ? Rk : pk.host(Rk));
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2383` → after: `L2383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2383)

```diff
-                 "radio" === ue && He && he && Ne.querySelectorAll(`input[type="radio"][name="${He}"]`).forEach((ee => {
+                 "radio" === Dk && bk && Lk && jk.querySelectorAll(`input[type="radio"][name="${bk}"]`).forEach((kk => {
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2552` → after: `L2552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552) · [Before (L2552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2552)

```diff
-                 return ye.CSSStyleSheet.prototype.insertRule.apply(this, [`${ee} { ${Pe} }`, Ne])
+                 return Qk.CSSStyleSheet.prototype.insertRule.apply(this, [`${kk} { ${Rk} }`, jk])
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2765` → after: `L2765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765) · [Before (L2765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2765)

```diff
-                   fontSource: "string" == typeof Pe ? Pe : JSON.stringify(Array.from(new Uint8Array(Pe)))
+                   fontSource: "string" == typeof Rk ? Rk : JSON.stringify(Array.from(new Uint8Array(Rk)))
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2813` → after: `L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813) · [Before (L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2813)

```diff
-                 FR: te
+                 AC: Tk
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2832` → after: `L2832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832) · [Before (L2832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2832)

```diff
-                   console.warn(`Custom element callback failed for ${Pe}`)
+                   console.warn(`Custom element callback failed for ${Rk}`)
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2838)

```diff
-           for (const Pe of ee.plugins) xe(`plugin:${Pe.name}`, (() => Pe.observer(Pe.callback, Ne, Pe.options)))
+           for (const Rk of kk.plugins) Ak(`plugin:${Rk.name}`, (() => Rk.observer(Rk.callback, jk, Rk.options)))
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2873)

```diff
-             return "number" != typeof Pe || 0 > Pe ? Pe : null !== (Me = (Ne || this.getLocalIdToRemoteIdMap(ee)).get(Pe)) && void 0 !== Me ? Me : -1
+             return "number" != typeof Rk || 0 > Rk ? Rk : null !== (rk = (jk || this.getLocalIdToRemoteIdMap(kk)).get(Rk)) && void 0 !== rk ? rk : -1
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L2906)

```diff
-             return null !== (Pe = null !== (Ne = null === (Me = this.attachedIframes.get(ee)) || void 0 === Me ? void 0 : Me.element) && void 0 !== Ne ? Ne : this.iframeElementsById.get(ee)) && void 0 !== Pe ? Pe : null
+             return null !== (Rk = null !== (jk = null === (rk = this.attachedIframes.get(kk)) || void 0 === rk ? void 0 : rk.element) && void 0 !== jk ? jk : this.iframeElementsById.get(kk)) && void 0 !== Rk ? Rk : null
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3058` → after: `L3058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058) · [Before (L3058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3058)

```diff
-                     return Pe.data.FR.forEach((Pe => {
+                     return Rk.data.AC.forEach((Rk => {
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3092` → after: `L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092) · [Before (L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3092)

```diff
-               Ne = (null == Pe ? void 0 : Pe.element) || this.iframeElementsById.get(ee) || this.mirror.WU(ee);
+               jk = (null == Rk ? void 0 : Rk.element) || this.iframeElementsById.get(kk) || this.mirror.JN(kk);
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3159` → after: `L3159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159) · [Before (L3159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3159)

```diff
-             const ye = null !== (Ne = null === (qe = We.host(ee)) || void 0 === qe ? void 0 : qe.ownerDocument) && void 0 !== Ne ? Ne : Pe,
+             const Qk = null !== (jk = null === (Yk = pk.host(kk)) || void 0 === Yk ? void 0 : Yk.ownerDocument) && void 0 !== jk ? jk : Rk,
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3334` → after: `L3334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334) · [Before (L3334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3334)

```diff
-                     return Pe && "object" == typeof Pe ? Pe : null
+                     return Rk && "object" == typeof Rk ? Rk : null
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3343` → after: `L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343) · [Before (L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3343)

```diff
-                     usage: "number" == typeof ye.usage ? ye.usage | te : te
+                     usage: "number" == typeof Qk.usage ? Qk.usage | Tk : Tk
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3440` → after: `L3440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440) · [Before (L3440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3440)

```diff
-         console.warn(`[replay] canvas capture: ${ee}`, ...Ne)
+         console.warn(`[replay] canvas capture: ${kk}`, ...jk)
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3501` → after: `L3501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501) · [Before (L3501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3501)

```diff
-               return SM(`disabled because the encode worker did not start. ${FM}`, ee), void le()
+               return qr(`disabled because the encode worker did not start. ${Sr}`, kk), void ck()
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3506)

```diff
-               Re = !0, SM(`stopped because the encode worker failed. ${FM}`, ee), cancelAnimationFrame(ue), null === (Pe = Qe.terminate) || void 0 === Pe || Pe.call(Qe), this.resetFrameDedup = null
+               Ck = !0, qr(`stopped because the encode worker failed. ${Sr}`, kk), cancelAnimationFrame(Dk), null === (Rk = Uk.terminate) || void 0 === Rk || Rk.call(Uk), this.resetFrameDedup = null
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3812` → after: `L3812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812) · [Before (L3812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3812)

```diff
-                           if (Pe.media && "string" == typeof Pe.media.mediaText) return `@media ${Pe.media.mediaText} {`;
+                           if (Rk.media && "string" == typeof Rk.media.mediaText) return `@media ${Rk.media.mediaText} {`;
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3816` → after: `L3816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816) · [Before (L3816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3816)

```diff
-                             return `${ee.selectorText} {${Ne?" "+Ne:""}`
+                             return `${kk.selectorText} {${jk?" "+jk:""}`
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3818` → after: `L3818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818) · [Before (L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3818)

```diff
-                           if ("containerName" in Pe) return "string" != typeof Pe.containerQuery || Pe.containerName && !uP.test(Pe.containerName) ? null : `@container ${Pe.containerName?`${Pe.containerName} `:""}${Pe.containerQuery} {`;
+                           if ("containerName" in Rk) return "string" != typeof Rk.containerQuery || Rk.containerName && !bR.test(Rk.containerName) ? null : `@container ${Rk.containerName?`${Rk.containerName} `:""}${Rk.containerQuery} {`;
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3827` → after: `L3827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827) · [Before (L3827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3827)

```diff
-                             return "" === Me || "Object" === Me || "CSSSupportsRule" === Me ? `@supports ${Pe.conditionText} {` : null
+                             return "" === rk || "Object" === rk || "CSSSupportsRule" === rk ? `@supports ${Rk.conditionText} {` : null
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3829` → after: `L3829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829) · [Before (L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3829)

```diff
-                           return "string" == typeof Pe.name ? "keyText" in Pe.cssRules[0] ? uP.test(Pe.name) ? `@keyframes ${Pe.name} {` : null : "" === Pe.name ? "@layer {" : HP.test(Pe.name) ? `@layer ${Pe.name} {` : null : null
+                           return "string" == typeof Rk.name ? "keyText" in Rk.cssRules[0] ? bR.test(Rk.name) ? `@keyframes ${Rk.name} {` : null : "" === Rk.name ? "@layer {" : BR.test(Rk.name) ? `@layer ${Rk.name} {` : null : null
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3913` → after: `L3913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913) · [Before (L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3913)

```diff
-                     let Ye = ee > 0 ? ee : 1;
+                     let wk = kk > 0 ? kk : 1;
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3942` → after: `L3942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942) · [Before (L3942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3942)

```diff
-                   text: () => Ne ? Me : null,
+                   text: () => jk ? rk : null,
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L3981` → after: `L3981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR3981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981) · [Before (L3981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L3981)

```diff
-                   Qe && this.pendingDeferredSheets.delete(Ye), Ae(xe = ke() - le, null != (Re = se) ? Re : De) || (Ce.totalMs += xe, xe > Ce.slowestSliceMs && (Ce.slowestSliceMs = xe))
+                   Uk && this.pendingDeferredSheets.delete(wk), Xk(Ak = zk() - ck, null != (Ck = yk) ? Ck : Fk) || (mk.totalMs += Ak, Ak > mk.slowestSliceMs && (mk.slowestSliceMs = Ak))
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4187` → after: `L4187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187) · [Before (L4187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4187)

```diff
-           } : void 0 !== de ? de : {
+           } : void 0 !== Ik ? Ik : {
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4228` → after: `L4228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228) · [Before (L4228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4228)

```diff
-                   const ee = vM.WU(Me.node.id);
+                   const kk = or.JN(rk.node.id);
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4562` → after: `L4562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562) · [Before (L4562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4562)

```diff
-               const Ne = vM.WU(Pe);
+               const jk = or.JN(Rk);
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4712` → after: `L4712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712) · [Before (L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4712)

```diff
-                 ye = null !== (ee = null !== (Pe = null !== (Ne = null !== (Me = qe.fullscreenElement) && void 0 !== Me ? Me : qe.webkitFullscreenElement) && void 0 !== Ne ? Ne : qe.mozFullScreenElement) && void 0 !== Pe ? Pe : qe.msFullscreenElement) && void 0 !== ee ? ee : null … [truncated]
+                 Qk = null !== (kk = null !== (Rk = null !== (jk = null !== (rk = Yk.fullscreenElement) && void 0 !== rk ? rk : Yk.webkitFullscreenElement) && void 0 !== jk ? jk : Yk.mozFullScreenElement) && void 0 !== Rk ? Rk : Yk.msFullscreenElement) && void 0 !== kk ? kk : null … [truncated]
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4765` → after: `L4765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765) · [Before (L4765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4765)

```diff
-       new RegExp(`^${UM.source}`, "i"), new RegExp(UM.source, "gi"), "0".repeat(32), "0".repeat(16);
+       new RegExp(`^${Jr.source}`, "i"), new RegExp(Jr.source, "gi"), "0".repeat(32), "0".repeat(16);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4788` → after: `L4788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788) · [Before (L4788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4788)

```diff
-           return "symbol" == EM(Pe) ? Pe : Pe + ""
+           return "symbol" == vr(Rk) ? Rk : Rk + ""
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4804` → after: `L4804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804) · [Before (L4804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4804)

```diff
-             return this.functionName ? `${this.functionName} (${this.fileName}:${ee}:${Pe})` : `${this.fileName}:${ee}:${Pe}`
+             return this.functionName ? `${this.functionName} (${this.fileName}:${kk}:${Rk})` : `${this.fileName}:${kk}:${Rk}`
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4817` → after: `L4817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817) · [Before (L4817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4817)

```diff
-             if (!Pe) throw new Error(`Cannot parse given url: ${ee}`);
+             if (!Rk) throw new Error(`Cannot parse given url: ${kk}`);
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4919` → after: `L4919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919) · [Before (L4919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4919)

```diff
-           qe.length > 1 && (Ne += `:eq(${qe.indexOf(ee)})`), Pe = Ne + (Pe ? ">" + Pe : ""), ee = Me
+           Yk.length > 1 && (jk += `:eq(${Yk.indexOf(kk)})`), Rk = jk + (Rk ? ">" + Rk : ""), kk = rk
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L4957` → after: `L4957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR4957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957) · [Before (L4957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L4957)

```diff
-             return Ne.stringLengthLimit && Pe.length > Ne.stringLengthLimit && (Pe = `${Pe.slice(0,Ne.stringLengthLimit)}...`), Pe
+             return jk.stringLengthLimit && Rk.length > jk.stringLengthLimit && (Rk = `${Rk.slice(0,jk.stringLengthLimit)}...`), Rk
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5002` → after: `L5002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002) · [Before (L5002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5002)

```diff
-             Pe.reason instanceof Error ? (Ne = Pe.reason, qe = [OM(`Uncaught (in promise) ${Ne.name}: ${Ne.message}`, Me.stringifyOptions)]) : (Ne = new Error, qe = [OM("Uncaught (in promise)", Me.stringifyOptions), OM(Pe.reason, Me.stringifyOptions)]), ee({
+             Rk.reason instanceof Error ? (jk = Rk.reason, Yk = [Wr(`Uncaught (in promise) ${jk.name}: ${jk.message}`, rk.stringifyOptions)]) : (jk = new Error, Yk = [Wr("Uncaught (in promise)", rk.stringifyOptions), Wr(Rk.reason, rk.stringifyOptions)]), kk({
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5064` → after: `L5064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064) · [Before (L5064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5064)

```diff
-                   return "function" == typeof ee ? null !== (Pe = ee.__rrweb_layer__) && void 0 !== Pe ? Pe : ee.__posthog_layer__ : void 0
+                   return "function" == typeof kk ? null !== (Rk = kk.__rrweb_layer__) && void 0 !== Rk ? Rk : kk.__posthog_layer__ : void 0
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5086` → after: `L5086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086) · [Before (L5086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5086)

```diff
-       const qq = null != bM ? bM : {},
+       const QY = null != kY ? kY : {},
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5104` → after: `L5104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104) · [Before (L5104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5104)

```diff
-         return Pe > Ne && (Me.warn("min cannot be greater than max."), Pe = Ne), hq(ee) ? ee > Ne ? (Me.warn(" cannot be  greater than max: " + Ne + ". Using max value instead."), Ne) : Pe > ee ? (Me.warn(" cannot be less than min: " + Pe + ". Using min value instead."), Pe) : ee … [truncated]
+         return Rk > jk && (rk.warn("min cannot be greater than max."), Rk = jk), DY(kk) ? kk > jk ? (rk.warn(" cannot be  greater than max: " + jk + ". Using max value instead."), jk) : Rk > kk ? (rk.warn(" cannot be less than min: " + Rk + ". Using min value instead."), Rk) : kk … [truncated]
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5146` → after: `L5146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146) · [Before (L5146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5146)

```diff
-           }(Fq, `Native gzip produced invalid output: ${ee}`)
+           }(SY, `Native gzip produced invalid output: ${kk}`)
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5245` → after: `L5245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245) · [Before (L5245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5245)

```diff
-               Ne.error(`You must initialize PostHog before calling ${ee}`)
+               jk.error(`You must initialize PostHog before calling ${kk}`)
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5247)

```diff
-             createLogger: (Pe, Ne) => Dq(`${ee} ${Pe}`, Ne)
+             createLogger: (Rk, jk) => HY(`${kk} ${Rk}`, jk)
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5266` → after: `L5266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266) · [Before (L5266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5266)

```diff
-         } = null != Me ? Me : {};
+         } = null != rk ? rk : {};
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5280)

```diff
-           if (sq(ee)) return null !== (Pe = ee.__posthog_layer__) && void 0 !== Pe ? Pe : ee.__rrweb_layer__
+           if (UY(kk)) return null !== (Rk = kk.__posthog_layer__) && void 0 !== Rk ? Rk : kk.__rrweb_layer__
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5347` → after: `L5347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347) · [Before (L5347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5347)

```diff
-             return Rq(ee) && ee ? ee : Pe
+             return EY(kk) && kk ? kk : Rk
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5374` → after: `L5374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374) · [Before (L5374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5374)

```diff
-         return Math.min(cq, null !== (Pe = ee.payloadSizeLimitBytes) && void 0 !== Pe ? Pe : cq)
+         return Math.min(OY, null !== (Rk = kk.payloadSizeLimitBytes) && void 0 !== Rk ? Rk : OY)
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5406)

```diff
-         return Rq(qe) && (qe = parseInt(qe)), qe > Ne ? `[SessionRecording] ${Me} body too large to record (${qe} bytes)` : ee
+         return EY(Yk) && (Yk = parseInt(Yk)), Yk > jk ? `[SessionRecording] ${rk} body too large to record (${Yk} bytes)` : kk
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5506` → after: `L5506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506) · [Before (L5506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5506)

```diff
-         return uq(Ye) ? Ye : ye(Ye)
+         return bY(wk) ? wk : Qk(wk)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5608` → after: `L5608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608) · [Before (L5608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5608)

```diff
-         return `${Ky}: ${ee}`
+         return `${aQ}: ${kk}`
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5612` → after: `L5612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612) · [Before (L5612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5612)

```diff
-         return `[SessionReplay] Body too large to record (> ${ee} bytes)`
+         return `[SessionReplay] Body too large to record (> ${kk} bytes)`
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L5739` → after: `L5739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739) · [Before (L5739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L5739)

```diff
-             if (ye && Ye) return `Content-Type ${ye} is not supported`;
+             if (Qk && wk) return `Content-Type ${Qk} is not supported`;
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6110` → after: `L6110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110) · [Before (L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6110)

```diff
-         return 0 === Pe ? xY : (null == ee ? void 0 : ee.get_property(Ne ? Me + Ne : qe)) === ye ? sY : QY
+         return 0 === Rk ? Ew : (null == kk ? void 0 : kk.get_property(jk ? rk + jk : Yk)) === Qk ? Aw : Cw
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6116` → after: `L6116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116) · [Before (L6116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6116)

```diff
-           return "regex" === Pe.matching && (null !== (Me = null == Ne ? void 0 : Ne.get(Pe.url)) && void 0 !== Me ? Me : new RegExp(Pe.url)).test(ee)
+           return "regex" === Rk.matching && (null !== (rk = null == jk ? void 0 : jk.get(Rk.url)) && void 0 !== rk ? rk : new RegExp(Rk.url)).test(kk)
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6121` → after: `L6121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6121)

```diff
-         return ee.includes("trigger_activated") ? sY : ee.includes("trigger_pending") ? QY : xY
+         return kk.includes("trigger_activated") ? Aw : kk.includes("trigger_pending") ? Cw : Ew
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6268` → after: `L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6268)

```diff
-                   ye = uq(Pe) ? !0 === Pe : Ne ? Pe === Ne : !!Pe
+                   Qk = bY(Rk) ? !0 === Rk : jk ? Rk === jk : !!Rk
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6381` → after: `L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6381)

```diff
-         return Pe ? qY : "trigger_activated" === Ne ? yY : "trigger_pending" === Ne ? YY : !1 === ee.isSampled ? MY : yY
+         return Rk ? Qw : "trigger_activated" === jk ? ww : "trigger_pending" === jk ? Tw : !1 === kk.isSampled ? Yw : ww
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6392` → after: `L6392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392) · [Before (L6392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6392)

```diff
-         return Ne && "trigger_pending" === Pe ? YY : Ne && "trigger_disabled" === Pe || Me && !ee.isSampled ? MY : !0 === ee.isSampled ? qY : yY
+         return jk && "trigger_pending" === Rk ? Tw : jk && "trigger_disabled" === Rk || rk && !kk.isSampled ? Yw : !0 === kk.isSampled ? Qw : ww
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6520` → after: `L6520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6520)

```diff
-           var Me = new(ee instanceof vY ? vY : ee instanceof pY ? pY : JY)(Ne - Pe);
+           var rk = new(kk instanceof tw ? tw : kk instanceof Xw ? Xw : ow)(jk - Rk);
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6696` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6696)

```diff
-           }, this.vt = ee => this._rrweb.mirror.WU(ee), this.bt = ee => {
+           }, this.vt = kk => this._rrweb.mirror.JN(kk), this.bt = kk => {
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6698` → after: `L6698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6698)

```diff
-             return (null !== (Pe = null === (Ne = ee.removes) || void 0 === Ne ? void 0 : Ne.length) && void 0 !== Pe ? Pe : 0) + (null !== (Me = null === (qe = ee.attributes) || void 0 === qe ? void 0 : qe.length) && void 0 !== Me ? Me : 0) + (null !== (ye = null === (Ye = ee.te … [truncated]
+             return (null !== (Rk = null === (jk = kk.removes) || void 0 === jk ? void 0 : jk.length) && void 0 !== Rk ? Rk : 0) + (null !== (rk = null === (Yk = kk.attributes) || void 0 === Yk ? void 0 : Yk.length) && void 0 !== rk ? rk : 0) + (null !== (Qk = null === (wk = kk.te … [truncated]
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6728-L6729` → after: `L6728-L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729) · [Before (L6728-L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6728-L6729)

```diff
-             bucketSize: null !== (Ne = this.it.bucketSize) && void 0 !== Ne ? Ne : 100,
-             refillRate: null !== (Me = this.it.refillRate) && void 0 !== Me ? Me : 10,
+             bucketSize: null !== (jk = this.it.bucketSize) && void 0 !== jk ? jk : 100,
+             refillRate: null !== (rk = this.it.refillRate) && void 0 !== rk ? rk : 10,
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6733` → after: `L6733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733) · [Before (L6733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6733)

```diff
-           }), this.dt = null !== (qe = this.it.bytesBucketSize) && void 0 !== qe ? qe : 0, this.ht = null !== (ye = this.it.bytesRefillRate) && void 0 !== ye ? ye : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
+           }), this.dt = null !== (Yk = this.it.bytesBucketSize) && void 0 !== Yk ? Yk : 0, this.ht = null !== (Qk = this.it.bytesRefillRate) && void 0 !== Qk ? Qk : 25600, this.kt = !Number.isFinite(this.dt) || 0 >= this.dt, this.ct = this.dt;
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6735` → after: `L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735) · [Before (L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6735)

```diff
-           this.xt = hq(Ye) && Number.isFinite(Ye) && Ye > 0 ? Ye : 3e5
+           this.xt = DY(wk) && Number.isFinite(wk) && wk > 0 ? wk : 3e5
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6858` → after: `L6858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6858)

```diff
-           const Me = "person" === ee.type ? Ne : Pe,
+           const rk = "person" === kk.type ? jk : Rk,
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6869` → after: `L6869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869) · [Before (L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6869)

```diff
-         return Pe ? ee : "!" + ee
+         return Rk ? kk : "!" + kk
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6904` → after: `L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904) · [Before (L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6904)

```diff
-             return hq(Ne) ? Ne : null
+             return DY(jk) ? jk : null
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L6930` → after: `L6930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR6930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930) · [Before (L6930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L6930)

```diff
-             Qe && (xe ? this.qt("sampled") : Ft.warn(`Sample rate (${Ne}) has determined that this sessionId (${ee}) will not be sent to the server.`)), null === (Pe = this._instance.persistence) || void 0 === Pe || Pe.register({
+             Uk && (Ak ? this.qt("sampled") : qT.warn(`Sample rate (${jk}) has determined that this sessionId (${kk}) will not be sent to the server.`)), null === (Rk = this._instance.persistence) || void 0 === Rk || Rk.register({
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7008` → after: `L7008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008) · [Before (L7008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7008)

```diff
-               return qe ? qY : Me ? YY : MY
+               return Yk ? Qw : rk ? Tw : Yw
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7069` → after: `L7069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069) · [Before (L7069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7069)

```diff
-                 se = "string" == typeof Pe && Pe !== ee, Qe = hq(Ne) && Ne !== ye, le = Pe === ee && hq(Ne) && Ne === ye && uq(Me) ? Me : null
+                 yk = "string" == typeof Rk && Rk !== kk, Uk = DY(jk) && jk !== Qk, ck = Rk === kk && DY(jk) && jk === Qk && bY(rk) ? rk : null
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7125` → after: `L7125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125) · [Before (L7125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7125)

```diff
-             return this.Gt.flatMap((Pe => "trigger_pending" !== Pe.triggerStatusNoSideEffects(ee) ? [] : Pe.getPendingTriggerConditions(ee).map((ee => `trigger group "${Pe.group.name}": ${ee}`))))
+             return this.Gt.flatMap((Rk => "trigger_pending" !== Rk.triggerStatusNoSideEffects(kk) ? [] : Rk.getPendingTriggerConditions(kk).map((kk => `trigger group "${Rk.group.name}": ${kk}`))))
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7280` → after: `L7280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280) · [Before (L7280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7280)

```diff
-           qe = 0 > Me ? Ne : Ne.slice(Me + 1);
+           Yk = 0 > rk ? jk : jk.slice(rk + 1);
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7282` → after: `L7282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7282)

```diff
-           return Pe(qe) ? qe : void 0
+           return Rk(Yk) ? Yk : void 0
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7306` → after: `L7306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306) · [Before (L7306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7306)

```diff
-           return qe.length ? qe : void 0
+           return Yk.length ? Yk : void 0
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7318` → after: `L7318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318) · [Before (L7318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7318)

```diff
-               Ne = "string" == typeof ee ? [ee] : lq(ee) ? ee : [],
+               jk = "string" == typeof kk ? [kk] : yY(kk) ? kk : [],
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7330` → after: `L7330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7330)

```diff
-           const Me = "@type" === se ? ye.length ? "string" == typeof qe ? ye[0] : ye : void 0 : "@id" === se ? Gt(Et(ee, se), Pe) : gt(Et(ee, se), Ne.maskUrl);
+           const rk = "@type" === yk ? Qk.length ? "string" == typeof Yk ? Qk[0] : Qk : void 0 : "@id" === yk ? uT(fT(kk, yk), Rk) : sT(fT(kk, yk), jk.maskUrl);
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7348` → after: `L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348) · [Before (L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7348)

```diff
-         return xq(le) || Bt(te, "@graph", le), Object.keys(te).length ? te : null
+         return CY(ck) || mT(Tk, "@graph", ck), Object.keys(Tk).length ? Tk : null
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7534` → after: `L7534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7534)

```diff
-         return lq(ee) && 0 === ee.length ? (Ql = null !== (Pe = Ql) && void 0 !== Pe ? Pe : tl([]), Ql) : tl(ee)
+         return yY(kk) && 0 === kk.length ? (Ac = null !== (Rk = Ac) && void 0 !== Rk ? Rk : cc([]), Ac) : cc(kk)
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7544` → after: `L7544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544) · [Before (L7544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7544)

```diff
-           return lq(ee) && 0 === ee.length ? Ql || (xl = null !== (Pe = xl) && void 0 !== Pe ? Pe : ll([]).then((ee => (Ql = ee, ee))).catch((ee => {
+           return yY(kk) && 0 === kk.length ? Ac || (Cc = null !== (Rk = Cc) && void 0 !== Rk ? Rk : yc([]).then((kk => (Ac = kk, kk))).catch((kk => {
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7665` → after: `L7665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7665)

```diff
-           return hq(Pe) ? Pe : null
+           return DY(Rk) ? Rk : null
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7669` → after: `L7669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669) · [Before (L7669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7669)

```diff
-           return null !== (ee = null === (Pe = this.re) || void 0 === Pe ? void 0 : Pe.getMinimumDuration(this.sessionId)) && void 0 !== ee ? ee : null
+           return null !== (kk = null === (Rk = this.re) || void 0 === Rk ? void 0 : Rk.getMinimumDuration(this.sessionId)) && void 0 !== kk ? kk : null
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7712` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712) · [Before (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7712)

```diff
-             return hq(Ne) && hq(Me) ? Me - Ne : null
+             return DY(jk) && DY(rk) ? rk - jk : null
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7757-L7760` → after: `L7757-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760) · [Before (L7757-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7757-L7760)

```diff
-             xe = null !== (ye = null == Qe ? void 0 : Qe.maskAllInputs) && void 0 !== ye ? ye : null == se ? void 0 : se.maskAllInputs,
-             Re = null !== (Ye = null == Qe ? void 0 : Qe.maskTextSelector) && void 0 !== Ye ? Ye : null == se ? void 0 : se.maskTextSelector,
-             Le = null !== (te = null == Qe ? void 0 : Qe.blockSelector) && void 0 !== te ? te : null == se ? void 0 : se.blockSelector,
-             me = null !== (le = null == Qe ? void 0 : Qe.maskAllElementAttributes) && void 0 !== le ? le : null == se ? void 0 : se.maskAllElementAttributes;
+             Ak = null !== (Qk = null == Uk ? void 0 : Uk.maskAllInputs) && void 0 !== Qk ? Qk : null == yk ? void 0 : yk.maskAllInputs,
+             Ck = null !== (wk = null == Uk ? void 0 : Uk.maskTextSelector) && void 0 !== wk ? wk : null == yk ? void 0 : yk.maskTextSelector,
+             Ek = null !== (Tk = null == Uk ? void 0 : Uk.blockSelector) && void 0 !== Tk ? Tk : null == yk ? void 0 : yk.blockSelector,
+             Gk = null !== (ck = null == Uk ? void 0 : Uk.maskAllElementAttributes) && void 0 !== ck ? ck : null == yk ? void 0 : yk.maskAllElementAttributes;
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7797-L7799` → after: `L7797-L7799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799) · [Before (L7797-L7799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7797-L7799)

```diff
-             se = null !== (Pe = null !== (Ne = null == te ? void 0 : te.recordCanvas) && void 0 !== Ne ? Ne : null == le ? void 0 : le.enabled) && void 0 !== Pe && Pe,
-             Qe = null !== (Me = null !== (qe = null == te ? void 0 : te.canvasFps) && void 0 !== qe ? qe : null == le ? void 0 : le.fps) && void 0 !== Me ? Me : 4;
-           let xe = null !== (ye = null !== (Ye = null == te ? void 0 : te.canvasQuality) && void 0 !== Ye ? Ye : null == le ? void 0 : le.quality) && void 0 !== ye ? ye : .4;
+             yk = null !== (Rk = null !== (jk = null == Tk ? void 0 : Tk.recordCanvas) && void 0 !== jk ? jk : null == ck ? void 0 : ck.enabled) && void 0 !== Rk && Rk,
+             Uk = null !== (rk = null !== (Yk = null == Tk ? void 0 : Tk.canvasFps) && void 0 !== Yk ? Yk : null == ck ? void 0 : ck.fps) && void 0 !== rk ? rk : 4;
+           let Ak = null !== (Qk = null !== (wk = null == Tk ? void 0 : Tk.canvasQuality) && void 0 !== wk ? wk : null == ck ? void 0 : ck.quality) && void 0 !== Qk ? Qk : .4;
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7814` → after: `L7814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814) · [Before (L7814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7814)

```diff
-           return null != Ne ? Ne : Pe
+           return null != jk ? jk : Rk
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7827` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827) · [Before (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7827)

```diff
-             se = !!(uq(te) ? te : le);
+             yk = !!(bY(Tk) ? Tk : ck);
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7840` → after: `L7840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840) · [Before (L7840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7840)

```diff
-           if (this.Ex && sq(ye))
+           if (this.dA && UY(Qk))
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7873` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873) · [Before (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7873)

```diff
-                   return !Ne && Pe.isInitial ? Ne : Me(Me({}, Pe), {}, {
+                   return !jk && Rk.isInitial ? jk : rk(rk({}, Rk), {}, {
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7891` → after: `L7891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7891)

```diff
-                   return mq(Ye) && ye ? (ty.add(ye), ye) : null != Ye ? Ye : void 0
+                   return LY(wk) && Qk ? (cQ.add(Qk), Qk) : null != wk ? wk : void 0
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7901` → after: `L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901) · [Before (L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7901)

```diff
-               })(this._instance.config, this.Ex, ee)), {}, {
+               })(this._instance.config, this.dA, kk)), {}, {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L7937` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937) · [Before (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L7937)

```diff
-             return null !== (Ne = null == Me ? void 0 : Me.name) && void 0 !== Ne ? Ne : null == Me ? void 0 : Me.url
+             return null !== (jk = null == rk ? void 0 : rk.name) && void 0 !== jk ? jk : null == rk ? void 0 : rk.url
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8007` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007) · [Before (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8007)

```diff
-             return hq(ee) && Number.isFinite(ee) && ee >= 1e3 && 36e5 >= ee ? ee : 6e4
+             return DY(kk) && Number.isFinite(kk) && kk >= 1e3 && 36e5 >= kk ? kk : 6e4
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8009` → after: `L8009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009) · [Before (L8009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8009)

```diff
-           return null !== (Pe = null === (Ne = this._instance.config.session_recording) || void 0 === Ne ? void 0 : Ne.full_snapshot_interval_millis) && void 0 !== Pe ? Pe : 3e5
+           return null !== (Rk = null === (jk = this._instance.config.session_recording) || void 0 === jk ? void 0 : jk.full_snapshot_interval_millis) && void 0 !== Rk ? Rk : 3e5
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8039` → after: `L8039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039) · [Before (L8039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8039)

```diff
-               const Ne = "url" === ee ? gy : Gy;
+               const jk = "url" === kk ? VQ : sQ;
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8058` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8058)

```diff
-             Pe = Qq(ee) ? ee : JSON.parse(ee)
+             Rk = AY(kk) ? kk : JSON.parse(kk)
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8064` → after: `L8064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064) · [Before (L8064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8064)

```diff
-             const Me = null !== (Ne = Pe.cache_timestamp) && void 0 !== Ne ? Ne : Date.now();
+             const rk = null !== (jk = Rk.cache_timestamp) && void 0 !== jk ? jk : Date.now();
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8186-L8187` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187) · [Before (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8186-L8187)

```diff
-           const Ne = `${this.sessionId}:${ee}`;
-           Ne !== this.Vn && (this.Vn = Ne, Pl.info(`holding buffer: ${ee}. nothing is uploaded until the user interacts with the page`))
+           const jk = `${this.sessionId}:${kk}`;
+           jk !== this.Vn && (this.Vn = jk, jc.info(`holding buffer: ${kk}. nothing is uploaded until the user interacts with the page`))
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8342-L8343` → after: `L8342-L8343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343) · [Before (L8342-L8343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8342-L8343)

```diff
-           const de = null !== (Me = null !== (qe = null !== (ye = null == ue ? void 0 : ue.currentSessionId) && void 0 !== ye ? ye : null == He ? void 0 : He.nextSessionId) && void 0 !== qe ? qe : null == Xe ? void 0 : Xe.sessionId) && void 0 !== Me ? Me : this.Xt,
-             Ve = null !== (Ye = null !== (te = null !== (le = null == ue ? void 0 : ue.currentWindowId) && void 0 !== le ? le : null == He ? void 0 : He.nextWindowId) && void 0 !== te ? te : null == Xe ? void 0 : Xe.windowId) && void 0 !== Ye ? Ye : this.je;
+           const Ik = null !== (rk = null !== (Yk = null !== (Qk = null == Dk ? void 0 : Dk.currentSessionId) && void 0 !== Qk ? Qk : null == bk ? void 0 : bk.nextSessionId) && void 0 !== Yk ? Yk : null == Bk ? void 0 : Bk.sessionId) && void 0 !== rk ? rk : this.Xt,
+             dk = null !== (wk = null !== (Tk = null !== (ck = null == Dk ? void 0 : Dk.currentWindowId) && void 0 !== ck ? ck : null == bk ? void 0 : bk.nextWindowId) && void 0 !== Tk ? Tk : null == Bk ? void 0 : Bk.windowId) && void 0 !== wk ? wk : this.je;
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8436` → after: `L8436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436) · [Before (L8436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8436)

```diff
-           return null !== (ee = null === (Pe = this.re) || void 0 === Pe ? void 0 : Pe.getPendingTriggerConditions(this.sessionId)) && void 0 !== ee ? ee : []
+           return null !== (kk = null === (Rk = this.re) || void 0 === Rk ? void 0 : Rk.getPendingTriggerConditions(this.sessionId)) && void 0 !== kk ? kk : []
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8447` → after: `L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447) · [Before (L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8447)

```diff
-             Me = `${this.sessionId}:${Ne}`;
+             rk = `${this.sessionId}:${jk}`;
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8450` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450) · [Before (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8450)

```diff
-           }), Pl.info(`buffering: ${Ne}`))
+           }), jc.info(`buffering: ${jk}`))
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8649` → after: `L8649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8649)

```diff
-             const ee = null != xe ? xe : {},
+             const kk = null != Ak ? Ak : {},
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8671` → after: `L8671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671) · [Before (L8671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8671)

```diff
-                 return null !== (Me = Ne(ee)) && void 0 !== Me ? Me : null
+                 return null !== (rk = jk(kk)) && void 0 !== rk ? rk : null
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8676` → after: `L8676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8676)

```diff
-           }), this.ln && (Pe.maskAllInputs = null === (qe = this.ln.maskAllInputs) || void 0 === qe || qe, Pe.maskTextSelector = null !== (ye = this.ln.maskTextSelector) && void 0 !== ye ? ye : void 0, Pe.blockSelector = null !== (Ye = this.ln.blockSelector) && void 0 !== Ye ? Ye … [truncated]
+           }), this.ln && (Rk.maskAllInputs = null === (Yk = this.ln.maskAllInputs) || void 0 === Yk || Yk, Rk.maskTextSelector = null !== (Qk = this.ln.maskTextSelector) && void 0 !== Qk ? Qk : void 0, Rk.blockSelector = null !== (wk = this.ln.blockSelector) && void 0 !== wk ? wk … [truncated]
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8679` → after: `L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8679)

```diff
-           this.Bn = null !== (ee = this.Bn) && void 0 !== ee ? ee : new Qt(le, {
+           this.Bn = null !== (kk = this.Bn) && void 0 !== kk ? kk : new CT(ck, {
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8683` → after: `L8683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683) · [Before (L8683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8683)

```diff
-               const Ne = `Too many mutations on node '${ee}'. Rate limiting. This could be due to SVG animations or something similar`;
+               const jk = `Too many mutations on node '${kk}'. Rate limiting. This could be due to SVG animations or something similar`;
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js` (Changed code · before: `L8713` → after: `L8713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35dbR8713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-d1f0914d0872bcb7e68813838f00775b53538e74acf6538cc4e94ac125ba35db) · [After (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713) · [Before (L8713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayPostHogRecorder.js#L8713)

```diff
-                 return Pe.maskAllElementAttributes || Pe.maskAttributeFn || (null == Ne ? void 0 : Ne.length) && !Ne.includes("id") ? Jt : Ne => {
+                 return Rk.maskAllElementAttributes || Rk.maskAttributeFn || (null == jk ? void 0 : jk.length) && !jk.includes("id") ? oT : jk => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (162 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L4)

```diff
-   42406: (ee, Pe, Ne) => {
+   42637: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L20-L21)

```diff
-     var te = Ne(42413).d,
-       le = Ne(42417).b,
+     var Tk = jk(42642).d,
+       ck = jk(42649).c,
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L23)

```diff
-     Pe.c = function(ee) {
+     Rk.b = function(kk) {
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L39)

```diff
-   42417: (ee, Pe) => {
+   42649: (kk, Rk) => {
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L125)

```diff
-     }, Pe.b = Qe
+     }, Rk.c = Uk
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L127` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L127)

```diff
-   42413: (ee, Pe) => {
+   42642: (kk, Rk) => {
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L177` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L177)

```diff
-   42393: (ee, Pe, Ne) => {
+   42626: (kk, Rk, jk) => {
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L218-L219` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L219) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L218-L219)

```diff
-     var Ye = Ne(5695),
-       te = Ne(1820),
+     var wk = jk(5652),
+       Tk = jk(1807),
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L221)

```diff
-       se = Ne(38665);
+       yk = jk(38883);
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L223` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L223)

```diff
-       xe = Ye.e,
+       Ak = wk.f,
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L241)

```diff
-       return ee.type === Ye.c.IncrementalSnapshot ? null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.source : void 0
+       return kk.type === wk.e.IncrementalSnapshot ? null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.source : void 0
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L255` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L255)

```diff
-           return Le.includes(ue(ee)) || ee.type === Ye.c.Custom && (null === (Pe = ee.data) || void 0 === Pe ? void 0 : Pe.tag) === Ye.p.active
+           return Ek.includes(Dk(kk)) || kk.type === wk.e.Custom && (null === (Rk = kk.data) || void 0 === Rk ? void 0 : Rk.tag) === wk.s.active
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L260` → after: `L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L260) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L260)

```diff
-           if (ee.type === Ye.c.Custom && "$json_ld" === (null === Ne || void 0 === Ne ? void 0 : Ne.tag)) return;
+           if (kk.type === wk.e.Custom && "$json_ld" === (null === jk || void 0 === jk ? void 0 : jk.tag)) return;
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L267` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L267) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L267)

```diff
-         if (ee.type === Ye.c.Plugin && "rrweb/console@1" === (null === Me || void 0 === Me ? void 0 : Me.plugin)) {
+         if (kk.type === wk.e.Plugin && "rrweb/console@1" === (null === rk || void 0 === rk ? void 0 : rk.plugin)) {
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L291-L292` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L291-L292)

```diff
-         const Pe = ee.slice(0, se.k);
-         this.firstUrl ??= Pe, this.urls.size < se.j && !this.urls.has(Pe) && this.urlsLength + Pe.length <= se.f && (this.urls.add(Pe), this.urlsLength += Pe.length)
+         const Rk = kk.slice(0, yk.o);
+         this.firstUrl ??= Rk, this.urls.size < yk.n && !this.urls.has(Rk) && this.urlsLength + Rk.length <= yk.j && (this.urls.add(Rk), this.urlsLength += Rk.length)
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L305)

```diff
-           if (qe = Pe ? ee : qe, te) null !== (ye = Me) && void 0 !== ye && ye.isActive && (Ne += Math.max(1, Me.end - Me.start)), Me = {
+           if (Yk = Rk ? kk : Yk, Tk) null !== (Qk = rk) && void 0 !== Qk && Qk.isActive && (jk += Math.max(1, rk.end - rk.start)), rk = {
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L315)

```diff
-     const Xe = se.e / 3;
+     const Bk = yk.f / 3;
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L337)

```diff
-           !this.isEmpty && this.chars + qe.length > this.chunkChars && (Me.push(this.finish()), ye = !1), ye || (this.counter.addMessage(), ye = !0), this.counter.addEvent(ee), this.lines.push(qe), this.chars += qe.length, this.startMs = Math.min(this.startMs, ee.timestamp), this … [truncated]
+           !this.isEmpty && this.chars + Yk.length > this.chunkChars && (rk.push(this.finish()), Qk = !1), Qk || (this.counter.addMessage(), Qk = !0), this.counter.addEvent(kk), this.lines.push(Yk), this.chars += Yk.length, this.startMs = Math.min(this.startMs, kk.timestamp), this … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L413` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413) · [Before (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L413)

```diff
-       return Ye.byteLength > se.b || te > se.e ? (console.warn(`Session replay: dropped a ${te}-byte page recording chunk, over the size limits`), null) : {
+       return wk.byteLength > yk.d || Tk > yk.f ? (console.warn(`Session replay: dropped a ${Tk}-byte page recording chunk, over the size limits`), null) : {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L421)

```diff
-     var Ze = Ne(42401);
+     var qk = jk(42631);
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L465` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L465)

```diff
-               return Pe.length <= se.e || (console.warn(`Session replay: dropped a page recording chunk of ${Pe.length} characters, over the size limits`), !1)
+               return Rk.length <= yk.f || (console.warn(`Session replay: dropped a page recording chunk of ${Rk.length} characters, over the size limits`), !1)
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L499` → after: `L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499) · [Before (L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L499)

```diff
-           ee.packed ??= (0, Ze.e)(ee.text.text)
+           kk.packed ??= (0, qk.c)(kk.text.text)
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L550-L558` → after: `L550-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558) · [Before (L550-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L550-L558)

```diff
-     var Ke = Ne(42420),
-       ze = Ne(42439),
-       We = Ne(6260),
-       ke = Ne(42429),
-       De = Ne(9641),
-       Je = Ne(42437),
-       ve = Ne(42452),
-       pe = Ne(42459),
-       Ae = Ne(42463);
+     var Kk = jk(42653),
+       ak = jk(42673),
+       pk = jk(6239),
+       zk = jk(42659),
+       Fk = jk(9588),
+       Hk = jk(42668),
+       Zk = jk(42689),
+       tk = jk(42696),
+       Xk = jk(42699);
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L561)

```diff
-       return (0, Je.e)().manifestUrl
+       return (0, Hk.b)().manifestUrl
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L576` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576) · [Before (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L576)

```diff
-         const qe = Math.round((0, ke.b)());
+         const Yk = Math.round((0, zk.d)());
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L603)

```diff
-         ee > (null !== (Ne = null === (Me = this.manifest.still) || void 0 === Me ? void 0 : Me.atMs) && void 0 !== Ne ? Ne : -1 / 0) && (this.manifest.still = {
+         kk > (null !== (jk = null === (rk = this.manifest.still) || void 0 === rk ? void 0 : rk.atMs) && void 0 !== jk ? jk : -1 / 0) && (this.manifest.still = {
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L624)

```diff
-           joinedAtMs: Math.round((0, ke.b)()),
+           joinedAtMs: Math.round((0, zk.d)()),
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L642-L644` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L642-L644) · [Before (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L642-L644)

```diff
-         const ye = (0, De.n)(qe.furthestStep, ee.furthestStep),
-           Ye = Math.max(null !== (Pe = qe.unboundKeyPresses) && void 0 !== Pe ? Pe : 0, null !== (Ne = ee.unboundKeyPresses) && void 0 !== Ne ? Ne : 0);
-         return (ye !== qe.furthestStep || Ye !== (null !== (Me = qe.unboundKeyPresses) && void 0 !== Me ? Me : 0)) && (void 0 !== ye && (qe.furthestStep = ye), Ye > 0 && (qe.unboundKeyPresses = Ye), !0)
+         const Qk = (0, Fk.m)(Yk.furthestStep, kk.furthestStep),
+           wk = Math.max(null !== (Rk = Yk.unboundKeyPresses) && void 0 !== Rk ? Rk : 0, null !== (jk = kk.unboundKeyPresses) && void 0 !== jk ? jk : 0);
+         return (Qk !== Yk.furthestStep || wk !== (null !== (rk = Yk.unboundKeyPresses) && void 0 !== rk ? rk : 0)) && (void 0 !== Qk && (Yk.furthestStep = Qk), wk > 0 && (Yk.unboundKeyPresses = wk), !0)
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L648)

```diff
-         ee && null === ee.leftAtMs && (ee.leftAtMs = Math.round((0, ke.b)()))
+         kk && null === kk.leftAtMs && (kk.leftAtMs = Math.round((0, zk.d)()))
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L660)

```diff
-         if (this.sending) return void(this.queuedSend = Ee(null !== (Pe = this.queuedSend) && void 0 !== Pe ? Pe : [], ee));
+         if (this.sending) return void(this.queuedSend = vk(null !== (Rk = this.queuedSend) && void 0 !== Rk ? Rk : [], kk));
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L673` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673) · [Before (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L673)

```diff
-           of null !== (Pe = this.prepareSend(ee)) && void 0 !== Pe ? Pe : []) {
+           of null !== (Rk = this.prepareSend(kk)) && void 0 !== Rk ? Rk : []) {
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L675` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L675)

```diff
-           ve.c.sendBeacon(ne(), JSON.stringify(Ne)) || (0, pe.b)(ne(), Ne)
+           Zk.h.sendBeacon(xk(), JSON.stringify(jk)) || (0, tk.d)(xk(), jk)
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L684)

```diff
-           const ee = await (0, pe.b)(ne(), Pe);
+           const kk = await (0, tk.d)(xk(), Rk);
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L705` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705) · [Before (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L705)

```diff
-         this.manifest.endedAtMs = Math.round((0, ke.b)());
+         this.manifest.endedAtMs = Math.round((0, zk.d)());
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L710` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L710)

```diff
-         }), (0, Ae.b)(this.requestBase(this.manifest.endedAtMs), Pe)
+         }), (0, Xk.e)(this.requestBase(this.manifest.endedAtMs), Rk)
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L812` → after: `L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L812) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L812)

```diff
-         return this.leaving() && ee <= ze.b
+         return this.leaving() && kk <= ak.c
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L821)

```diff
-         const ye = this.manifest.requestBase(Math.max(Math.round((0, ke.b)()), qe.endMs)),
+         const Qk = this.manifest.requestBase(Math.max(Math.round((0, zk.d)()), Yk.endMs)),
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L831)

```diff
-             domChunks: [(0, We.h)(new Uint8Array(ee.bytes))]
+             domChunks: [(0, pk.k)(new Uint8Array(kk.bytes))]
```

#### 39. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L833` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833) · [Before (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L833)

```diff
-         (0, pe.b)(ne(), Ye).then((Pe => {
+         (0, tk.d)(xk(), wk).then((Rk => {
```

#### 40. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L842-L846` → after: `L842-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L846) · [Before (L842-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L842-L846)

```diff
-     var oe = Ne(5782),
-       ge = Ne(99),
-       Ge = Ne(114),
-       re = Ne(37),
-       Be = Ne(7338);
+     var ik = jk(5731),
+       Vk = jk(117),
+       sk = jk(132),
+       uk = jk(39),
+       Pk = jk(7313);
```

#### 41. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L853` → after: `L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L853) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L853)

```diff
-       return "number" === typeof Pe && Number.isFinite(Pe) ? Pe : null
+       return "number" === typeof Rk && Number.isFinite(Rk) ? Rk : null
```

#### 42. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L863)

```diff
-       return "stream" === Pe ? [(0, oe.e)()] : "videoFrame" === Pe || "bitmap" === Pe ? [] : ee
+       return "stream" === Rk ? [(0, ik.d)()] : "videoFrame" === Rk || "bitmap" === Rk ? [] : kk
```

#### 43. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L865-L868` → after: `L865-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868) · [Before (L865-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L865-L868)

```diff
-     var Oe = Ne(38656),
-       ce = Ne(1565),
-       ae = Ne(42469),
-       be = Ne(42477);
+     var Wk = jk(38879),
+       Ok = jk(1556),
+       Mk = jk(42707),
+       kR = jk(42714);
```

#### 44. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L871)

```diff
-       return `replayJoiner/${ee}`
+       return `replayJoiner/${kk}`
```

#### 45. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L875` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L875)

```diff
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ve.c;
+         let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zk.h;
```

#### 46. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L880-L881` → after: `L880-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L880-L881) · [Before (L880-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L880-L881)

```diff
-           Me = Oe.o + (0, Oe.v)(Ne.size);
-         return this.post(Oe.g, Ne, Ne.size, Me, ee.sequence)
+           rk = Wk.m + (0, Wk.q)(jk.size);
+         return this.post(Wk.f, jk, jk.size, rk, kk.sequence)
```

#### 47. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L885` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L885)

```diff
-         return this.post(Oe.c, Pe, (0, ve.d)(Pe), 2 * Oe.o, ee.sequence)
+         return this.post(Wk.b, Rk, (0, Zk.j)(Rk), 2 * Wk.m, kk.sequence)
```

#### 48. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L888` → after: `L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888) · [Before (L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L888)

```diff
-         return !this.keepalive.isInFlight(eP(ee.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Oe.m}`, JSON.stringify(ee))
+         return !this.keepalive.isInFlight(RR(kk.sequence)) && this.keepalive.sendBeacon(`${this.baseUrl}${Wk.k}`, JSON.stringify(kk))
```

#### 49. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L891` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891) · [Before (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L891)

```diff
-         const ye = `${this.baseUrl}${ee}`,
+         const Qk = `${this.baseUrl}${kk}`,
```

#### 50. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L898` → after: `L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898) · [Before (L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L898)

```diff
-             signal: (0, ce.x)(Me)
+             signal: (0, Ok.v)(rk)
```

#### 51. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L900-L901)

```diff
-           te = Ne <= ve.b ? await this.keepalive.fetch(ye, Ye, Ne, eP(qe)) : await fetch(ye, Ye);
-         if (!te.ok) throw new be.c(`Part joiner ${ee} failed with ${te.status}`, te.status);
+           Tk = jk <= Zk.e ? await this.keepalive.fetch(Qk, wk, jk, RR(Yk)) : await fetch(Qk, wk);
+         if (!Tk.ok) throw new kR.b(`Part joiner ${kk} failed with ${Tk.status}`, Tk.status);
```

#### 52. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L908` → after: `L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908) · [Before (L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L908)

```diff
-         releaseUrl: `${ee.url}${Oe.m}`,
+         releaseUrl: `${kk.url}${Wk.k}`,
```

#### 53. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L911-L912` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911-L912) · [Before (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L911-L912)

```diff
-           url: `${ee.url}${Oe.k}`,
-           maxBytes: Oe.d
+           url: `${kk.url}${Wk.g}`,
+           maxBytes: Wk.e
```

#### 54. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L916` → after: `L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916) · [Before (L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L916)

```diff
-     var MP = Ne(7343);
+     var YR = jk(7327);
```

#### 55. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L942)

```diff
-         }, null === (qe = navigator.locks) || void 0 === qe || qe.request((0, MP.B)(Pe.recordingId), (() => new Promise((() => {})))), this.putRecording()
+         }, null === (Yk = navigator.locks) || void 0 === Yk || Yk.request((0, YR.t)(Rk.recordingId), (() => new Promise((() => {})))), this.putRecording()
```

#### 56. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L996` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L996)

```diff
-         this.record.nextDomSequence = Math.max(null !== (qe = this.record.nextDomSequence) && void 0 !== qe ? qe : 0, ee + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
+         this.record.nextDomSequence = Math.max(null !== (Yk = this.record.nextDomSequence) && void 0 !== Yk ? Yk : 0, kk + 1), this.setMarker(), this.journal.queueDom(this.snapshot(), {
```

#### 57. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1034` → after: `L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1034)

```diff
-         re.k.setItem(MP.t, !0)
+         uk.k.setItem(YR.n, !0)
```

#### 58. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1098` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098) · [Before (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1098)

```diff
-     var tP = Ne(41092),
+     var cR = jk(41346),
```

#### 59. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1102)

```diff
-       return lP()('/*! For license information please see sessionReplayVideo.worker.3ab9c2cf.worker.js.LICENSE.txt */\n(()=>{var ee={8:()=>{}},Pe={};function Ne(Me){var qe=Pe[Me];if(void 0!==qe)return qe.exports;var ye=Pe[Me]={exports:{}};return ee[Me](ye,ye.exports,Ne),ye.export … [truncated]
+       return yR()('/*! For license information please see sessionReplayVideo.worker.27fabe57.worker.js.LICENSE.txt */\n(()=>{var kk={9:()=>{}},Rk={};function jk(rk){var Yk=Rk[rk];if(void 0!==Yk)return Yk.exports;var Qk=Rk[rk]={exports:{}};return kk[rk](Qk,Qk.exports,jk),Qk.export … [truncated]
```

#### 60. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1155` → after: `L1155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1155) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1155)

```diff
-         this.requester = "requestFrame" in Me ? Me : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(Ne), this.video.requestVideoFrameCallback(this.onVideoFrame)
+         this.requester = "requestFrame" in rk ? rk : this.stream, this.video.muted = !0, this.video.playsInline = !0, this.video.srcObject = this.stream, this.video.play().catch(jk), this.video.requestVideoFrameCallback(this.onVideoFrame)
```

#### 61. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1182` → after: `L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1182) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1182)

```diff
-             this.stream === Pe && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${ee instanceof Error?ee.message:String(ee)}`))
+             this.stream === Rk && (this.stop(), this.events.unavailable(`the canvas capture stream didn't play: ${kk instanceof Error?kk.message:String(kk)}`))
```

#### 62. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1207` → after: `L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1207) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1207)

```diff
-           IN: {
+           PA: {
```

#### 63. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1239` → after: `L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1239) · [Before (L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1239)

```diff
-             const Me = Pe.width * Pe.height < ee.width * ee.height ? Pe : ee;
+             const rk = Rk.width * Rk.height < kk.width * kk.height ? Rk : kk;
```

#### 64. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1257` → after: `L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1257) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1257)

```diff
-           }(0 === Ne.width ? Pe.IN : Ne, Pe.IN, this.grab.maxMacroblocks);
+           }(0 === jk.width ? Rk.PA : jk, Rk.PA, this.grab.maxMacroblocks);
```

#### 65. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1292` → after: `L1292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1292) · [Before (L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1292)

```diff
-           IN: Pe.IN,
+           PA: Rk.PA,
```

#### 66. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1307` → after: `L1307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307) · [Before (L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1307)

```diff
-         !(ee instanceof DOMException && "InvalidStateError" === ee.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${ee instanceof Error?ee.message:String(ee)}`))
+         !(kk instanceof DOMException && "InvalidStateError" === kk.name) && ++this.unrecoverableGrabFailures >= 30 && (this.stop(), this.events.unavailable(`canvas grabs keep failing: ${kk instanceof Error?kk.message:String(kk)}`))
```

#### 67. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1320` → after: `L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320) · [Before (L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1320)

```diff
-     var uP = Ne(1668);
+     var bR = jk(1663);
```

#### 68. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1333` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1333)

```diff
-         const Pe = (0, uP.eb)().gameRender();
+         const Rk = (0, bR.jb)().gameRender();
```

#### 69. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1336` → after: `L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1336) · [Before (L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1336)

```diff
-         return this.canvas = Pe.canvas, this.observe(Pe.canvas, null !== (ee = Pe.contextEvents) && void 0 !== ee ? ee : Pe.canvas), Ne ? this.events.onCanvasSwapped(Pe) : this.events.onFirstCanvas(Pe), Pe
+         return this.canvas = Rk.canvas, this.observe(Rk.canvas, null !== (kk = Rk.contextEvents) && void 0 !== kk ? kk : Rk.canvas), jk ? this.events.onCanvasSwapped(Rk) : this.events.onFirstCanvas(Rk), Rk
```

#### 70. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1449` → after: `L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1449) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1449)

```diff
-             console.warn(`Session replay part joiner failed on video segment ${Pe.sequence}; uploading ${Me?"every held segment":"it"} straight to storage.`, ee), "unreachable" === Ne && (this.downUntilMs = this.options.nowMs() + dP);
+             console.warn(`Session replay part joiner failed on video segment ${Rk.sequence}; uploading ${rk?"every held segment":"it"} straight to storage.`, kk), "unreachable" === jk && (this.downUntilMs = this.options.nowMs() + dR);
```

#### 71. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1475` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1475) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1475)

```diff
-             if (void 0 === Ne) throw new VP("missing", `the joiner asked for part ${Pe} of ${ee.parts.length}`);
+             if (void 0 === jk) throw new lR("missing", `the joiner asked for part ${Rk} of ${kk.parts.length}`);
```

#### 72. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1498` → after: `L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1498) · [Before (L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1498)

```diff
-         if ("refused" === ee.outcome) return this.refused = !0, new VP("refused", `refused: ${ee.reason}`);
+         if ("refused" === kk.outcome) return this.refused = !0, new lR("refused", `refused: ${kk.reason}`);
```

#### 73. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1500` → after: `L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1500) · [Before (L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1500)

```diff
-         return new VP(Pe, `answered ${ee.outcome}`)
+         return new lR(Rk, `answered ${kk.outcome}`)
```

#### 74. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1516` → after: `L1516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1516) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1516)

```diff
-     const SP = ve.b;
+     const qR = Zk.e;
```

#### 75. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1657` → after: `L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657) · [Before (L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1657)

```diff
-             return null !== qe && qe >= this.nextTelemetrySequence() && (null !== (ye = null === (Ye = this.telemetry) || void 0 === Ye ? void 0 : Ye.sequence) && void 0 !== ye ? ye : -1) <= qe && void 0 !== Ne.telemetryTarget && (this.telemetry = {
+             return null !== Yk && Yk >= this.nextTelemetrySequence() && (null !== (Qk = null === (wk = this.telemetry) || void 0 === wk ? void 0 : wk.sequence) && void 0 !== Qk ? Qk : -1) <= Yk && void 0 !== jk.telemetryTarget && (this.telemetry = {
```

#### 76. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1683` → after: `L1683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1683) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1683)

```diff
-       return `${ee}:${Pe}`
+       return `${kk}:${Rk}`
```

#### 77. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1714` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1714) · [Before (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1714)

```diff
-           return null !== (ee = this.nextSequence.get("telemetry")) && void 0 !== ee ? ee : 0
+           return null !== (kk = this.nextSequence.get("telemetry")) && void 0 !== kk ? kk : 0
```

#### 78. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1758` → after: `L1758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1758) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1758)

```diff
-         const qe = null !== (Pe = null !== (Ne = null === (Me = ee.part) || void 0 === Me ? void 0 : Me.sequence) && void 0 !== Ne ? Ne : ee.sequence) && void 0 !== Pe ? Pe : null;
+         const Yk = null !== (Rk = null !== (jk = null === (rk = kk.part) || void 0 === rk ? void 0 : rk.sequence) && void 0 !== jk ? jk : kk.sequence) && void 0 !== Rk ? Rk : null;
```

#### 79. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1764` → after: `L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1764) · [Before (L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1764)

```diff
-             sequence: null !== qe && void 0 !== qe ? qe : this.takeSequence(ee.kind)
+             sequence: null !== Yk && void 0 !== Yk ? Yk : this.takeSequence(kk.kind)
```

#### 80. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1775` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1775) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1775)

```diff
-         const Ne = null !== (Pe = this.nextSequence.get(ee)) && void 0 !== Pe ? Pe : 0;
+         const jk = null !== (Rk = this.nextSequence.get(kk)) && void 0 !== Rk ? Rk : 0;
```

#### 81. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1813` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1813)

```diff
-             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= ee.bytes.byteLength, "uploaded" !== Pe.type ? (this.callbacks.onDropped(ee, Pe.reason, ee.sequence), this.segmentBroken(ee), "refused" !== Pe.type || this.stopped || "telemetry" !== ee.kind || (console. … [truncated]
+             this.uploadInFlight = !1, this.queue.shift(), this.queuedBytes -= kk.bytes.byteLength, "uploaded" !== Rk.type ? (this.callbacks.onDropped(kk, Rk.reason, kk.sequence), this.segmentBroken(kk), "refused" !== Rk.type || this.stopped || "telemetry" !== kk.kind || (console. … [truncated]
```

#### 82. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1830` → after: `L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1830) · [Before (L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1830)

```diff
-                 throw new Error(`rejected for now: ${Ne.reason}`)
+                 throw new Error(`rejected for now: ${jk.reason}`)
```

#### 83. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1837` → after: `L1837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1837) · [Before (L1837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1837)

```diff
-               if (Me instanceof be.c && null !== Me.status && Me.status < 500 && !pP.has(Me.status) && (null === Me.storageCode || !AP.has(Me.storageCode))) return console.warn(`Session replay ${ee.kind} segment ${ee.sequence} refused by storage:`, Me), {
+               if (rk instanceof kR.b && null !== rk.status && rk.status < 500 && !tR.has(rk.status) && (null === rk.storageCode || !XR.has(rk.storageCode))) return console.warn(`Session replay ${kk.kind} segment ${kk.sequence} refused by storage:`, rk), {
```

#### 84. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1848-L1849` → after: `L1848-L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1848-L1849) · [Before (L1848-L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1848-L1849)

```diff
-               ye = void 0 === ee.part ? "" : ` part ${ee.part.index}`;
-             if (console.warn(`Session replay ${ee.kind} segment ${ee.sequence}${ye} upload failed:`, Me), Me instanceof be.c && (403 === Me.status && (Pe = null, void 0 !== ee.part && this.targets.expire(ee.kind, ee.sequence, ee.part.index)), ++Ne >= this.options.maxAttempts)) re … [truncated]
+               Qk = void 0 === kk.part ? "" : ` part ${kk.part.index}`;
+             if (console.warn(`Session replay ${kk.kind} segment ${kk.sequence}${Qk} upload failed:`, rk), rk instanceof kR.b && (403 === rk.status && (Rk = null, void 0 !== kk.part && this.targets.expire(kk.kind, kk.sequence, kk.part.index)), ++jk >= this.options.maxAttempts)) re … [truncated]
```

#### 85. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1867` → after: `L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1867) · [Before (L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1867)

```diff
-           return "rejected" in Ne ? Ne : {
+           return "rejected" in jk ? jk : {
```

#### 86. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L1890` → after: `L1890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1890) · [Before (L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L1890)

```diff
-         return "rejected" in qe ? qe : {
+         return "rejected" in Yk ? Yk : {
```

#### 87. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2008)

```diff
-           }, null !== (Me = ee.completeUntilIndex) && void 0 !== Me ? Me : 0)
+           }, null !== (rk = kk.completeUntilIndex) && void 0 !== rk ? rk : 0)
```

#### 88. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2036-L2038` → after: `L2036-L2038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2036-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036-L2038) · [Before (L2036-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2036-L2038)

```diff
-     var EP = Ne(6084),
-       TP = Ne(7352),
-       oP = Ne(7330);
+     var vR = jk(6059),
+       fR = jk(7334),
+       iR = jk(7309);
```

#### 89. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2042` → after: `L2042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2042) · [Before (L2042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2042)

```diff
-       maxBytes: (GP = 64, rP = ze.j, 9 + GP * UP(rP))
+       maxBytes: (sR = 64, uR = ak.i, 9 + sR * JR(uR))
```

#### 90. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2057` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2057) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2057)

```diff
-             void 0 === ee.noVideo ? this.attachToCanvas(ee) : (0, TP.p)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = ee.noVideo, this.setVideoStatus("unsupported", null))
+             void 0 === kk.noVideo ? this.attachToCanvas(kk) : (0, fR.i)(this.videoStatus) && (this.deps.debug.videoUnavailableReason = kk.noVideo, this.setVideoStatus("unsupported", null))
```

#### 91. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2089` → after: `L2089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2089) · [Before (L2089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2089)

```diff
-           console.warn(`Session replay couldn't start its ${Me}; recording DOM and events without it.`, qe), this.videoUnavailable(`${Me} couldn't start: ${qe instanceof Error?qe.message:String(qe)}`)
+           console.warn(`Session replay couldn't start its ${rk}; recording DOM and events without it.`, Yk), this.videoUnavailable(`${rk} couldn't start: ${Yk instanceof Error?Yk.message:String(Yk)}`)
```

#### 92. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2095` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095) · [Before (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2095)

```diff
-           Ye = (0, ze.o)(Pe),
+           wk = (0, ak.m)(Rk),
```

#### 93. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2103` → after: `L2103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2103) · [Before (L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2103)

```diff
-         this.beginCapture(ye, se), this.joiner = le, this.deps.debug.joiner = null !== (Ne = null === le || void 0 === le ? void 0 : le.stats) && void 0 !== Ne ? Ne : null;
+         this.beginCapture(Qk, yk), this.joiner = ck, this.deps.debug.joiner = null !== (jk = null === ck || void 0 === ck ? void 0 : ck.stats) && void 0 !== jk ? jk : null;
```

#### 94. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2105` → after: `L2105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2105) · [Before (L2105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2105)

```diff
-           xe = (0, oe.e)();
+           Ak = (0, ik.d)();
```

#### 95. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2119` → after: `L2119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2119) · [Before (L2119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2119)

```diff
-           journalRecordingId: null !== (Me = null === (qe = this.deps.journal) || void 0 === qe ? void 0 : qe.recordingId) && void 0 !== Me ? Me : null
+           journalRecordingId: null !== (rk = null === (Yk = this.deps.journal) || void 0 === Yk ? void 0 : Yk.recordingId) && void 0 !== rk ? rk : null
```

#### 96. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2139` → after: `L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139) · [Before (L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2139)

```diff
-           pausedChanged: oP.l
+           pausedChanged: iR.g
```

#### 97. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2160` → after: `L2160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2160) · [Before (L2160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2160)

```diff
-           pausedChanged: oP.l
+           pausedChanged: iR.g
```

#### 98. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2167` → after: `L2167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167) · [Before (L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2167)

```diff
-           console.error("Session replay video worker error.", Pe.message), this.worker === ee && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Pe.message||"it didn't load"}`))
+           console.error("Session replay video worker error.", Rk.message), this.worker === kk && (this.endVideo(), this.videoStopped("stopped_error", `video worker failed: ${Rk.message||"it didn't load"}`))
```

#### 99. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2201` → after: `L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201) · [Before (L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2201)

```diff
-               atMs: (0, ke.b)(),
+               atMs: (0, zk.d)(),
```

#### 100. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2205` → after: `L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2205)

```diff
-             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${ee.level} (${ee.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
+             }), this.deps.experiment.logStats && console.warn(`Session replay stats: quality level ${kk.level} (${kk.reason})`), this.deps.telemetry.writeEvent("qualityChanged");
```

#### 101. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2216)

```diff
-         (0, TP.p)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Pe, "stopped_error" === ee && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(ee, Pe))
+         (0, fR.i)(this.videoStatus) && !this.deps.isStopped() && (this.deps.debug.videoUnavailableReason = Rk, "stopped_error" === kk && this.deps.telemetry.writeEvent("captureFailed"), this.setVideoStatus(kk, Rk))
```

#### 102. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2219` → after: `L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219) · [Before (L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2219)

```diff
-         this.videoStatus = ee, (0, TP.p)(ee) || (0, EP.f)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, oP.n)(ee, Pe)
+         this.videoStatus = kk, (0, fR.i)(kk) || (0, vR.l)("dom_only", this.deps.recording), null !== this.deps.dom() && (0, iR.k)(kk, Rk)
```

#### 103. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2224` → after: `L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2224) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2224)

```diff
-         console.warn(`Session replay stats: ${Pe} fps encoded, ${ee.encodeWidth}x${ee.encodeHeight} ${ee.hardwareAcceleration}`)
+         console.warn(`Session replay stats: ${Rk} fps encoded, ${kk.encodeWidth}x${kk.encodeHeight} ${kk.hardwareAcceleration}`)
```

#### 104. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2227` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2227) · [Before (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2227)

```diff
-         (0, TP.p)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
+         (0, fR.i)(this.videoStatus) && (this.videoStarted ? (this.endVideo(), this.videoStopped("stopped_cellular", "moved onto cellular data")) : this.setVideoStatus("skipped_cellular", null))
```

#### 105. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2244` → after: `L2244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2244) · [Before (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2244)

```diff
-     const IP = 3 * ve.b / 4,
+     const gR = 3 * Zk.e / 4,
```

#### 106. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2250` → after: `L2250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2250) · [Before (L2250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2250)

```diff
-     var OP = Ne(42483);
+     var WR = jk(42723);
```

#### 107. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2253` → after: `L2253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2253) · [Before (L2253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2253)

```diff
-         maxBytes: ze.j
+         maxBytes: ak.i
```

#### 108. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2258` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2258) · [Before (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2258)

```diff
-         let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ve.c;
+         let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Zk.h;
```

#### 109. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2272` → after: `L2272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2272) · [Before (L2272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2272)

```diff
-         const ye = Ne.byteLength <= cP.maxBytes ? Ne : Me;
+         const Qk = jk.byteLength <= OR.maxBytes ? jk : rk;
```

#### 110. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2282` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282) · [Before (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2282)

```diff
-         if (this.stopped || null === Ne || Ne.atMs <= (null !== (ee = null === (Pe = this.queued) || void 0 === Pe ? void 0 : Pe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
+         if (this.stopped || null === jk || jk.atMs <= (null !== (kk = null === (Rk = this.queued) || void 0 === Rk ? void 0 : Rk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
```

#### 111. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2312` → after: `L2312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312) · [Before (L2312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2312)

```diff
-         if (this.stopped || null === qe || qe.atMs <= (null !== (ee = null === (Pe = this.manifest.contents.still) || void 0 === Pe ? void 0 : Pe.atMs) && void 0 !== ee ? ee : -1 / 0)) return;
+         if (this.stopped || null === Yk || Yk.atMs <= (null !== (kk = null === (Rk = this.manifest.contents.still) || void 0 === Rk ? void 0 : Rk.atMs) && void 0 !== kk ? kk : -1 / 0)) return;
```

#### 112. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2315` → after: `L2315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2315)

```diff
-         const Ye = null !== (Me = null === ye || void 0 === ye ? void 0 : ye.sequence) && void 0 !== Me ? Me : this.nextSequence,
+         const wk = null !== (rk = null === Qk || void 0 === Qk ? void 0 : Qk.sequence) && void 0 !== rk ? rk : this.nextSequence,
```

#### 113. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2327` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327) · [Before (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2327)

```diff
-         }, Pe, aP, this.keepalive)) && void 0 !== Ne ? Ne : null;
+         }, Rk, MR, this.keepalive)) && void 0 !== jk ? jk : null;
```

#### 114. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2332` → after: `L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2332) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2332)

```diff
-         } = (0, OP.h)(ee, Pe, aP);
+         } = (0, WR.g)(kk, Rk, MR);
```

#### 115. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2346-L2351` → after: `L2346-L2351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351) · [Before (L2346-L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2346-L2351)

```diff
-     var eN = Ne(7340),
-       PN = Ne(42491),
-       NN = Ne(42493),
-       MN = Ne(42508),
-       qN = Ne(9644),
-       yN = Ne(9647);
+     var Rj = jk(7320),
+       jj = jk(42727),
+       rj = jk(42736),
+       Yj = jk(42748),
+       Qj = jk(9596),
+       wj = jk(9602);
```

#### 116. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2358` → after: `L2358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358) · [Before (L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2358)

```diff
-         this.writer = new qN.c((0, ke.b)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
+         this.writer = new Qj.c((0, zk.d)()), this.framesSinceFpsSample = 0, this.lastFpsSampleMs = performance.now(), this.unsubscribers = [], this.actionBits = 0, this.pointerLocked = !1, this.carriedBytes = 0
```

#### 117. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2361` → after: `L2361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2361) · [Before (L2361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2361)

```diff
-         null !== ee && (this.setActionBits(ee.getActionBits(), (0, ke.b)()), this.setPointerLocked(ee.isPointerLocked(), (0, ke.b)()), this.unsubscribers.push(ee.onKey(((ee, Pe, Me, qe, ye, Ye) => {
+         null !== kk && (this.setActionBits(kk.getActionBits(), (0, zk.d)()), this.setPointerLocked(kk.isPointerLocked(), (0, zk.d)()), this.unsubscribers.push(kk.onKey(((kk, Rk, rk, Yk, Qk, wk) => {
```

#### 118. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2370` → after: `L2370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2370) · [Before (L2370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2370)

```diff
-           this.writer.writeFrame((0, ke.b)() - ee, ee), this.framesSinceFpsSample++, Pe()
+           this.writer.writeFrame((0, zk.d)() - kk, kk), this.framesSinceFpsSample++, Rk()
```

#### 119. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2374` → after: `L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2374) · [Before (L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2374)

```diff
-         this.writer.writeState((0, ke.b)(), {
+         this.writer.writeState((0, zk.d)(), {
```

#### 120. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2387` → after: `L2387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387) · [Before (L2387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2387)

```diff
-         this.writer.writeEvent((0, ke.b)(), ee)
+         this.writer.writeEvent((0, zk.d)(), kk)
```

#### 121. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2403` → after: `L2403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403) · [Before (L2403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2403)

```diff
-           Pe = (0, ke.b)(),
+           Rk = (0, zk.d)(),
```

#### 122. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2422` → after: `L2422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2422) · [Before (L2422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2422)

```diff
-     var lN = Ne(42516);
+     var yj = jk(42751);
```

#### 123. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2427-L2429` → after: `L2427-L2429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2427-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2427-L2429) · [Before (L2427-L2429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2427-L2429)

```diff
-         const Me = Pe.dryRun ? null : null !== (Ne = ee.partJoiner) && void 0 !== Ne ? Ne : null,
-           qe = null === Me ? null : (0, ae.i)(NP(Me)),
-           Ye = Pe.dryRun ? new OP.b : new OP.e((0, Je.e)().segmentUploadUrl, {
+         const rk = Rk.dryRun ? null : null !== (jk = kk.partJoiner) && void 0 !== jk ? jk : null,
+           Yk = null === rk ? null : (0, Mk.h)(rR(rk)),
+           wk = Rk.dryRun ? new WR.b : new WR.c((0, Hk.b)().segmentUploadUrl, {
```

#### 124. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2438-L2441` → after: `L2438-L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441) · [Before (L2438-L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2438-L2441)

```diff
-               maxFps: null !== (Pe = fe("replayMaxFps")) && void 0 !== Pe ? Pe : Ye.maxFps,
-               maxMacroblocks: null !== (Ne = fe("replayMaxMacroblocks")) && void 0 !== Ne ? Ne : Ye.maxMacroblocks,
-               captureBudgetMsPerSecond: null !== (Me = fe("replayCaptureBudgetMs")) && void 0 !== Me ? Me : Ye.captureBudgetMsPerSecond,
-               captureFrameCostFloorMs: null !== (qe = fe("replayCaptureCostFloorMs")) && void 0 !== qe ? qe : Ye.captureFrameCostFloorMs,
+               maxFps: null !== (Rk = hk("replayMaxFps")) && void 0 !== Rk ? Rk : wk.maxFps,
+               maxMacroblocks: null !== (jk = hk("replayMaxMacroblocks")) && void 0 !== jk ? jk : wk.maxMacroblocks,
+               captureBudgetMsPerSecond: null !== (rk = hk("replayCaptureBudgetMs")) && void 0 !== rk ? rk : wk.captureBudgetMsPerSecond,
+               captureFrameCostFloorMs: null !== (Yk = hk("replayCaptureCostFloorMs")) && void 0 !== Yk ? Yk : wk.captureFrameCostFloorMs,
```

#### 125. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2455-L2456` → after: `L2455-L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2455-L2456)

```diff
-         const xe = (0, TP.e)(te);
-         this.videoConfig = te && (0, TP.l)(te), (0, EP.f)((0, TP.p)(xe) ? "video" : "dom_only", ee), this.manifest = new we(ee.recordingId, ee.uploadToken, !Pe.dryRun, {
+         const Ak = (0, fR.c)(Tk);
+         this.videoConfig = Tk && (0, fR.e)(Tk), (0, vR.l)((0, fR.i)(Ak) ? "video" : "dom_only", kk), this.manifest = new Nk(kk.recordingId, kk.uploadToken, !Rk.dryRun, {
```

#### 126. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2469` → after: `L2469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469) · [Before (L2469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2469)

```diff
-             if ("videoSegments" === Pe) null === (Me = this.video.uploads) || void 0 === Me || Me.listed(Ne.sequence, null !== (qe = Ne.parts) && void 0 !== qe ? qe : null);
+             if ("videoSegments" === Rk) null === (rk = this.video.uploads) || void 0 === rk || rk.listed(jk.sequence, null !== (Yk = jk.parts) && void 0 !== Yk ? Yk : null);
```

#### 127. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2478` → after: `L2478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478) · [Before (L2478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2478)

```diff
-         }), !Pe.dryRun && MN.b.supported && (this.journal = new yP(new MN.b, ee, this.manifest.contents, (0, Je.e)())), this.debug = function() {
+         }), !Rk.dryRun && Yj.e.supported && (this.journal = new wR(new Yj.e, kk, this.manifest.contents, (0, Hk.b)())), this.debug = function() {
```

#### 128. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2498` → after: `L2498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2498)

```diff
-             this.debug.uploadedBytesByKind[ee.kind] = (null !== (Ne = this.debug.uploadedBytesByKind[ee.kind]) && void 0 !== Ne ? Ne : 0) + ee.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(ee.meta, Pe, ee.bytes), this.pageExi … [truncated]
+             this.debug.uploadedBytesByKind[kk.kind] = (null !== (jk = this.debug.uploadedBytesByKind[kk.kind]) && void 0 !== jk ? jk : 0) + kk.bytes.byteLength, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, this.onSegmentUploaded(kk.meta, Rk, kk.bytes), this.pageExi … [truncated]
```

#### 129. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2502` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502) · [Before (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2502)

```diff
-             if (console.warn(`Session replay dropped a ${ee.kind} segment: ${Pe}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === ee.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (Me = this.video.uplo … [truncated]
+             if (console.warn(`Session replay dropped a ${kk.kind} segment: ${Rk}`), this.debug.droppedSegments++, this.debug.uploadBacklogBytes = this.uploader.backlogBytes, "video" === kk.meta.type) this.telemetry.writeEvent("videoSegmentDropped"), null === (rk = this.video.uplo … [truncated]
```

#### 130. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2513` → after: `L2513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2513)

```diff
-             this.stop(`uploads refused: ${ee}`)
+             this.stop(`uploads refused: ${kk}`)
```

#### 131. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2557` → after: `L2557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557) · [Before (L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2557)

```diff
-           const Pe = null !== (ee = (0, Be.h)() ? Ge.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== ee ? ee : re.k.getItem("replayPostHogHost");
+           const Rk = null !== (kk = (0, Pk.d)() ? sk.currentUrl.getSearchParam("replayPostHogHost") : null) && void 0 !== kk ? kk : uk.k.getItem("replayPostHogHost");
```

#### 132. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2583` → after: `L2583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583) · [Before (L2583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2583)

```diff
-           })), null !== Pe.currentGame && (this.listStay(Pe.currentGame), le.l.Dx("sessionReplayStayOpened", Pe.currentGame.gameNameWithVariation)), this.start(ee.expiresAtMs), this.dom = null, null !== Re) {
+           })), null !== Rk.currentGame && (this.listStay(Rk.currentGame), ck.l.EA("sessionReplayStayOpened", Rk.currentGame.gameNameWithVariation)), this.start(kk.expiresAtMs), this.dom = null, null !== Ck) {
```

#### 133. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2587` → after: `L2587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2587) · [Before (L2587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2587)

```diff
-           }, this.journal, new Ke.d, Pe.dryRun ? null : new Te(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
+           }, this.journal, new Kk.e, Rk.dryRun ? null : new fk(this.manifest, this.uploader, this.journal, (() => this.pageExit.isHiding || document.hidden)));
```

#### 134. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2602` → after: `L2602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602) · [Before (L2602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2602)

```diff
-         return null !== (ee = null === (Pe = this.videoConfig) || void 0 === Pe ? void 0 : Pe.manifestIntervalMs) && void 0 !== ee ? ee : 3e4
+         return null !== (kk = null === (Rk = this.videoConfig) || void 0 === Rk ? void 0 : Rk.manifestIntervalMs) && void 0 !== kk ? kk : 3e4
```

#### 135. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2612` → after: `L2612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612) · [Before (L2612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2612)

```diff
-         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Pe ? Ne : {
+         this.manifest.gameJoined("anonymous" === this.recording.tags.place_mode || null === Rk ? jk : {
```

#### 136. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2620)

```diff
-         }), this.flushTelemetry(), this.listStay(ee), le.l.Dx("sessionReplayStayOpened", ee.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
+         }), this.flushTelemetry(), this.listStay(kk), ck.l.EA("sessionReplayStayOpened", kk.gameNameWithVariation), this.lowFpsOpen && this.manifest.flagCurrentGame("lowFps"), this.manifest.send())
```

#### 137. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2642` → after: `L2642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642) · [Before (L2642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2642)

```diff
-         }), Math.max(0, ee - Date.now() - 6e4))), this.pageExit.listen(Pe), this.telemetry.attach((0, NN.b)(), (() => {
+         }), Math.max(0, kk - Date.now() - 6e4))), this.pageExit.listen(Rk), this.telemetry.attach((0, rj.d)(), (() => {
```

#### 138. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2645` → after: `L2645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2645)

```diff
-         }), (0, Ye.v)(this.recording));
+         }), (0, wk.A)(this.recording));
```

#### 139. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2651` → after: `L2651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2651) · [Before (L2651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2651)

```diff
-         (0, TP.i)((() => {
+         (0, fR.d)((() => {
```

#### 140. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2658` → after: `L2658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658) · [Before (L2658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2658)

```diff
-           console.warn(`Session replay stopped recording: ${ee}`), this.debug.stoppedReason = ee, this.lifetime.abort();
+           console.warn(`Session replay stopped recording: ${kk}`), this.debug.stoppedReason = kk, this.lifetime.abort();
```

#### 141. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2660` → after: `L2660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2660)

```diff
-           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, oP.p)(), this.telemetry.stop(), this.flushTelemetry(), null === (Pe = this.dom) || void 0 === Pe || Pe.cut(), null === (Ne = this.dom) || void 0 === Ne || Ne.close(), this.video.endVideo(), this … [truncated]
+           this.stills.stop(), this.video.canvasWatch.stop(), null !== this.dom && (0, iR.n)(), this.telemetry.stop(), this.flushTelemetry(), null === (Rk = this.dom) || void 0 === Rk || Rk.cut(), null === (jk = this.dom) || void 0 === jk || jk.close(), this.video.endVideo(), this … [truncated]
```

#### 142. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2669` → after: `L2669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2669) · [Before (L2669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2669)

```diff
-         } = this.video.canvasWatch, qe = (0, te.f)();
+         } = this.video.canvasWatch, Yk = (0, Tk.e)();
```

#### 143. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2671` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671) · [Before (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2671)

```diff
-           canvas: null !== (ee = Ne.backing) && void 0 !== ee ? ee : Ne.canvas,
+           canvas: null !== (kk = jk.backing) && void 0 !== kk ? kk : jk.canvas,
```

#### 144. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2734` → after: `L2734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2734)

```diff
-   38665: (ee, Pe, Ne) => {
+   38883: (kk, Rk, jk) => {
```

#### 145. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2736-L2737` → after: `L2736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2736) · [Before (L2736-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2736-L2737)

```diff
-       b: () => Me,
-       e: () => qe,
+       d: () => rk,
```

#### 146. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2740` → after: `L2739-L2740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2739-L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2739-L2740) · [Before (L2740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2740)

```diff
-       k: () => Ye
+       n: () => Qk,
+       o: () => wk
```

#### 147. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2748)

```diff
-   38656: (ee, Pe, Ne) => {
+   38879: (kk, Rk, jk) => {
```

#### 148. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2750-L2751` → after: `L2750-L2752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2750-L2752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750-L2752) · [Before (L2750-L2751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2750-L2751)

```diff
-       c: () => ye,
-       d: () => le,
+       b: () => Qk,
+       e: () => ck,
+       f: () => Yk,
```

#### 149. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2755-L2757` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2756-L2757) · [Before (L2755-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2755-L2757)

```diff
-       o: () => Qe,
-       r: () => se,
-       v: () => xe
+       p: () => yk,
+       q: () => Ak
```

#### 150. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2759` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759) · [Before (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2759)

```diff
-     var Me = Ne(38665);
+     var rk = jk(38883);
```

#### 151. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2764` → after: `L2764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2764) · [Before (L2764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2764)

```diff
-       le = Me.b,
+       ck = rk.d,
```

#### 152. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2772` → after: `L2772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772) · [Before (L2772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2772)

```diff
-   9644: (ee, Pe, Ne) => {
+   9596: (kk, Rk, jk) => {
```

#### 153. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2775` → after: `L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2775) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2775)

```diff
-       f: () => We
+       g: () => pk
```

#### 154. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2777` → after: `L2777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777) · [Before (L2777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2777)

```diff
-     var Me = Ne(9647);
+     var rk = jk(9602);
```

#### 155. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2823` → after: `L2823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823) · [Before (L2823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2823)

```diff
-         Ne.setUint8(Me, se), Ne.setUint32(Me + 1, this.timeUnits(ee), !0), Ne.setUint16(Me + 5, Ke(Pe.backingWidth), !0), Ne.setUint16(Me + 7, Ke(Pe.backingHeight), !0), Ne.setUint16(Me + 9, Ke(Pe.cssWidth), !0), Ne.setUint16(Me + 11, Ke(Pe.cssHeight), !0), Ne.setUint16(Me + 13,  … [truncated]
+         jk.setUint8(rk, yk), jk.setUint32(rk + 1, this.timeUnits(kk), !0), jk.setUint16(rk + 5, Kk(Rk.backingWidth), !0), jk.setUint16(rk + 7, Kk(Rk.backingHeight), !0), jk.setUint16(rk + 9, Kk(Rk.cssWidth), !0), jk.setUint16(rk + 11, Kk(Rk.cssHeight), !0), jk.setUint16(rk + 13,  … [truncated]
```

#### 156. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2838` → after: `L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838) · [Before (L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2838)

```diff
-         this.view.setUint8(ye, Re), this.view.setUint32(ye + 1, this.timeUnits(ee), !0), this.view.setUint8(ye + 5, Pe), this.view.setUint8(ye + 6, (Ne ? Xe : 0) | (Me ? de : 0) | (qe ? Ve : 0)), this.length += He
+         this.view.setUint8(Qk, Ck), this.view.setUint32(Qk + 1, this.timeUnits(kk), !0), this.view.setUint8(Qk + 5, Rk), this.view.setUint8(Qk + 6, (jk ? Bk : 0) | (rk ? Ik : 0) | (Yk ? dk : 0)), this.length += bk
```

#### 157. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2860` → after: `L2860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860) · [Before (L2860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2860)

```diff
-       if (Ne < Ye || Ne > ye || Pe.getUint32(0, !0) !== qe) throw new Error(`Not a version ${Ye}-${ye} replay telemetry chunk`);
+       if (jk < wk || jk > Qk || Rk.getUint32(0, !0) !== Yk) throw new Error(`Not a version ${wk}-${Qk} replay telemetry chunk`);
```

#### 158. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2890` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890) · [Before (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2890)

```diff
-             renderer: null !== (De = Ze[Pe.getUint8(ke + 15)]) && void 0 !== De ? De : "unknown",
+             renderer: null !== (Fk = qk[Rk.getUint8(zk + 15)]) && void 0 !== Fk ? Fk : "unknown",
```

#### 159. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2899)

```diff
-             event: null !== (Je = je[Pe.getUint8(ke + 5)]) && void 0 !== Je ? Je : "none"
+             event: null !== (Hk = nk[Rk.getUint8(zk + 5)]) && void 0 !== Hk ? Hk : "none"
```

#### 160. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2906` → after: `L2906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906) · [Before (L2906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2906)

```diff
-           if (ee !== Re || !ze.inputRecorded) throw new Error(`Unknown replay telemetry record type ${ee} at byte ${ke}`);
+           if (kk !== Ck || !ak.inputRecorded) throw new Error(`Unknown replay telemetry record type ${kk} at byte ${zk}`);
```

#### 161. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2912` → after: `L2912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912) · [Before (L2912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2912)

```diff
-               code: null !== (ve = Me.e[Pe.getUint8(ke + 5)]) && void 0 !== ve ? ve : Me.e[0],
+               code: null !== (Zk = rk.e[Rk.getUint8(zk + 5)]) && void 0 !== Zk ? Zk : rk.e[0],
```

#### 162. `bundles/bloxd.io/chunks/js/sessionReplayRecorder.js` (Changed code · before: `L2923` → after: `L2923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32afR2923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-ca948d5c20446eee797f95d33ed48e58dd6aa6fd7109fede9638352e9b9f32af) · [After (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923) · [Before (L2923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayRecorder.js#L2923)

```diff
-   41092: ee => {
+   41346: kk => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (wnn0nb.b9159c50 → dgk76.0ac415f8)

- **File**: `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a)

#### 1. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L4)

```diff
-   42531: (ee, Pe, Ne) => {
+   42785: (kk, Rk, jk) => {
```

#### 2. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L8-L13)

```diff
-     var Me = Ne(42439),
-       qe = Ne(37),
-       ye = Ne(42420),
-       Ye = Ne(42401),
-       te = Ne(42437),
-       le = Ne(1565);
+     var rk = jk(42673),
+       Yk = jk(39),
+       Qk = jk(42653),
+       wk = jk(42631),
+       Tk = jk(42668),
+       ck = jk(1556);
```

#### 3. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L20-L21` → after: `L20-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L20-L21)

```diff
-         qe = (0, le.x)(se),
-         ye = void 0 === Ne ? qe : (0, le.q)([Ne, qe]);
+         Yk = (0, ck.v)(yk),
+         Qk = void 0 === jk ? Yk : (0, ck.n)([jk, Yk]);
```

#### 4. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L38)

```diff
-         if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
+         if (!Rk.ok) throw new Error(`HTTP ${Rk.status}`);
```

#### 5. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L43)

```diff
-         return console.warn(`Session replay couldn't ask the part joiner about video segment ${Pe}; uploading it from the journal.`, te), null
+         return console.warn(`Session replay couldn't ask the part joiner about video segment ${Rk}; uploading it from the journal.`, Tk), null
```

#### 6. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L46-L50` → after: `L46-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50) · [Before (L46-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L46-L50)

```diff
-     var xe = Ne(42459),
-       Re = Ne(42508),
-       Le = Ne(7343),
-       me = Ne(42528);
-     var he = Ne(42463);
+     var Ak = jk(42696),
+       Ck = jk(42748),
+       Ek = jk(7327),
+       Gk = jk(42776);
+     var Lk = jk(42699);
```

#### 7. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L62` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L62)

```diff
-         return console.warn(`Session replay couldn't mux late ${Me} segment ${qe}; skipping it.`, te), "refused"
+         return console.warn(`Session replay couldn't mux late ${rk} segment ${Yk}; skipping it.`, Tk), "refused"
```

#### 8. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L74` → after: `L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74) · [Before (L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L74)

```diff
-         return "rejected" in te ? (console.warn(`Session replay late ${Me} segment ${qe} refused: ${te.reason}`), te.retryable ? "retryLater" : "refused") : (await Ne.put(te.uploadUrl, Ye, ye, te.ifNoneMatch), "uploaded")
+         return "rejected" in Tk ? (console.warn(`Session replay late ${rk} segment ${Yk} refused: ${Tk.reason}`), Tk.retryable ? "retryLater" : "refused") : (await jk.put(Tk.uploadUrl, wk, Qk, Tk.ifNoneMatch), "uploaded")
```

#### 9. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L76)

```diff
-         return console.warn(`Session replay late ${Me} segment ${qe} upload failed; trying again later.`, te), "retryLater"
+         return console.warn(`Session replay late ${rk} segment ${Yk} upload failed; trying again later.`, Tk), "retryLater"
```

#### 10. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L82)

```diff
-         ye = (null !== (Me = Ne.domSegments) && void 0 !== Me ? Me : []).filter((ee => ee.endMs <= qe));
+         Qk = (null !== (rk = jk.domSegments) && void 0 !== rk ? rk : []).filter((kk => kk.endMs <= Yk));
```

#### 11. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L84)

```diff
-       for (const Ye of (0, he.e)({
+       for (const wk of (0, Lk.f)({
```

#### 12. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L95-L99` → after: `L95-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L95-L99)

```diff
-     var Xe = Ne(42537),
-       de = Ne(42554),
-       Ve = Ne(42601),
-       Fe = Ne(42621),
-       Se = Ne(42606);
+     var Bk = jk(42790),
+       Ik = jk(42801),
+       dk = jk(42853),
+       lk = jk(42889),
+       Sk = jk(42864);
```

#### 13. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L117)

```diff
-           target: new Ve.f
+           target: new dk.e
```

#### 14. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L128` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L128)

```diff
-         const qe = new Se.c(ee, Pe, (Ne - this.firstTimestampUs) / 1e6, this.frameDurationS),
+         const Yk = new Sk.d(kk, Rk, (jk - this.firstTimestampUs) / 1e6, this.frameDurationS),
```

#### 15. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L142)

```diff
-           endUs: null !== (ee = this.addingTimestampUs) && void 0 !== ee ? ee : this.lastTimestampUs + 1e6 * this.frameDurationS
+           endUs: null !== (kk = this.addingTimestampUs) && void 0 !== kk ? kk : this.lastTimestampUs + 1e6 * this.frameDurationS
```

#### 16. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L153)

```diff
-     Ne(42429);
+     jk(42659);
```

#### 17. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L194)

```diff
-       return void 0 !== qe && (null === Ne || qe.partsLanded > Ne.partsLanded) ? qe : Ne
+       return void 0 !== Yk && (null === jk || Yk.partsLanded > jk.partsLanded) ? Yk : jk
```

#### 18. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L235)

```diff
-                 console.warn(`Session replay's part joiner didn't answer about video segment ${se} in time; uploading it from the journal.`, te), Pe = null
+                 console.warn(`Session replay's part joiner didn't answer about video segment ${yk} in time; uploading it from the journal.`, Tk), Rk = null
```

#### 19. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L244` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244) · [Before (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L244)

```diff
-         return console.warn(`Session replay couldn't read what an earlier page load left of ${Pe.recordingId}; trying again later.`, Fe), {
+         return console.warn(`Session replay couldn't read what an earlier page load left of ${Rk.recordingId}; trying again later.`, lk), {
```

#### 20. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L264)

```diff
-             return null === Ne ? ee : Math.max(ee, Ne + 1)
+             return null === jk ? kk : Math.max(kk, jk + 1)
```

#### 21. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L287` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L287)

```diff
-                 me = null !== (ye = null !== (Ye = null === Re || void 0 === Re ? void 0 : Re.completeUntilUs) && void 0 !== Ye ? Ye : null === xe || void 0 === xe ? void 0 : xe.completeUntilUs) && void 0 !== ye ? ye : null,
+                 Gk = null !== (Qk = null !== (wk = null === Ck || void 0 === Ck ? void 0 : Ck.completeUntilUs) && void 0 !== wk ? wk : null === Ak || void 0 === Ak ? void 0 : Ak.completeUntilUs) && void 0 !== Qk ? Qk : null,
```

#### 22. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L296)

```diff
-                 }(null === me ? Qe : Qe.filter((ee => ee.timestampUs >= me))),
+                 }(null === Gk ? Uk : Uk.filter((kk => kk.timestampUs >= Gk))),
```

#### 23. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L321)

```diff
-           }), null !== (Ne = Pe.nextDomSequence) && void 0 !== Ne ? Ne : 0);
+           }), null !== (jk = Rk.nextDomSequence) && void 0 !== jk ? jk : 0);
```

#### 24. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L358)

```diff
-           console.warn(`Session replay couldn't drop the timeline events it sent of ${Pe.recordingId} from its journal.`, Fe)
+           console.warn(`Session replay couldn't drop the timeline events it sent of ${Rk.recordingId} from its journal.`, lk)
```

#### 25. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L374` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L374)

```diff
-                 Me = null !== (xe = null === Ne || void 0 === Ne ? void 0 : Ne.sequence) && void 0 !== xe ? xe : se.nextSequence;
+                 rk = null !== (Ak = null === jk || void 0 === jk ? void 0 : jk.sequence) && void 0 !== Ak ? Ak : yk.nextSequence;
```

#### 26. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L381` → after: `L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L381)

```diff
-               console.warn(`Session replay couldn't drop what it sent of ${Pe.recordingId} from its journal.`, Fe)
+               console.warn(`Session replay couldn't drop what it sent of ${Rk.recordingId} from its journal.`, lk)
```

#### 27. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L501)

```diff
-           le = (0, me.j)(Pe.uploadToken, te, ye, ee.nowMs());
+           ck = (0, Gk.h)(Rk.uploadToken, Tk, Qk, kk.nowMs());
```

#### 28. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L550-L551` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L550-L551)

```diff
-     var Ae = Ne(42469),
-       ne = Ne(42483);
+     var Xk = jk(42707),
+       xk = jk(42723);
```

#### 29. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L554-L556` → after: `L554-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L554-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L555) · [Before (L554-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L554-L556)

```diff
-       if (!Re.b.supported || void 0 === ee) return;
-       const Pe = new Re.b,
-         Ne = new Ae.c,
+       if (!Ck.e.supported || void 0 === kk) return;
+       const Rk = new Ck.e,
```

#### 30. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L581` → after: `L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L581)

```diff
-                     console.warn(`Session replay couldn't recover what an earlier page load left of ${Me.recordingId}; forgetting it.`, Ne), qe = {
+                     console.warn(`Session replay couldn't recover what an earlier page load left of ${rk.recordingId}; forgetting it.`, jk), Yk = {
```

#### 31. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L593` → after: `L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L593)

```diff
-               console.warn(`Session replay couldn't forget ${Me.recordingId}'s journal.`, Ne)
+               console.warn(`Session replay couldn't forget ${rk.recordingId}'s journal.`, jk)
```

#### 32. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L602` → after: `L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L602)

```diff
-             return new ne.e((null !== (Pe = ee.endpoints) && void 0 !== Pe ? Pe : (0, te.e)()).segmentUploadUrl, {
+             return new xk.c((null !== (Rk = kk.endpoints) && void 0 !== Rk ? Rk : (0, Tk.b)()).segmentUploadUrl, {
```

#### 33. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L608` → after: `L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L608)

```diff
-             return (0, xe.b)((null !== (Ne = ee.endpoints) && void 0 !== Ne ? Ne : (0, te.e)()).manifestUrl, Pe)
+             return (0, Ak.d)((null !== (jk = kk.endpoints) && void 0 !== jk ? jk : (0, Tk.b)()).manifestUrl, Rk)
```

#### 34. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L611` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611) · [Before (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L611)

```diff
-             await ee.request((0, Le.B)(Pe), {
+             await kk.request((0, Ek.t)(Rk), {
```

#### 35. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L617` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L617)

```diff
-           postTimeline: me.e,
+           postTimeline: Gk.c,
```

#### 36. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L619` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619) · [Before (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L619)

```diff
-           packDom: ee => le.pack(ee).catch((() => (0, Ye.e)(ee))),
+           packDom: kk => ck.pack(kk).catch((() => (0, wk.c)(kk))),
```

#### 37. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L624)

```diff
-             return null !== (Pe = ee.lateUploadUntilMs) && void 0 !== Pe ? Pe : ee.expiresAtMs + Me.d
+             return null !== (Rk = kk.lateUploadUntilMs) && void 0 !== Rk ? Rk : kk.expiresAtMs + rk.d
```

#### 38. `bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js` (Changed code · before: `L630-L631` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/01324ce2ac292a5049dec08ebe53f5ef867ff6b1...build/bloxd.io/dgk76.0ac415f8#diff-fe75888c5606496c5274bc949ed44695f38117428019029211c776ad64879b3a) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/dgk76.0ac415f8/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/01324ce2ac292a5049dec08ebe53f5ef867ff6b1/bundles/bloxd.io/chunks/js/sessionReplayTailRecovery.js#L630-L631)

```diff
-       for (const Me of se) "live" !== Me.outcome && console.info(`Session replay: ${Me.outcome} what an earlier page load left of ${Me.recordingId} (${Me.videoSegments} video, ${Me.telemetrySegments} telemetry, ${Me.domSegments} page recording, ${Me.timelineEvents} timeline event … [truncated]
-       0 === (await Pe.listRecordings()).length && qe.k.removeItem(Le.t)
+       for (const rk of yk) "live" !== rk.outcome && console.info(`Session replay: ${rk.outcome} what an earlier page load left of ${rk.recordingId} (${rk.videoSegments} video, ${rk.telemetrySegments} telemetry, ${rk.domSegments} page recording, ${rk.timelineEvents} timeline event … [truncated]
+       0 === (await Rk.listRecordings()).length && Yk.k.removeItem(Ek.n)
```
