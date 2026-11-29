# Changed — Bundle Modifications Report (Part 050 / 156)

- **Updated at**: `2026-11-29T13:25 JST`
- **Part**: `50 / 156` (**445** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (75ii39.2d2d305d → rsoc6a.fa9d956b · continued)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 20. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L218)

```diff
-         this.frames = 0, this.looked = 0, this.idle = 0, this.gM = 0, this.pastLimit = 0, this.lockSkips = 0, this.lg = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
+         this.frames = 0, this.looked = 0, this.idle = 0, this.YF = 0, this.pastLimit = 0, this.lockSkips = 0, this.Fe = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.turned = [0, 0], this.peakR … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L221` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L221) · [Before (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L221)

```diff
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.gM > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.YF > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 22. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L224)

```diff
-         return this.gM > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
+         return this.YF > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
```

#### 23. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L232` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L232) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L232)

```diff
-           if (FJ.p.step(ZJ, cJ), !JJ.topicOn) return;
+           if (LX.k.step(RX, CX), !XX.topicOn) return;
```

#### 24. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L245)

```diff
-             case FJ.m.idle:
+             case LX.j.idle:
```

#### 25. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L247-L250` → after: `L247-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L247-L250) · [Before (L247-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L247-L250)

```diff
-             case FJ.m.lg:
-               return void gJ.lg++;
-             case FJ.m.bM:
-               return gJ.lockSkips++, void(0 === nJ && 0 === WJ || JJ.outlier(`lock skip dropped raw (${hJ(nJ)}, ${hJ(WJ)}) at ${SJ(eJ)} ms`))
+             case LX.j.Fe:
+               return void eX.Fe++;
+             case LX.j.Xx:
+               return eX.lockSkips++, void(0 === nX && 0 === AX || XX.outlier(`lock skip dropped raw (${dX(nX)}, ${dX(AX)}) at ${hX(fX)} ms`))
```

#### 26. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L254-L255` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L254-L255) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L254-L255)

```diff
-             qJ = `raw (${hJ(nJ)}, ${hJ(WJ)}) over ${SJ(sJ)} ms, limit ${hJ(tJ)}, filter v (${RJ.toFixed(3)}, ${CJ.toFixed(3)}) px/ms, at ${SJ(eJ)} ms`;
-           iJ === FJ.m.gM ? (gJ.gM++, JJ.outlier(`spike put right: ${qJ} -> turned (${hJ(PJ)}, ${hJ(xJ)})`)) : pJ ? (gJ.pastLimit++, JJ.outlier(`kept past limit: ${qJ}`)) : sJ > 50 && (gJ.longFrames++, JJ.remote || JJ.outlier(`long frame: ${qJ}, turned in full`))
+             QX = `raw (${dX(nX)}, ${dX(AX)}) over ${hX(aX)} ms, limit ${dX(NX)}, filter v (${PX.toFixed(3)}, ${GX.toFixed(3)}) px/ms, at ${hX(fX)} ms`;
+           cX === LX.j.YF ? (eX.YF++, XX.outlier(`spike put right: ${QX} -> turned (${dX(oX)}, ${dX(iX)})`)) : bX ? (eX.pastLimit++, XX.outlier(`kept past limit: ${QX}`)) : aX > 50 && (eX.longFrames++, XX.remote || XX.outlier(`long frame: ${QX}, turned in full`))
```

#### 27. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L258)

```diff
-           if (FJ.p.mouseMove(JJ, ZJ), !this.topicOn) return;
+           if (LX.k.mouseMove(XX, RX), !this.topicOn) return;
```

#### 28. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L266` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L266) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L266)

```diff
-           cJ.eventMax = Math.max(cJ.eventMax, nJ), nJ >= 200 && (cJ.bigEvents++, this.eventOutlier(`big mousemove (${eJ}, ${sJ}) at ${SJ(JJ.timeStamp)} ms, lock ${ZJ?"xx":"free"}`))
+           CX.eventMax = Math.max(CX.eventMax, nX), nX >= 200 && (CX.bigEvents++, this.eventOutlier(`big mousemove (${fX}, ${aX}) at ${hX(XX.timeStamp)} ms, lock ${RX?"ii":"free"}`))
```

#### 29. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L269` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L269) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L269)

```diff
-           JJ ? FJ.p.lockGained() : FJ.p.change(FJ.d.lockLost), this.topicOn && (0, sJ.l)("look", `pointer lock ${JJ?`gained (${JJ.tagName.toLowerCase()})`:"lost"} at ${SJ(performance.now())} ms`)
+           XX ? LX.k.lockGained() : LX.k.change(LX.e.lockLost), this.topicOn && (0, aX.n)("look", `pointer lock ${XX?`gained (${XX.tagName.toLowerCase()})`:"lost"} at ${hX(performance.now())} ms`)
```

#### 30. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L271)

```diff
-           FJ.p.change(FJ.d.lockError), this.topicOn && (0, sJ.l)("look", `pointer lock request failed at ${SJ(performance.now())} ms`)
+           LX.k.change(LX.e.lockError), this.topicOn && (0, aX.n)("look", `pointer lock request failed at ${hX(performance.now())} ms`)
```

#### 31. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L273` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L273) · [Before (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L273)

```diff
-           FJ.p.change("hidden" === document.visibilityState ? FJ.d.hidden : FJ.d.visible), this.topicOn && (0, sJ.l)("look", `page ${document.visibilityState} at ${SJ(performance.now())} ms`)
+           LX.k.change("hidden" === document.visibilityState ? LX.e.hidden : LX.e.visible), this.topicOn && (0, aX.n)("look", `page ${document.visibilityState} at ${hX(performance.now())} ms`)
```

#### 32. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L275` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L275) · [Before (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L275)

```diff
-           FJ.p.change(FJ.d.focus)
+           LX.k.change(LX.e.focus)
```

#### 33. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L277` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L277) · [Before (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L277)

```diff
-           FJ.p.change(FJ.d.blur)
+           LX.k.change(LX.e.blur)
```

#### 34. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L283-L284` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L283-L284) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L283-L284)

```diff
-             cJ = [`${JJ.frames} frames (${JJ.looked} looked, ${JJ.idle} idle${"wasm"===FJ.p.client?`, ${JJ.lg} carried`:""})`, `dt avg ${SJ(ZJ)} min ${SJ(JJ.dtMin)} max ${SJ(JJ.dtMax)}, ${JJ.longFrames} long`, `${JJ.events} mousemoves (max ${hJ(JJ.eventMax)} px, ${JJ.bigEvents} b … [truncated]
-           JJ.dropped > 0 && cJ.push(`${JJ.dropped} doubled spike copies dropped`), JJ.cameraSets > 0 && cJ.push(`${JJ.cameraSets} camera sets`), JJ.cameraSetsLost > 0 && cJ.push(`${JJ.cameraSetsLost} camera set records lost`), JJ.lost > 0 && cJ.push(`${JJ.lost} records lost`), JJ … [truncated]
+             CX = [`${XX.frames} frames (${XX.looked} looked, ${XX.idle} idle${"wasm"===LX.k.client?`, ${XX.Fe} carried`:""})`, `dt avg ${hX(RX)} min ${hX(XX.dtMin)} max ${hX(XX.dtMax)}, ${XX.longFrames} long`, `${XX.events} mousemoves (max ${dX(XX.eventMax)} px, ${XX.bigEvents} b … [truncated]
+           XX.dropped > 0 && CX.push(`${XX.dropped} doubled spike copies dropped`), XX.cameraSets > 0 && CX.push(`${XX.cameraSets} camera sets`), XX.cameraSetsLost > 0 && CX.push(`${XX.cameraSetsLost} camera set records lost`), XX.lost > 0 && CX.push(`${XX.lost} records lost`), XX … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L288)

```diff
-         if (FJ.p.start(JJ, null !== document.pointerLockElement), this.takes = ZJ, this.topicOn) {
+         if (LX.k.start(XX, null !== document.pointerLockElement), this.takes = RX, this.topicOn) {
```

#### 36. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L292` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L292) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L292)

```diff
-           (0, sJ.l)("look", `start: ${JJ} client, dpr ${window.devicePixelRatio}, screen ${ZJ.width}x${ZJ.height}, pointer lock ${document.pointerLockElement?"xx":"free"}`)
+           (0, aX.n)("look", `start: ${XX} client, dpr ${window.devicePixelRatio}, screen ${RX.width}x${RX.height}, pointer lock ${document.pointerLockElement?"ii":"free"}`)
```

#### 37. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L297` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L297) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L297)

```diff
-         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
+         }), window.addEventListener("focus", this.onFocus), window.addEventListener("blur", this.onBlur), document.addEventListener("pointerlockchange", this.onLockChange), document.addEventListener("pointerlockerror", this.onLockError), document.addEventListener("visibilitychang … [truncated]
```

#### 38. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L301)

```diff
-         ZJ.outliers >= 20 ? ZJ.suppressed++ : (ZJ.outliers++, (0, sJ.l)("look", JJ))
+         RX.outliers >= 20 ? RX.suppressed++ : (RX.outliers++, (0, aX.n)("look", XX))
```

#### 39. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L305)

```diff
-         ZJ.eventLines >= 10 ? ZJ.suppressed++ : (ZJ.eventLines++, (0, sJ.l)("look", JJ))
+         RX.eventLines >= 10 ? RX.suppressed++ : (RX.eventLines++, (0, aX.n)("look", XX))
```

#### 40. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L311-L312` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L311-L312) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L311-L312)

```diff
-           this.counted(FJ.d.stepsLost, JJ[0]), this.counted(FJ.d.droppedCopies, JJ[1]);
-           for (let ZJ = iJ; ZJ + FJ.e <= JJ.length; ZJ += FJ.e) this.record(JJ, ZJ)
+           this.counted(LX.e.stepsLost, XX[0]), this.counted(LX.e.droppedCopies, XX[1]);
+           for (let RX = cX; RX + LX.g <= XX.length; RX += LX.g) this.record(XX, RX)
```

#### 41. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L316-L317` → after: `L316-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L316-L317) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L316-L317)

```diff
-           this.counted(FJ.d.cameraSetsLost, ZJ[0]);
-           for (let JJ = eJ.e; JJ + eJ.h <= ZJ.length; JJ += eJ.h) FJ.p.cameraSet(ZJ, JJ), this.topicOn && (this.tally.cameraSets++, this.outlier(xJ(ZJ, JJ)))
+           this.counted(LX.e.cameraSetsLost, RX[0]);
+           for (let XX = fX.e; XX + fX.f <= RX.length; XX += fX.f) LX.k.cameraSet(RX, XX), this.topicOn && (this.tally.cameraSets++, this.outlier(iX(RX, XX)))
```

#### 42. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L321` → after: `L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L321) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L321)

```diff
-         this.counted(FJ.d.droppedCopies, 1)
+         this.counted(LX.e.droppedCopies, 1)
```

#### 43. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L325)

```diff
-         if (FJ.p.change(JJ, ZJ), !this.topicOn) return;
+         if (LX.k.change(XX, RX), !this.topicOn) return;
```

#### 44. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L327` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L327) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L327)

```diff
-         JJ === FJ.d.droppedCopies ? cJ.dropped += ZJ : JJ === FJ.d.stepsLost ? cJ.lost += ZJ : cJ.cameraSetsLost += ZJ
+         XX === LX.e.droppedCopies ? CX.dropped += RX : XX === LX.e.stepsLost ? CX.lost += RX : CX.cameraSetsLost += RX
```

#### 45. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/251.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/251.js#L355-L356)

```diff
-       } = await cJ.e(35).then((() => cJ(35331)));
-       await eJ, FJ.p.save({
+       } = await CX.e(35).then((() => CX(35354)));
+       await fX, LX.k.save({
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (129 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L4)

```diff
-   45423: (JJ, ZJ, cJ) => {
+   45481: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L8-L14)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(3063),
-       nJ = cJ(4808),
-       WJ = cJ(4794),
-       PJ = cJ(1138),
-       xJ = cJ(1140),
-       FJ = cJ(1116),
+     var fX = CX(58),
+       aX = CX(3059),
+       nX = CX(4721),
+       AX = CX(4707),
+       oX = CX(1213),
+       iX = CX(1216),
+       LX = CX(1189),
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L16-L33` → after: `L16-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L16-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L16-L33) · [Before (L16-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L16-L33)

```diff
-       hJ = cJ(1266),
-       SJ = cJ(631),
-       RJ = cJ(620),
-       CJ = cJ(1201),
-       tJ = cJ(3198),
-       gJ = cJ(1660),
-       pJ = cJ(3696),
-       qJ = cJ(38188),
-       jJ = cJ(3200),
-       IJ = cJ(4400),
-       wJ = cJ(2132),
-       LJ = cJ(1536),
-       AJ = cJ(3232),
-       bJ = cJ(3334),
-       EJ = cJ(16),
-       HJ = cJ(3858),
- ... (2 more removed lines; see GitHub link above)
+       dX = CX(1329),
+       hX = CX(663),
+       PX = CX(658),
+       GX = CX(1275),
+       NX = CX(3191),
+       eX = CX(1717),
+       bX = CX(3643),
+       QX = CX(38134),
+       TX = CX(3194),
+       uX = CX(4311),
+       jX = CX(2188),
+       SX = CX(1590),
+       zX = CX(3224),
+       WX = CX(3326),
+       ZX = CX(23),
+       JX = CX(3784),
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L48)

```diff
-           return null !== (eJ = null !== (sJ = this.slots.get(cJ)) && void 0 !== sJ ? sJ : ZJ.get(cJ)) && void 0 !== eJ ? eJ : JJ
+           return null !== (fX = null !== (aX = this.slots.get(CX)) && void 0 !== aX ? aX : RX.get(CX)) && void 0 !== fX ? fX : XX
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L52` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L52) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L52)

```diff
-     class QJ extends HJ.b {
+     class MX extends JX.e {
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L70-L71` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L70-L71) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L70-L71)

```diff
-         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(JJ)) || this.unsaved.before.set(JJ, null !== (cJ = null === (eJ = this.getState().data) || void 0 === eJ ? void 0 : eJ[JJ]) && void 0 !== cJ ? cJ : {});
-         this.unsaved.slots.set(JJ, ZJ), this.update((cJ => cJ.map(((cJ, eJ) => eJ === JJ ? ZJ : cJ)))), this.sending || this.sendUnsaved()
+         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(XX)) || this.unsaved.before.set(XX, null !== (CX = null === (fX = this.getState().data) || void 0 === fX ? void 0 : fX[XX]) && void 0 !== CX ? CX : {});
+         this.unsaved.slots.set(XX, RX), this.update((CX => CX.map(((CX, fX) => fX === XX ? RX : CX)))), this.sending || this.sendUnsaved()
```

#### 7. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L102-L103)

```diff
-               const ZJ = [...cJ.values()].every(qJ.f);
-               vJ.e.showMessage({
+               const RX = [...CX.values()].every(QX.e);
+               BX.j.showMessage({
```

#### 8. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L109)

```diff
-                 return null !== (cJ = eJ.get(ZJ)) && void 0 !== cJ ? cJ : JJ
+                 return null !== (CX = fX.get(RX)) && void 0 !== CX ? CX : XX
```

#### 9. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L119-L126` → after: `L119-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L119-L126) · [Before (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L119-L126)

```diff
-     var GJ = cJ(45428),
-       kJ = cJ(1656),
-       dJ = cJ(3311),
-       MJ = cJ(4208),
-       YJ = cJ(4392),
-       uJ = cJ(3255),
-       OJ = cJ(1409);
-     cJ(35509), cJ(4402);
+     var FX = CX(45487),
+       xX = CX(1711),
+       yX = CX(3305),
+       kX = CX(4131),
+       mX = CX(4305),
+       vX = CX(3248),
+       KX = CX(1482);
+     CX(35535), CX(4314);
```

#### 10. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L128-L134` → after: `L128-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L128-L134) · [Before (L128-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L128-L134)

```diff
-     var KJ = cJ(3237),
-       lJ = cJ(4410),
-       NJ = cJ(4413),
-       yJ = cJ(1440),
-       DJ = cJ(3380),
-       BJ = cJ(1427),
-       rJ = cJ(1317);
+     var qX = CX(3228),
+       lX = CX(4327),
+       YX = CX(4329),
+       DX = CX(1517),
+       IX = CX(3374),
+       wX = CX(1503),
+       HX = CX(1373);
```

#### 11. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L145)

```diff
-       } = (0, CJ.y)(), {
+       } = (0, GX.E)(), {
```

#### 12. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L148)

```diff
-       } = (0, HJ.i)(VJ, !1), {
+       } = (0, JX.j)(UX, !1), {
```

#### 13. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L150` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L150) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L150)

```diff
-       } = (0, PJ.b)();
+       } = (0, oX.e)();
```

#### 14. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L178` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L178) · [Before (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L178)

```diff
-             const nJ = (0, qJ.f)(JJ);
+             const nX = (0, QX.e)(XX);
```

#### 15. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L184` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L184) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L184)

```diff
-                 ...(0, LJ.cb)(),
+                 ...(0, SX.X)(),
```

#### 16. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L195)

```diff
-                   children: [(0, rJ.jsx)(OJ.e, {
+                   children: [(0, HX.jsx)(KX.c, {
```

#### 17. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L201)

```diff
-                     children: (0, rJ.jsx)(DJ.b, {
+                     children: (0, HX.jsx)(IX.c, {
```

#### 18. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L204)

```diff
-                   }), (0, rJ.jsx)(LJ.X, {
+                   }), (0, HX.jsx)(SX.R, {
```

#### 19. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L222)

```diff
-                 children: (0, rJ.jsx)(OJ.e, {
+                 children: (0, HX.jsx)(KX.c, {
```

#### 20. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L231-L232` → after: `L231-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L231-L232) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L231-L232)

```diff
-     var fJ = cJ(378),
-       XJ = cJ(1433);
+     var OX = CX(395),
+       gX = CX(1512);
```

#### 21. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L235` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L235) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L235)

```diff
-       (0, AJ.h)({
+       (0, zX.p)({
```

#### 22. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L244-L245` → after: `L244-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L244-L245) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L244-L245)

```diff
-         xs: ZJ,
-         Fs: cJ,
+         Aa: RX,
+         oa: CX,
```

#### 23. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L253)

```diff
-       } = (0, CJ.y)(), xJ = (0, bJ.w)(Date.now()), FJ = RJ.q.find((JJ => sJ.includes(JJ.rank))), iJ = PJ((void 0 === FJ ? xJ : (0, bJ.r)(FJ.id)).nameKey), {
+       } = (0, GX.E)(), iX = (0, WX.p)(Date.now()), LX = PX.q.find((XX => aX.includes(XX.rank))), cX = oX((void 0 === LX ? iX : (0, WX.j)(LX.id)).nameKey), {
```

#### 24. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L259)

```diff
-         const sJ = JJ.find((JJ => !(0, RJ.h)(RJ.q, JJ)));
+         const aX = XX.find((XX => !(0, PX.j)(PX.q, XX)));
```

#### 25. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L279)

```diff
-           subtitle: ZJ.some(SJ.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           subtitle: RX.some(hX.r) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
```

#### 26. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L290)

```diff
-       return (0, rJ.jsx)(XJ.i, {
+       return (0, HX.jsx)(gX.g, {
```

#### 27. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L311-L312` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L311-L312) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L311-L312)

```diff
-             xs: ZJ,
-             Fs: cJ
+             Aa: RX,
+             oa: CX
```

#### 28. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L317)

```diff
-     var oJ = cJ(37866);
+     var rX = CX(37816);
```

#### 29. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L320` → after: `L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L320) · [Before (L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L320)

```diff
-       return !(0, dJ.y)(JJ, ZJ) && !(0, dJ.H)(JJ, ZJ, cJ)
+       return !(0, yX.v)(XX, RX) && !(0, yX.G)(XX, RX, CX)
```

#### 30. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L324)

```diff
-       return !(0, dJ.G)(JJ, ZJ)
+       return !(0, yX.C)(XX, RX)
```

#### 31. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L328)

```diff
-       return kJ.k.find((ZJ => (0, kJ.e)(ZJ) === JJ))
+       return xX.p.find((RX => (0, xX.f)(RX) === XX))
```

#### 32. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L334-L335` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L334-L335) · [Before (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L334-L335)

```diff
-       const sJ = (0, tJ.k)(JJ, ZJ).cosmeticPack;
-       return kJ.p.includes(sJ) ? sJ : null !== (eJ = (0, dJ.f)(JJ, ZJ).find((JJ => kJ.p.includes(JJ)))) && void 0 !== eJ ? eJ : null
+       const aX = (0, NX.j)(XX, RX).cosmeticPack;
+       return xX.s.includes(aX) ? aX : null !== (fX = (0, yX.d)(XX, RX).find((XX => xX.s.includes(XX)))) && void 0 !== fX ? fX : null
```

#### 33. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L340` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L340) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L340)

```diff
-           for (const [eJ, sJ] of Object.entries(gJ.d)) {
+           for (const [fX, aX] of Object.entries(eX.b)) {
```

#### 34. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L343)

```diff
-             const nJ = null !== (cJ = cZ(eJ)) && void 0 !== cJ ? cJ : sJ.cosmeticPack;
+             const nX = null !== (CX = CR(fX)) && void 0 !== CX ? CX : aX.cosmeticPack;
```

#### 35. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L347)

```diff
-               })) && kJ.p.includes(nJ)) return nJ
+               })) && xX.s.includes(nX)) return nX
```

#### 36. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L355)

```diff
-         nJ = "characters" === JJ ? hJ.p : [JJ, ...hJ.p.filter((ZJ => ZJ !== JJ))];
+         nX = "characters" === XX ? dX.w : [XX, ...dX.w.filter((RX => RX !== XX))];
```

#### 37. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L361)

```diff
-         const PJ = void 0 === (0, kJ.e)(nJ) ? -1 : sJ.findIndex((JJ => JJ.pack === nJ)); - 1 === PJ ? sJ.push({
+         const oX = void 0 === (0, xX.f)(nX) ? -1 : aX.findIndex((XX => XX.pack === nX)); - 1 === oX ? aX.push({
```

#### 38. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L371)

```diff
-     var nZ = cJ(3099);
+     var nR = CX(3091);
```

#### 39. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L396)

```diff
-       } = (0, CJ.y)();
+       } = (0, GX.E)();
```

#### 40. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L404` → after: `L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L404) · [Before (L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L404)

```diff
-           return (0, rJ.jsxs)(LJ.o, {
+           return (0, HX.jsxs)(SX.n, {
```

#### 41. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L407)

```diff
-               (0, MJ.f)(eJ, "triedOnGet")
+               (0, kX.k)(fX, "triedOnGet")
```

#### 42. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L409` → after: `L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L409) · [Before (L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L409)

```diff
-             children: [(0, rJ.jsx)(OJ.e, {
+             children: [(0, HX.jsx)(KX.c, {
```

#### 43. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L418-L419` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L418-L419) · [Before (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L418-L419)

```diff
-     var xZ = cJ(3681),
-       FZ = cJ(3689);
+     var iR = CX(3631),
+       LR = CX(3639);
```

#### 44. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L422` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L422) · [Before (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L422)

```diff
-       return null !== JJ && !(0, xZ.e)(FZ.b, ZJ, cJ, JJ.collected, JJ.ownedPacks)
+       return null !== XX && !(0, iR.e)(LR.d, RX, CX, XX.collected, XX.ownedPacks)
```

#### 45. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L442)

```diff
-       } = (0, CJ.y)(), {
+       } = (0, GX.E)(), {
```

#### 46. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L444)

```diff
-       } = (0, PJ.b)(), nJ = null !== (ZJ = sJ.dailyDrop) && void 0 !== ZJ && ZJ.hidden ? eJ("dailyDrop:lockedFromHidden") : eJ("dailyDrop:lockedFrom");
+       } = (0, oX.e)(), nX = null !== (RX = aX.dailyDrop) && void 0 !== RX && RX.hidden ? fX("dailyDrop:lockedFromHidden") : fX("dailyDrop:lockedFrom");
```

#### 47. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L462)

```diff
-       } = (0, CJ.y)(), WJ = kJ.d[ZJ].purchasable && !cJ.includes(ZJ) && kJ.p.includes(ZJ), PJ = MJ.i[ZJ];
+       } = (0, GX.E)(), AX = xX.c[RX].purchasable && !CX.includes(RX) && xX.s.includes(RX), oX = kX.n[RX];
```

#### 48. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L472)

```diff
-           }), (WJ || eJ) && (0, rJ.jsxs)(LJ.I, {
+           }), (AX || fX) && (0, HX.jsxs)(SX.D, {
```

#### 49. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L474` → after: `L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L474) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L474)

```diff
-               WJ ? (0, MJ.f)(ZJ) : (0, AJ.h)({
+               AX ? (0, kX.k)(RX) : (0, zX.p)({
```

#### 50. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L479)

```diff
-             children: [(0, rJ.jsx)(OJ.e, {
+             children: [(0, HX.jsx)(KX.c, {
```

#### 51. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L483)

```diff
-         }), WJ && "bee" === ZJ && (0, rJ.jsx)(MJ.b, {}), sJ]
+         }), AX && "bee" === RX && (0, HX.jsx)(kX.e, {}), aX]
```

#### 52. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L498)

```diff
-       } = (0, CJ.y)(), xJ = new Set(ZJ), FJ = new Map, SJ = Object.keys(tJ.f.emote).sort(((JJ, ZJ) => {
+       } = (0, GX.E)(), iX = new Set(RX), LX = new Map, hX = Object.keys(NX.f.emote).sort(((XX, RX) => {
```

#### 53. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L500)

```diff
-         return (null !== (cJ = null === (eJ = (0, tJ.k)("emote", JJ)) || void 0 === eJ ? void 0 : eJ.clientIdx) && void 0 !== cJ ? cJ : 0) - (null !== (sJ = null === (nJ = (0, tJ.k)("emote", ZJ)) || void 0 === nJ ? void 0 : nJ.clientIdx) && void 0 !== sJ ? sJ : 0)
+         return (null !== (CX = null === (fX = (0, NX.j)("emote", XX)) || void 0 === fX ? void 0 : fX.clientIdx) && void 0 !== CX ? CX : 0) - (null !== (aX = null === (nX = (0, NX.j)("emote", RX)) || void 0 === nX ? void 0 : nX.clientIdx) && void 0 !== aX ? aX : 0)
```

#### 54. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L502-L503` → after: `L502-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L502-L503) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L502-L503)

```diff
-         const ZJ = (0, tJ.n)("emote", JJ),
-           sJ = (0, dJ.H)("emote", JJ, cJ);
+         const RX = (0, NX.k)("emote", XX),
+           aX = (0, yX.G)("emote", XX, CX);
```

#### 55. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L507)

```diff
-         const JJ = (0, tJ.k)("emote", iJ).cosmeticPack;
+         const XX = (0, NX.j)("emote", cX).cosmeticPack;
```

#### 56. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L519` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L519) · [Before (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L519)

```diff
-               max: hJ.k
+               max: dX.m
```

#### 57. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L536` → after: `L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L536) · [Before (L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L536)

```diff
-                   SJ = ZJ.length >= hJ.k,
+                   hX = RX.length >= dX.m,
```

#### 58. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L539` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L539) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L539)

```diff
-                   tJ = (0, jJ.f)(JJ);
+                   NX = (0, TX.h)(XX);
```

#### 59. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L552` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L552) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L552)

```diff
-                         backgroundImage: `url(${(0,lJ.f)("emote",JJ)})`
+                         backgroundImage: `url(${(0,lX.e)("emote",XX)})`
```

#### 60. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L557` → after: `L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L557) · [Before (L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L557)

```diff
-                       children: null !== (eJ = null === tJ || void 0 === tJ ? void 0 : tJ.displayName) && void 0 !== eJ ? eJ : JJ
+                       children: null !== (fX = null === NX || void 0 === NX ? void 0 : NX.displayName) && void 0 !== fX ? fX : XX
```

#### 61. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L564)

```diff
-                     }), RJ && (0, rJ.jsx)(OJ.e, {
+                     }), PX && (0, HX.jsx)(KX.c, {
```

#### 62. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L580` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L580) · [Before (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L580)

```diff
-                             xJ.has(JJ) ? sJ(ZJ.filter((ZJ => ZJ !== JJ))) : ZJ.length >= hJ.k || sJ([...ZJ, JJ])
+                             iX.has(XX) ? aX(RX.filter((RX => RX !== XX))) : RX.length >= dX.m || aX([...RX, XX])
```

#### 63. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L583` → after: `L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L583) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L583)

```diff
-                         children: (0, rJ.jsx)(OJ.e, {
+                         children: (0, HX.jsx)(KX.c, {
```

#### 64. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L605)

```diff
-         } = (0, CJ.y)(),
+         } = (0, GX.E)(),
```

#### 65. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L609-L610` → after: `L609-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L609-L610) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L609-L610)

```diff
-         } = (0, PJ.b)(),
-         vJ = (0, sJ.e)(),
+         } = (0, oX.e)(),
+         BX = (0, aX.b)(),
```

#### 66. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L620` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L620) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L620)

```diff
-       } = (0, IJ.d)(), xZ = (0, eJ.useRef)(hJ.p.reduce(((JJ, ZJ) => (JJ[ZJ] = (0, pJ.b)(ZJ), JJ)), {})), FZ = (0, eJ.useRef)(!1), SZ = (0, eJ.useRef)(null), tZ = (0, eJ.useRef)(nZ);
+       } = (0, uX.c)(), iR = (0, fX.useRef)(dX.w.reduce(((XX, RX) => (XX[RX] = (0, bX.d)(RX), XX)), {})), LR = (0, fX.useRef)(!1), hR = (0, fX.useRef)(null), NR = (0, fX.useRef)(nR);
```

#### 67. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L641-L643` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L641-L643) · [Before (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L641-L643)

```diff
-         const WJ = (0, tJ.k)(JJ, ZJ);
-         if (null !== WJ && void 0 !== WJ && WJ.colourGroup && null !== (eJ = kJ.d[WJ.cosmeticPack].colourGroups) && void 0 !== eJ && null !== (sJ = eJ[WJ.colourGroup]) && void 0 !== sJ && sJ.showSwatchSelector) {
-           const cJ = (0, tJ.i)(ZJ);
+         const AX = (0, NX.j)(XX, RX);
+         if (null !== AX && void 0 !== AX && AX.colourGroup && null !== (fX = xX.c[AX.cosmeticPack].colourGroups) && void 0 !== fX && null !== (aX = fX[AX.colourGroup]) && void 0 !== aX && aX.showSwatchSelector) {
+           const CX = (0, NX.h)(RX);
```

#### 68. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L646` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L646) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L646)

```diff
-             [`${WJ.cosmeticPack}_${JJ}_${WJ.colourGroup}`]: parseInt(cJ[1])
+             [`${AX.cosmeticPack}_${XX}_${AX.colourGroup}`]: parseInt(CX[1])
```

#### 69. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L674)

```diff
-           outfit: (0, qJ.i)(xZ.current)
+           outfit: (0, QX.g)(iR.current)
```

#### 70. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L678)

```diff
-       }(0, wJ.c)("cosmeticsUpdated", (JJ => {
+       }(0, jX.d)("cosmeticsUpdated", (XX => {
```

#### 71. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L682-L683` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L682-L683) · [Before (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L682-L683)

```diff
-             xs: eJ,
-             Fs: sJ
+             Aa: fX,
+             oa: aX
```

#### 72. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L708` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L708) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L708)

```diff
-         aZ = null !== (ZJ = null !== (cJ = QJ.nameColour) && void 0 !== cJ ? cJ : HJ.getPlayerCosmetics().nameColour) && void 0 !== ZJ ? ZJ : SJ.d,
+         pR = null !== (RX = null !== (CX = MX.nameColour) && void 0 !== CX ? CX : JX.getPlayerCosmetics().nameColour) && void 0 !== RX ? RX : hX.b,
```

#### 73. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L715-L716` → after: `L715-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L715-L716) · [Before (L715-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L715-L716)

```diff
-           const ZJ = (0, tJ.n)(jJ, JJ),
-             cJ = (0, dJ.H)(jJ, JJ, LZ);
+           const RX = (0, NX.k)(TX, XX),
+             CX = (0, yX.G)(TX, XX, SR);
```

#### 74. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L720` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L720) · [Before (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L720)

```diff
-           return (null !== (cJ = null === (eJ = (0, tJ.k)(jJ, JJ)) || void 0 === eJ ? void 0 : eJ.clientIdx) && void 0 !== cJ ? cJ : 0) - (null !== (sJ = null === (nJ = (0, tJ.k)(jJ, ZJ)) || void 0 === nJ ? void 0 : nJ.clientIdx) && void 0 !== sJ ? sJ : 0)
+           return (null !== (CX = null === (fX = (0, NX.j)(TX, XX)) || void 0 === fX ? void 0 : fX.clientIdx) && void 0 !== CX ? CX : 0) - (null !== (aX = null === (nX = (0, NX.j)(TX, RX)) || void 0 === nX ? void 0 : nX.clientIdx) && void 0 !== aX ? aX : 0)
```

#### 75. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L725)

```diff
-         const JJ = null === (VZ = (0, tJ.k)(jJ, eJ)) || void 0 === VZ ? void 0 : VZ.cosmeticPack;
+         const XX = null === (UR = (0, NX.j)(TX, fX)) || void 0 === UR ? void 0 : UR.cosmeticPack;
```

#### 76. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L733-L734` → after: `L733-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L733-L734) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L733-L734)

```diff
-             const WJ = `${nJ.cosmeticPack}_${nJ.colourGroup}`;
-             (JZ(JJ, sJ, ZJ) ? eJ : cJ).add(WJ)
+             const AX = `${nX.cosmeticPack}_${nX.colourGroup}`;
+             (XR(XX, aX, RX) ? fX : CX).add(AX)
```

#### 77. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L744` → after: `L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L744) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L744)

```diff
-           const cJ = null !== (dZ = null === (MZ = (0, tJ.k)(jJ, eJ)) || void 0 === MZ ? void 0 : MZ.colourGroup) && void 0 !== dZ ? dZ : null;
+           const CX = null !== (yR = null === (kR = (0, NX.j)(TX, fX)) || void 0 === kR ? void 0 : kR.colourGroup) && void 0 !== yR ? yR : null;
```

#### 78. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L750-L751` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L750-L751) · [Before (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L750-L751)

```diff
-             nJ = JJ ? null === (cJ = kJ.d[eJ].colourGroups) || void 0 === cJ ? void 0 : cJ[JJ] : void 0,
-             WJ = !0 === (null === nJ || void 0 === nJ ? void 0 : nJ.showSwatchSelector) && !GZ.has(`${eJ}_${JJ}`);
+             nX = XX ? null === (CX = xX.c[fX].colourGroups) || void 0 === CX ? void 0 : CX[XX] : void 0,
+             AX = !0 === (null === nX || void 0 === nX ? void 0 : nX.showSwatchSelector) && !FR.has(`${fX}_${XX}`);
```

#### 79. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L754` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L754) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L754)

```diff
-             const ZJ = null !== (PJ = yJ[`${eJ}_${jJ}_${JJ}`]) && void 0 !== PJ ? PJ : (0, kJ.i)(nJ.colours);
+             const RX = null !== (oX = DX[`${fX}_${TX}_${XX}`]) && void 0 !== oX ? oX : (0, xX.i)(nX.colours);
```

#### 80. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L759` → after: `L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L759) · [Before (L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L759)

```diff
-                 const cJ = (0, tJ.i)(JJ);
+                 const CX = (0, NX.h)(XX);
```

#### 81. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L774-L776` → after: `L774-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L774-L776) · [Before (L774-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L774-L776)

```diff
-       for (const [eJ, sJ] of Object.entries(gJ.d)) {
-         const JJ = kJ.d[sJ.cosmeticPack],
-           ZJ = (0, dJ.G)(sJ.cosmetics, LZ),
+       for (const [fX, aX] of Object.entries(eX.b)) {
+         const XX = xX.c[aX.cosmeticPack],
+           RX = (0, yX.C)(aX.cosmetics, SR),
```

#### 82. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L787)

```diff
-           children: [(0, rJ.jsx)(OJ.e, {
+           children: [(0, HX.jsx)(KX.c, {
```

#### 83. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L789` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L789) · [Before (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L789)

```diff
-           }), AJ((0, bJ.w)(Date.now()).unlockWithKey), bZ && (0, rJ.jsx)(LJ.o, {
+           }), zX((0, WX.p)(Date.now()).unlockWithKey), WR && (0, HX.jsx)(SX.n, {
```

#### 84. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L800` → after: `L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L800) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L800)

```diff
-               wornOutfit: (0, qJ.i)(xZ.current),
+               wornOutfit: (0, QX.g)(iR.current),
```

#### 85. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L821)

```diff
-                 showStoreLink: !kJ.l.includes(JJ) && ZJ.some((JJ => {
+                 showStoreLink: !xX.r.includes(XX) && RX.some((XX => {
```

#### 86. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L863` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L863) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L863)

```diff
-                             backgroundImage: `url(${(0,uJ.j)(ZJ)})`
+                             backgroundImage: `url(${(0,vX.g)(RX)})`
```

#### 87. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L865` → after: `L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L865) · [Before (L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L865)

```diff
-                         }), nJ && (0, rJ.jsx)(OJ.e, {
+                         }), nX && (0, HX.jsx)(KX.c, {
```

#### 88. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L876` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L876) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L876)

```diff
-             equippedEmoteIds: (0, pJ.h)(xZ.current.emote),
+             equippedEmoteIds: (0, bX.g)(iR.current.emote),
```

#### 89. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L880` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L880) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L880)

```diff
-               const ZJ = (0, pJ.j)(JJ);
+               const RX = (0, bX.k)(XX);
```

#### 90. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L890` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L890) · [Before (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L890)

```diff
-                 for (const cJ of hJ.p)(0, gJ.g)(cJ) && JJ(cJ, "skin" === cJ ? "skin_preview" : `${cJ}_none`, !1);
+                 for (const CX of dX.w)(0, eX.d)(CX) && XX(CX, "skin" === CX ? "skin_preview" : `${CX}_none`, !1);
```

#### 91. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L908-L909` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L908-L909) · [Before (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L908-L909)

```diff
-                   const WJ = eJ ? null === (cJ = kJ.d[JJ].colourGroups) || void 0 === cJ ? void 0 : cJ[eJ] : void 0,
-                     PJ = `${JJ}_${jJ}_${eJ}`;
+                   const AX = fX ? null === (CX = xX.c[XX].colourGroups) || void 0 === CX ? void 0 : CX[fX] : void 0,
+                     oX = `${XX}_${TX}_${fX}`;
```

#### 92. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L925` → after: `L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L925) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L925)

```diff
-                             CosmeticColorOptionSelected: (null !== (cJ = yJ[PJ]) && void 0 !== cJ ? cJ : (0, kJ.i)(WJ.colours)) === nJ
+                             CosmeticColorOptionSelected: (null !== (CX = DX[oX]) && void 0 !== CX ? CX : (0, xX.i)(AX.colours)) === nX
```

#### 93. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L928` → after: `L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L928) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L928)

```diff
-                             backgroundColor: `rgb(${sJ.rbg.join(",")})`
+                             backgroundColor: `rgb(${aX.rbg.join(",")})`
```

#### 94. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L937` → after: `L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L937) · [Before (L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L937)

```diff
-                               sJ = cJ ? (0, tJ.k)(jJ, cJ) : null,
+                               aX = CX ? (0, NX.j)(TX, CX) : null,
```

#### 95. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L939-L940` → after: `L939-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L939-L940) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L939-L940)

```diff
-                               xJ = WJ ? cJ : xZ.current[jJ],
-                               FJ = WJ ? sJ : (0, tJ.k)(jJ, xJ);
+                               iX = AX ? CX : iR.current[TX],
+                               LX = AX ? aX : (0, NX.j)(TX, iX);
```

#### 96. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L942-L943` → after: `L942-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L942-L943) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L942-L943)

```diff
-                             if ((null !== (ZJ = null === FJ || void 0 === FJ ? void 0 : FJ.colourGroup) && void 0 !== ZJ ? ZJ : null) !== eJ) return;
-                             const iJ = (0, tJ.i)(xJ);
+                             if ((null !== (RX = null === LX || void 0 === LX ? void 0 : LX.colourGroup) && void 0 !== RX ? RX : null) !== fX) return;
+                             const cX = (0, NX.h)(iX);
```

#### 97. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L945) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L945)

```diff
-                               const JJ = `${jJ}_${iJ[0]}_${nJ}`;
+                               const XX = `${TX}_${cX[0]}_${nX}`;
```

#### 98. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L965-L966` → after: `L965-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L965-L966) · [Before (L965-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L965-L966)

```diff
-                             } = SJ.h[ZJ];
-                             return [...JJ && !(0, RJ.e)(cJ) ? [RJ.u.rank] : [], ...void 0 === eJ || cJ.includes(eJ) ? [] : [eJ]]
+                             } = hX.i[RX];
+                             return [...XX && !(0, PX.e)(CX) ? [PX.r.rank] : [], ...void 0 === fX || CX.includes(fX) ? [] : [fX]]
```

#### 99. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L968` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L968) · [Before (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L968)

```diff
-                           return "nameColour" !== JJ || (0, fJ.fe)(cJ, ZJ) ? [] : [RJ.u.rank]
+                           return "nameColour" !== XX || (0, OX.we)(CX, RX) ? [] : [PX.r.rank]
```

#### 100. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L983-L984` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L983-L984) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L983-L984)

```diff
-                               xs: jJ,
-                               Fs: JJ,
+                               Aa: TX,
+                               oa: XX,
```

#### 101. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1014` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1014) · [Before (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1014)

```diff
-                           children: ["profileEffect" === jJ ? (0, rJ.jsx)(YJ.d, {
+                           children: ["profileEffect" === TX ? (0, HX.jsx)(mX.c, {
```

#### 102. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1019-L1021` → after: `L1019-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1019-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1019-L1021) · [Before (L1019-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1019-L1021)

```diff
-                             xs: jJ,
-                             Fs: JJ
-                           }), nJ && (0, rJ.jsx)(OJ.e, {
+                             Aa: TX,
+                             oa: XX
+                           }), nX && (0, HX.jsx)(KX.c, {
```

#### 103. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1028` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1028) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1028)

```diff
-                   }, null !== eJ && void 0 !== eJ ? eJ : "ungrouped")
+                   }, null !== fX && void 0 !== fX ? fX : "ungrouped")
```

#### 104. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1037` → after: `L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1037) · [Before (L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1037)

```diff
-               LP: nZ.id,
+               Qo: nR.id,
```

#### 105. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1041` → after: `L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1041) · [Before (L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1041)

```diff
-                 for (const JJ of hJ.p) jZ(JJ, xZ.current[JJ], !1)
+                 for (const XX of dX.w) TR(XX, iR.current[XX], !1)
```

#### 106. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1049-L1050` → after: `L1049-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1049-L1050) · [Before (L1049-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1049-L1050)

```diff
-                 if (!nJ.n || !JJ || void 0 === eJ || !sJ(PJ, xJ)) return;
-                 const FJ = (0, WJ.g)(HJ),
+                 if (!nX.p || !XX || void 0 === fX || !aX(oX, iX)) return;
+                 const LX = (0, AX.d)(JX),
```

#### 107. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1052` → after: `L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1052) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1052)

```diff
-                 iJ.setNametagShown(!1), (0, WJ.c)(eJ, FJ, (() => sJ(PJ, xJ))).catch((JJ => {
+                 cX.setNametagShown(!1), (0, AX.b)(fX, LX, (() => aX(oX, iX))).catch((XX => {
```

#### 108. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1062` → after: `L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1062) · [Before (L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1062)

```diff
-               }), XJ && (0, rJ.jsxs)(LJ.e, {
+               }), gX && (0, HX.jsxs)(SX.d, {
```

#### 109. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1069)

```diff
-                 children: [(0, rJ.jsx)(OJ.e, {
+                 children: [(0, HX.jsx)(KX.c, {
```

#### 110. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1079)

```diff
-   45428: (JJ, ZJ, cJ) => {
+   45487: (XX, RX, CX) => {
```

#### 111. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1083-L1089` → after: `L1083-L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1083-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1083-L1089) · [Before (L1083-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1083-L1089)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(3940),
-       nJ = cJ(1266),
-       WJ = cJ(3696),
-       PJ = cJ(35509),
-       xJ = cJ(4940),
-       FJ = cJ(1317);
+     var fX = CX(58),
+       aX = CX(3886),
+       nX = CX(1329),
+       AX = CX(3643),
+       oX = CX(35535),
+       iX = CX(4841),
+       LX = CX(1373);
```

#### 112. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1101` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1101) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1101)

```diff
-           LP: qJ,
+           Qo: QX,
```

#### 113. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1110` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1110) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1110)

```diff
-           } = (0, sJ.b)(LJ),
+           } = (0, aX.c)(SX),
```

#### 114. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1141` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1141) · [Before (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1141)

```diff
-               const cJ = Promise.all(nJ.p.map((ZJ => JJ.untilDrawn(ZJ)))).then((() => !0), (JJ => (console.error("Failed to draw the character preview", JJ), !1))),
+               const CX = Promise.all(nX.w.map((RX => XX.untilDrawn(RX)))).then((() => !0), (XX => (console.error("Failed to draw the character preview", XX), !1))),
```

#### 115. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1161` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1161) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1161)

```diff
-               for (const eJ of nJ.p) {
+               for (const fX of nX.w) {
```

#### 116. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1163` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1163) · [Before (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1163)

```diff
-                 JJ(eJ, null !== (cJ = ZJ[eJ]) && void 0 !== cJ ? cJ : (0, WJ.b)(eJ))
+                 XX(fX, null !== (CX = RX[fX]) && void 0 !== CX ? CX : (0, AX.d)(fX))
```

#### 117. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1196` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1196) · [Before (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1196)

```diff
-               uJ.current = JJ, null === (ZJ = HJ.current) || void 0 === ZJ || ZJ.setNametag(JJ && null !== (cJ = YJ.current) && void 0 !== cJ ? cJ : null)
+               vX.current = XX, null === (RX = JX.current) || void 0 === RX || RX.setNametag(XX && null !== (CX = mX.current) && void 0 !== CX ? CX : null)
```

#### 118. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1200)

```diff
-           const JJ = xJ.c.register(tJ);
+           const XX = iX.d.register(NX);
```

#### 119. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1204` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1204) · [Before (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1204)

```diff
-               eJ = PJ.f.openCharacter(LJ.current, gJ);
+               fX = oX.g.openCharacter(SX.current, eX);
```

#### 120. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1217` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1217) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1217)

```diff
-                   for (const JJ of nJ.p) {
+                   for (const XX of nX.w) {
```

#### 121. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1219` → after: `L1219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1219) · [Before (L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1219)

```diff
-                     eJ.setCosmetic(JJ, null !== (cJ = aJ.current[JJ]) && void 0 !== cJ ? cJ : (0, WJ.b)(JJ))
+                     fX.setCosmetic(XX, null !== (CX = pX.current[XX]) && void 0 !== CX ? CX : (0, AX.d)(XX))
```

#### 122. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1241` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1241) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1241)

```diff
-                 hJ.at(-1) === JJ && null === iJ && PJ.f.sharesCharacter() && JJ.reopen()
+                 dX.at(-1) === XX && null === cX && oX.g.sharesCharacter() && XX.reopen()
```

#### 123. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1250` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1250) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1250)

```diff
-           for (const ZJ of nJ.p) {
+           for (const RX of nX.w) {
```

#### 124. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1259` → after: `L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1259) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1259)

```diff
-           zJ && HJ.current.playEmote(null !== qJ && void 0 !== qJ ? qJ : null)
+           VX && JX.current.playEmote(null !== QX && void 0 !== QX ? QX : null)
```

#### 125. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1261` → after: `L1261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1261) · [Before (L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1261)

```diff
-           zJ && uJ.current && HJ.current.setNametag(null !== wJ && void 0 !== wJ ? wJ : null)
+           VX && vX.current && JX.current.setNametag(null !== jX && void 0 !== jX ? jX : null)
```

#### 126. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1294` → after: `L1294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1294) · [Before (L1294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1294)

```diff
-   37866: (JJ, ZJ, cJ) => {
+   37816: (XX, RX, CX) => {
```

#### 127. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1298-L1299` → after: `L1298-L1299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1298-L1299) · [Before (L1298-L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1298-L1299)

```diff
-     var eJ = cJ(2085),
-       sJ = cJ(1591);
+     var fX = CX(2140),
+       aX = CX(1649);
```

#### 128. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1322-L1323` → after: `L1322-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1322-L1323) · [Before (L1322-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1322-L1323)

```diff
-             xs: ZJ,
-             Fs: cJ
+             Aa: RX,
+             oa: CX
```

#### 129. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L1337-L1338` → after: `L1337-L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/252.js#L1337-L1338) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/252.js#L1337-L1338)

```diff
-           xs: cJ,
-           Fs: sJ
+           Aa: CX,
+           oa: aX
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L4)

```diff
-   37888: (JJ, ZJ, cJ) => {
+   37839: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L13-L14` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L10-L14) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L13-L14)

```diff
-       q: () => iZ,
-       r: () => tZ
+       p: () => PR,
+       s: () => dR,
+       t: () => TR,
+       u: () => cR,
+       y: () => NR
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L68)

```diff
-     var eZ = cJ(1215);
+     var fR = CX(1288);
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L130)

```diff
-         if (void 0 !== cJ) throw new Error(`duplicate sound name ${JJ} in ${cJ.group} and ${IZ}`);
+         if (void 0 !== CX) throw new Error(`duplicate sound name ${XX} in ${CX.group} and ${uR}`);
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L147)

```diff
-       if (void 0 === ZJ) throw new Error(`Invalid sound name ${JJ} (not in any sound group)`);
+       if (void 0 === RX) throw new Error(`Invalid sound name ${XX} (not in any sound group)`);
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L168)

```diff
-       if (!(JJ in nZ)) throw new Error(`Invalid sound group ${JJ}`);
+       if (!(XX in nR)) throw new Error(`Invalid sound group ${XX}`);
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L185)

```diff
-           const cJ = `${ZJ}\n${JJ}`;
+           const CX = `${RX}\n${XX}`;
```

#### 8. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L198)

```diff
-   37894: (JJ, ZJ, cJ) => {
+   37846: (XX, RX, CX) => {
```

#### 9. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L200-L201` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/253.js#L200-L201) · [Before (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/253.js#L200-L201)

```diff
-       b: () => eJ,
-       e: () => nJ
+       e: () => fX,
+       i: () => nX
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (211 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L4)

```diff
-   43049: (JJ, ZJ, cJ) => {
+   43085: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L8-L14)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(1572),
-       nJ = cJ(38500),
-       WJ = cJ(3496),
-       PJ = cJ(3503),
-       xJ = cJ(3482),
-       FJ = cJ(38141);
+     var fX = CX(58),
+       aX = CX(1619),
+       nX = CX(38477),
+       AX = CX(3472),
+       oX = CX(3477),
+       iX = CX(3460),
+       LX = CX(38091);
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L30)

```diff
-     var hJ = cJ(1116),
+     var dX = CX(1189),
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L32-L45` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L32-L45) · [Before (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L32-L45)

```diff
-       RJ = cJ(1201),
-       CJ = cJ(1409),
-       tJ = cJ(1400),
-       gJ = cJ(3829),
-       pJ = cJ(4317),
-       qJ = cJ(4764);
-     var jJ = cJ(2132),
-       IJ = cJ(1536),
-       wJ = cJ(38147),
-       LJ = cJ(3824),
-       AJ = cJ(3924),
-       bJ = cJ(38268),
-       EJ = cJ(4426),
-       HJ = cJ(378);
+       PX = CX(1275),
+       GX = CX(1482),
+       NX = CX(1479),
+       eX = CX(3749),
+       bX = CX(4226),
+       QX = CX(4674);
+     var TX = CX(2188),
+       uX = CX(1590),
+       jX = CX(38099),
+       SX = CX(3747),
+       zX = CX(3869),
+       WX = CX(38239),
+       ZX = CX(4354),
+       JX = CX(395);
```

#### 5. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L51)

```diff
-         return "string" === typeof eJ ? eJ : "entityName" in eJ ? eJ.entityName : "translationKey" in eJ ? JJ(eJ.translationKey, (0, RJ.p)(eJ.params, cJ)) : ""
+         return "string" === typeof fX ? fX : "entityName" in fX ? fX.entityName : "translationKey" in fX ? XX(fX.translationKey, (0, PX.q)(fX.params, CX)) : ""
```

#### 6. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L56-L57` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L56-L57) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L56-L57)

```diff
-       return sJ - eJ < 6e4 ? JJ(`${cJ}JustNow`) : JJ(cJ, {
-         time: (0, HJ.fb)((0, RJ.l)(ZJ, cJ), eJ, sJ)
+       return aX - fX < 6e4 ? XX(`${CX}JustNow`) : XX(CX, {
+         time: (0, JX.qb)((0, PX.p)(RX, CX), fX, aX)
```

#### 7. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L60-L62)

```diff
-     var zJ = cJ(2046),
-       QJ = cJ(1803),
-       VJ = cJ(1317);
+     var VX = CX(2113),
+       MX = CX(1860),
+       UX = CX(1373);
```

#### 8. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L72)

```diff
-         children: (0, VJ.jsx)(zJ.b, {
+         children: (0, UX.jsx)(VX.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L89-L90) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L89-L90)

```diff
-       } = (0, RJ.y)(), [FJ, iJ] = (0, eJ.useState)(!1), [hJ, SJ] = (0, eJ.useState)(""), tJ = FJ || null !== WJ && ZJ.indexOf(WJ) >= cJ, pJ = (tJ || ZJ.length <= cJ) && null !== sJ && ZJ.length > sJ, qJ = hJ.trim().toLowerCase();
-       let jJ = tJ ? ZJ : ZJ.slice(0, cJ);
+       } = (0, PX.E)(), [LX, cX] = (0, fX.useState)(!1), [dX, hX] = (0, fX.useState)(""), NX = LX || null !== AX && RX.indexOf(AX) >= CX, bX = (NX || RX.length <= CX) && null !== aX && RX.length > aX, QX = dX.trim().toLowerCase();
+       let TX = NX ? RX : RX.slice(0, CX);
```

#### 10. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L92)

```diff
-         children: [pJ && (0, VJ.jsx)(QJ.d, {
+         children: [bX && (0, UX.jsx)(MX.c, {
```

#### 11. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L106)

```diff
-               children: [nJ, " ", (0, VJ.jsx)(CJ.e, {
+               children: [nX, " ", (0, UX.jsx)(GX.c, {
```

#### 12. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L154)

```diff
-         children: (0, VJ.jsx)(QJ.d, {
+         children: (0, UX.jsx)(MX.c, {
```

#### 13. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L189)

```diff
-       } = (0, RJ.y)(), [qJ, jJ] = (0, eJ.useState)(null), {
+       } = (0, PX.E)(), [QX, TX] = (0, fX.useState)(null), {
```

#### 14. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L191)

```diff
-       } = hJ, zJ = `player:${WJ}`, QJ = (0, wJ.i)(PJ, null !== HJ.gamemodes), kJ = hJ.statusOf(zJ), dJ = hJ.isPending(zJ), uJ = iJ(), OJ = Date.now(), KJ = JJ => {
+       } = dX, VX = `player:${AX}`, MX = (0, jX.j)(oX, null !== JX.gamemodes), xX = dX.statusOf(VX), yX = dX.isPending(VX), vX = cX(), KX = Date.now(), qX = XX => {
```

#### 15. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L193)

```diff
-         return null !== (ZJ = null === (cJ = (JJ => HJ.roles.find((ZJ => ZJ.role === JJ)))(JJ)) || void 0 === cJ ? void 0 : cJ.label) && void 0 !== ZJ ? ZJ : JJ
+         return null !== (RX = null === (CX = (XX => JX.roles.find((RX => RX.role === XX)))(XX)) || void 0 === CX ? void 0 : CX.label) && void 0 !== RX ? RX : XX
```

#### 16. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L197)

```diff
-       }, NJ = "here" === PJ.section || "away" === PJ.section ? PJ.player : null, yJ = null !== (ZJ = uJ.get("role")) && void 0 !== ZJ ? ZJ : null === NJ || void 0 === NJ ? void 0 : NJ.role, DJ = "here" === PJ.section ? PJ.player.id : null, {
+       }, YX = "here" === oX.section || "away" === oX.section ? oX.player : null, DX = null !== (RX = vX.get("role")) && void 0 !== RX ? RX : null === YX || void 0 === YX ? void 0 : YX.role, IX = "here" === oX.section ? oX.player.id : null, {
```

#### 17. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L201` → after: `L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L201) · [Before (L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L201)

```diff
-         playerSocialPreview: (0, bJ.j)(WJ, null),
+         playerSocialPreview: (0, WX.e)(AX, null),
```

#### 18. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L203)

```diff
-       } : (0, AJ.d)(DJ, WJ), mJ = function() {
+       } : (0, zX.f)(IX, AX), sX = function() {
```

#### 19. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L218)

```diff
-         XJ = `${gJ("lobbyManage:roleConfirm",{playerName:WJ,role:KJ(qJ.role)})} ${null!==(UJ=lJ(qJ.role))&&void 0!==UJ?UJ:""}`
+         gX = `${eX("lobbyManage:roleConfirm",{playerName:AX,role:qX(QX.role)})} ${null!==(EX=lX(QX.role))&&void 0!==EX?EX:""}`
```

#### 20. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L233)

```diff
-         children: (0, VJ.jsxs)(LJ.d, {
+         children: (0, UX.jsxs)(SX.g, {
```

#### 21. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L237)

```diff
-           opensProfileCard: !FJ && (0, AJ.h)(!0, WJ, SJ),
+           opensProfileCard: !LX && (0, zX.g)(!0, AX, hX),
```

#### 22. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L241)

```diff
-             children: ["ban" === qJ.kind && (0, VJ.jsxs)(IJ.Q, {
+             children: ["ban" === QX.kind && (0, UX.jsxs)(uX.I, {
```

#### 23. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L253)

```diff
-               children: [(0, VJ.jsx)(CJ.e, {
+               children: [(0, UX.jsx)(GX.c, {
```

#### 24. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L259)

```diff
-             }), "role" === qJ.kind && (0, VJ.jsx)(IJ.e, {
+             }), "role" === QX.kind && (0, UX.jsx)(uX.d, {
```

#### 25. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L271)

```diff
-             }), (0, VJ.jsx)(IJ.i, {
+             }), (0, UX.jsx)(uX.h, {
```

#### 26. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L282)

```diff
-                 options: (null !== (cJ = HJ.gamemodes) && void 0 !== cJ ? cJ : []).map((JJ => ({
+                 options: (null !== (CX = JX.gamemodes) && void 0 !== CX ? CX : []).map((XX => ({
```

#### 27. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L286)

```diff
-                 value: null !== (nJ = uJ.get("gamemode")) && void 0 !== nJ ? nJ : NJ.gamemode,
+                 value: null !== (nX = vX.get("gamemode")) && void 0 !== nX ? nX : YX.gamemode,
```

#### 28. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L324)

```diff
-               children: [QJ.kick && (0, VJ.jsxs)(IJ.i, {
+               children: [MX.kick && (0, UX.jsxs)(uX.h, {
```

#### 29. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L326)

```diff
-                 ariaLabel: `${gJ("lobbyManageEntry:kick")} ${WJ}`,
+                 ariaLabel: `${eX("lobbyManageEntry:kick")} ${AX}`,
```

#### 30. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L338)

```diff
-                 children: [(0, VJ.jsx)(CJ.e, {
+                 children: [(0, UX.jsx)(GX.c, {
```

#### 31. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L344)

```diff
-               }), QJ.ban && (0, VJ.jsxs)(IJ.S, {
+               }), MX.ban && (0, UX.jsxs)(uX.K, {
```

#### 32. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L346)

```diff
-                 ariaLabel: `${gJ("lobbyManageEntry:ban")} ${WJ}`,
+                 ariaLabel: `${eX("lobbyManageEntry:ban")} ${AX}`,
```

#### 33. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L354)

```diff
-                 children: [(0, VJ.jsx)(CJ.e, {
+                 children: [(0, UX.jsx)(GX.c, {
```

#### 34. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L360)

```diff
-               }), QJ.unban && (0, VJ.jsxs)(IJ.i, {
+               }), MX.unban && (0, UX.jsxs)(uX.h, {
```

#### 35. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L362)

```diff
-                 ariaLabel: `${gJ("lobbyManageEntry:unban")} ${WJ}`,
+                 ariaLabel: `${eX("lobbyManageEntry:unban")} ${AX}`,
```

#### 36. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L373)

```diff
-                 children: [(0, VJ.jsx)(CJ.e, {
+                 children: [(0, UX.jsx)(GX.c, {
```

#### 37. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L395)

```diff
-       } = (0, RJ.y)(), iJ = (0, jJ.g)("players"), hJ = (0, jJ.g)("hiddenPlayerNames"), SJ = (0, eJ.useRef)(null), {
+       } = (0, PX.E)(), cX = (0, TX.h)("players"), dX = (0, TX.h)("hiddenPlayerNames"), hX = (0, fX.useRef)(null), {
```

#### 38. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L397)

```diff
-       } = WJ, pJ = null === iJ.localId ? null : null !== (ZJ = null === (cJ = iJ.byId[iJ.localId]) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : null, [qJ] = (0, eJ.useState)((() => (0, wJ.v)(tJ, pJ))), LJ = (0, wJ.p)(qJ, tJ, pJ), [AJ, bJ] = (0, eJ.useState)(!1), E … [truncated]
+       } = AX, bX = null === cX.localId ? null : null !== (RX = null === (CX = cX.byId[cX.localId]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : null, [QX] = (0, fX.useState)((() => (0, jX.s)(NX, bX))), SX = (0, jX.p)(QX, NX, bX), [zX, WX] = (0, fX.useState)(!1), Z … [truncated]
```

#### 39. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L401)

```diff
-         const cJ = null === (JJ = SJ.current) || void 0 === JJ ? void 0 : JJ.querySelector(`[data-lobby-manage-row="${CSS.escape(PJ.name)}"]`);
+         const CX = null === (XX = hX.current) || void 0 === XX ? void 0 : XX.querySelector(`[data-lobby-manage-row="${CSS.escape(oX.name)}"]`);
```

#### 40. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L410)

```diff
-         place: (0, wJ.b)(tJ, ZJ),
+         place: (0, jX.c)(NX, RX),
```

#### 41. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L427)

```diff
-             }), EJ >= wJ.r && !AJ && (0, VJ.jsxs)(IJ.S, {
+             }), ZX >= jX.q && !zX && (0, UX.jsxs)(uX.K, {
```

#### 42. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L434)

```diff
-               children: [(0, VJ.jsx)(CJ.e, {
+               children: [(0, UX.jsx)(GX.c, {
```

#### 43. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L438)

```diff
-           }), AJ && EJ >= wJ.r && (0, VJ.jsxs)("div", {
+           }), zX && ZX >= jX.q && (0, UX.jsxs)("div", {
```

#### 44. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L447)

```diff
-               children: [(0, VJ.jsx)(IJ.Q, {
+               children: [(0, UX.jsx)(uX.I, {
```

#### 45. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L458)

```diff
-               }), (0, VJ.jsx)(IJ.i, {
+               }), (0, UX.jsx)(uX.h, {
```

#### 46. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L490)

```diff
-             reveal: null !== (sJ = null === PJ || void 0 === PJ ? void 0 : PJ.name) && void 0 !== sJ ? sJ : null,
+             reveal: null !== (aX = null === oX || void 0 === oX ? void 0 : oX.name) && void 0 !== aX ? aX : null,
```

#### 47. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L505)

```diff
-             reveal: null !== (nJ = null === PJ || void 0 === PJ ? void 0 : PJ.name) && void 0 !== nJ ? nJ : null,
+             reveal: null !== (nX = null === oX || void 0 === oX ? void 0 : oX.name) && void 0 !== nX ? nX : null,
```

#### 48. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L511-L519` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L511-L519) · [Before (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L511-L519)

```diff
-     var KJ = cJ(5438),
-       lJ = cJ(1757),
-       NJ = cJ(38252),
-       yJ = cJ(38263),
-       DJ = cJ(38261),
-       BJ = cJ(38257),
-       rJ = cJ(38283),
-       mJ = cJ(38275),
-       fJ = cJ(38281);
+     var qX = CX(5316),
+       lX = CX(1812),
+       YX = CX(38213),
+       DX = CX(38232),
+       IX = CX(38224),
+       wX = CX(38215),
+       HX = CX(38258),
+       sX = CX(38247),
+       OX = CX(38250);
```

#### 49. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L534-L535` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L534-L535) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L534-L535)

```diff
-         xI: xJ,
-         qE: FJ,
+         fW: iX,
+         dJ: LX,
```

#### 50. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L541` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L541) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L541)

```diff
-       } = (0, RJ.y)(), CJ = (0, lJ.l)(), tJ = (0, jJ.g)("players"), pJ = null === tJ.localId ? null : null !== (ZJ = null === (cJ = tJ.byId[tJ.localId]) || void 0 === cJ ? void 0 : cJ.name) && void 0 !== ZJ ? ZJ : null, qJ = (0, eJ.useMemo)((() => (0, BJ.i)(CJ.friends, nJ, sJ.her … [truncated]
+       } = (0, PX.E)(), GX = (0, lX.k)(), NX = (0, TX.h)("players"), bX = null === NX.localId ? null : null !== (RX = null === (CX = NX.byId[NX.localId]) || void 0 === CX ? void 0 : CX.name) && void 0 !== RX ? RX : null, QX = (0, fX.useMemo)((() => (0, wX.h)(GX.friends, nX, aX.her … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L565)

```diff
-         excluded: [...null === pJ ? [] : [pJ], ...[...sJ.here, ...sJ.away].flatMap((JJ => "none" === JJ.role || (0, BJ.l)(WJ, JJ.name) ? [] : [JJ.name]))]
+         excluded: [...null === bX ? [] : [bX], ...[...aX.here, ...aX.away].flatMap((XX => "none" === XX.role || (0, wX.i)(AX, XX.name) ? [] : [XX.name]))]
```

#### 52. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L585)

```diff
-           CJ = null !== (cJ = null === iJ || void 0 === iJ ? void 0 : iJ(JJ)) && void 0 !== cJ ? cJ : null;
+           GX = null !== (CX = null === cX || void 0 === cX ? void 0 : cX(XX)) && void 0 !== CX ? CX : null;
```

#### 53. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L590-L591` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L590-L591) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L590-L591)

```diff
-         let gJ = null !== (eJ = null === WJ || void 0 === WJ ? void 0 : WJ.friend) && void 0 !== eJ ? eJ : (0, bJ.j)(JJ, null);
-         return !WJ && null !== FJ && void 0 !== FJ && FJ.id && (gJ = (0, AJ.d)(FJ.id, FJ.name).playerSocialPreview), (0, VJ.jsx)(mJ.c, {
+         let eX = null !== (fX = null === AX || void 0 === AX ? void 0 : AX.friend) && void 0 !== fX ? fX : (0, WX.e)(XX, null);
+         return !AX && null !== LX && void 0 !== LX && LX.id && (eX = (0, zX.f)(LX.id, LX.name).playerSocialPreview), (0, UX.jsx)(sX.d, {
```

#### 54. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L597)

```diff
-           rh: {
+           Id: {
```

#### 55. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L610` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L610) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L610)

```diff
-         }), (0, VJ.jsx)(fJ.b, {
+         }), (0, UX.jsx)(OX.c, {
```

#### 56. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L648)

```diff
-       } = (0, RJ.y)(), nJ = (JJ, cJ) => ((0, sJ.reportAnalyticsClick)({
+       } = (0, PX.E)(), nX = (XX, CX) => ((0, aX.reportAnalyticsClick)({
```

#### 57. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L655-L656)

```diff
-       }, `listing:${JJ}`)), WJ = JJ => {
-         const cJ = ZJ.statusOf(`listing:${JJ}`);
+       }, `listing:${XX}`)), AX = XX => {
+         const CX = RX.statusOf(`listing:${XX}`);
```

#### 58. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L757)

```diff
-       } = (0, jJ.g)("connectedGame");
+       } = (0, TX.h)("connectedGame");
```

#### 59. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L761)

```diff
-         worldCode: null !== eJ && void 0 !== eJ ? eJ : cJ
+         worldCode: null !== fX && void 0 !== fX ? fX : CX
```

#### 60. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L764)

```diff
-         lobbyName: null !== cJ && void 0 !== cJ ? cJ : ""
+         lobbyName: null !== CX && void 0 !== CX ? CX : ""
```

#### 61. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L781)

```diff
-       } = (0, RJ.y)(), {
+       } = (0, PX.E)(), {
```

#### 62. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L787)

```diff
-       } = (0, NJ.j)(nJ), CJ = (0, lJ.l)(), {
+       } = (0, YX.h)(nX), GX = (0, lX.k)(), {
```

#### 63. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L791)

```diff
-       const jJ = ZZ(null !== (ZJ = pJ.whitelist) && void 0 !== ZJ ? ZJ : []),
+       const TX = RR(null !== (RX = bX.whitelist) && void 0 !== RX ? RX : []),
```

#### 64. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L816) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L816)

```diff
-         const ZJ = "whitelist" === JJ ? (0, BJ.h)((0, BJ.i)(CJ.friends, nJ, pJ.here.map((JJ => JJ.name))), (0, rJ.b)(nJ), xJ.whitelist) : [],
+         const RX = "whitelist" === XX ? (0, wX.e)((0, wX.h)(GX.friends, nX, bX.here.map((XX => XX.name))), (0, HX.c)(nX), iX.whitelist) : [],
```

#### 65. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L824)

```diff
-           for (const ZJ of (0, BJ.m)(JJ, KJ.B))
+           for (const RX of (0, wX.k)(XX, qX.z))
```

#### 66. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L827)

```diff
-               }, (JJ => (0, BJ.s)(JJ, ZJ, !0)))) return !1;
+               }, (XX => (0, wX.r)(XX, RX, !0)))) return !1;
```

#### 67. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L833-L834` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L833-L834) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L833-L834)

```diff
-         const ZJ = null !== (JJ = pJ.whitelist) && void 0 !== JJ ? JJ : [];
-         return [...ZJ.filter((JJ => (0, BJ.l)(xJ.whitelist, JJ))), ...xJ.whitelist.filter((JJ => !(0, BJ.l)(ZJ, JJ)))]
+         const RX = null !== (XX = bX.whitelist) && void 0 !== XX ? XX : [];
+         return [...RX.filter((XX => (0, wX.i)(iX.whitelist, XX))), ...iX.whitelist.filter((XX => !(0, wX.i)(RX, XX)))]
```

#### 68. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L844-L845` → after: `L844-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L844-L845) · [Before (L844-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L844-L845)

```diff
-             children: (0, VJ.jsx)(tJ.d, {})
-           }), null === xJ && !FJ && (0, VJ.jsx)(IJ.i, {
+             children: (0, UX.jsx)(NX.c, {})
+           }), null === iX && !LX && (0, UX.jsx)(uX.h, {
```

#### 69. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L859) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L859)

```diff
-           }), null !== xJ && "private" !== xJ.visibility && (0, VJ.jsx)(DJ.b, {
+           }), null !== iX && "private" !== iX.visibility && (0, UX.jsx)(IX.c, {
```

#### 70. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L867-L868` → after: `L867-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L867-L868) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L867-L868)

```diff
-           isListed: JJ => (0, BJ.l)(xJ.whitelist, JJ),
-           xI: (JJ, ZJ) => {
+           isListed: XX => (0, wX.i)(iX.whitelist, XX),
+           fW: (XX, RX) => {
```

#### 71. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L871)

```diff
-               value: "rh"
+               value: "Id"
```

#### 72. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L878-L879` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L878-L879) · [Before (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L878-L879)

```diff
-             }, (cJ => (0, BJ.s)(cJ, [JJ], ZJ))).then((ZJ => {
-               AJ(`whitelist:${JJ.toLowerCase()}`, ZJ)
+             }, (CX => (0, wX.r)(CX, [XX], RX))).then((RX => {
+               zX(`whitelist:${XX.toLowerCase()}`, RX)
```

#### 73. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L882` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L882) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L882)

```diff
-           qE: async JJ => {
+           dJ: async XX => {
```

#### 74. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L889` → after: `L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L889) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L889)

```diff
-             }, (ZJ => (0, BJ.s)(ZJ, [JJ], !0)));
+             }, (RX => (0, wX.r)(RX, [XX], !0)));
```

#### 75. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L896` → after: `L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L896) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L896)

```diff
-             } : (0, BJ.l)(ZJ.notFound, JJ) ? {
+             } : (0, wX.i)(RX.notFound, XX) ? {
```

#### 76. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L905` → after: `L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L905) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L905)

```diff
-           statusOf: JJ => cJ.statusOf(`whitelist:${JJ.toLowerCase()}`)
+           statusOf: XX => CX.statusOf(`whitelist:${XX.toLowerCase()}`)
```

#### 77. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L921` → after: `L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L921) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L921)

```diff
-       } = (0, RJ.y)(), {
+       } = (0, PX.E)(), {
```

#### 78. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L923)

```diff
-       } = cJ, PJ = iJ(), xJ = null !== (ZJ = WJ.whitelist) && void 0 !== ZJ ? ZJ : [];
+       } = CX, oX = cX(), iX = null !== (RX = AX.whitelist) && void 0 !== RX ? RX : [];
```

#### 79. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L932` → after: `L932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L932) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L932)

```diff
-             children: nJ(`worldSocial:${WJ.visibility}`)
+             children: nX(`worldSocial:${AX.visibility}`)
```

#### 80. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L940)

```diff
-             return null !== (ZJ = PJ.get(JJ.toLowerCase())) && void 0 !== ZJ ? ZJ : (0, BJ.l)(xJ, JJ)
+             return null !== (RX = oX.get(XX.toLowerCase())) && void 0 !== RX ? RX : (0, wX.i)(iX, XX)
```

#### 81. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L942)

```diff
-           xI: (JJ, ZJ) => {
+           fW: (XX, RX) => {
```

#### 82. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L945` → after: `L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L945) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L945)

```diff
-               value: "rh"
+               value: "Id"
```

#### 83. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L956` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L956) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L956)

```diff
-             }, `whitelist:${eJ}`))
+             }, `whitelist:${fX}`))
```

#### 84. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L958)

```diff
-           qE: async JJ => {
+           dJ: async XX => {
```

#### 85. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L971` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L971) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L971)

```diff
-               error: (0, VJ.jsx)(zJ.b, {
+               error: (0, UX.jsx)(VX.e, {
```

#### 86. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L976` → after: `L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L976) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L976)

```diff
-           statusOf: JJ => cJ.statusOf(`whitelist:${JJ.toLowerCase()}`)
+           statusOf: XX => CX.statusOf(`whitelist:${XX.toLowerCase()}`)
```

#### 87. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L983-L984` → after: `L983-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L983-L984) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L983-L984)

```diff
-     var sZ = cJ(6009),
-       nZ = cJ(1440);
+     var aR = CX(5869),
+       nR = CX(1517);
```

#### 88. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L994` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L994) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L994)

```diff
-         cV: PJ,
+         XV: oX,
```

#### 89. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L999` → after: `L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L999) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L999)

```diff
-       } = (0, RJ.y)(), iJ = JJ => PJ(cJ, JJ), hJ = (JJ, ZJ) => {
+       } = (0, PX.E)(), cX = XX => oX(CX, XX), dX = (XX, RX) => {
```

#### 90. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1001` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1001) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1001)

```diff
-       }, SJ = aJ(FJ, cJ.label, WJ), CJ = cJ.info ? aJ(FJ, cJ.info, WJ) : void 0, tJ = cJ.placeholder ? aJ(FJ, cJ.placeholder, WJ) : void 0, gJ = (null !== (ZJ = cJ.options) && void 0 !== ZJ ? ZJ : []).map((JJ => ({
+       }, hX = pX(LX, CX.label, AX), GX = CX.info ? pX(LX, CX.info, AX) : void 0, NX = CX.placeholder ? pX(LX, CX.placeholder, AX) : void 0, eX = (null !== (RX = CX.options) && void 0 !== RX ? RX : []).map((XX => ({
```

#### 91. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1021` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1021) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1021)

```diff
-         children: [(0, VJ.jsx)(sZ.b, {
+         children: [(0, UX.jsx)(aR.e, {
```

#### 92. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1029` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1029) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1029)

```diff
-         children: [(0, VJ.jsx)(sZ.c, {
+         children: [(0, UX.jsx)(aR.i, {
```

#### 93. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1059)

```diff
-             return iJ("number" === cJ.kind && "" !== ZJ && Number.isFinite(eJ) ? eJ : ZJ)
+             return cX("number" === CX.kind && "" !== RX && Number.isFinite(fX) ? fX : RX)
```

#### 94. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1067` → after: `L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1067) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1067)

```diff
-               label: null !== tJ && void 0 !== tJ ? tJ : SJ
+               label: null !== NX && void 0 !== NX ? NX : hX
```

#### 95. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1074` → after: `L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1074) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1074)

```diff
-           }), gJ.length > 0 && gJ.length <= 3 && gJ.map((JJ => (0, VJ.jsx)(IJ.i, {
+           }), eX.length > 0 && eX.length <= 3 && eX.map((XX => (0, UX.jsx)(uX.h, {
```

#### 96. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1081` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1081) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1081)

```diff
-           }, JJ.value))), 0 === gJ.length && (0, VJ.jsx)(IJ.i, {
+           }, XX.value))), 0 === eX.length && (0, UX.jsx)(uX.h, {
```

#### 97. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1087` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1087) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1087)

```diff
-             children: null !== tJ && void 0 !== tJ ? tJ : SJ
+             children: null !== NX && void 0 !== NX ? NX : hX
```

#### 98. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1090` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1090) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1090)

```diff
-           names: Array.isArray(eJ) ? eJ : [],
+           names: Array.isArray(fX) ? fX : [],
```

#### 99. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1105)

```diff
-       } = (0, RJ.y)(), WJ = (0, eJ.useRef)(null), [PJ, xJ] = (0, eJ.useState)(""), FJ = () => {
+       } = (0, PX.E)(), AX = (0, fX.useRef)(null), [oX, iX] = (0, fX.useState)(""), LX = () => {
```

#### 100. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1116` → after: `L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1116) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1116)

```diff
-           }), (0, VJ.jsx)(IJ.i, {
+           }), (0, UX.jsx)(uX.h, {
```

#### 101. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1125` → after: `L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1125) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1125)

```diff
-             children: (0, VJ.jsx)(CJ.e, {
+             children: (0, UX.jsx)(GX.c, {
```

#### 102. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1131` → after: `L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1131) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1131)

```diff
-           children: [(0, VJ.jsx)(QJ.d, {
+           children: [(0, UX.jsx)(MX.c, {
```

#### 103. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1140) · [Before (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1140)

```diff
-           }), (0, VJ.jsx)(IJ.i, {
+           }), (0, UX.jsx)(uX.h, {
```

#### 104. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1200` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1200) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1200)

```diff
-       } = (0, RJ.y)(), WJ = (0, jJ.g)("hiddenPlayerNames"), {
+       } = (0, PX.E)(), AX = (0, TX.h)("hiddenPlayerNames"), {
```

#### 105. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1216` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1216) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1216)

```diff
-         }, `rule:${JJ.key}`);
+         }, `rule:${XX.key}`);
```

#### 106. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1231` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1231) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1231)

```diff
-         }, `rule:${JJ.key}`, void 0 === eJ ? nJ("lobbyManage:setJustNow") : void 0)
+         }, `rule:${XX.key}`, void 0 === fX ? nX("lobbyManage:setJustNow") : void 0)
```

#### 107. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1233` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1233) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1233)

```diff
-         const cJ = `rule:${JJ.key}`;
+         const CX = `rule:${XX.key}`;
```

#### 108. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1240)

```diff
-           cV: qJ,
+           XV: QX,
```

#### 109. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1306` → after: `L1306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1306) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1306)

```diff
-             children: (0, VJ.jsx)(tJ.d, {})
+             children: (0, UX.jsx)(NX.c, {})
```

#### 110. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1327` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1327) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1327)

```diff
-       } = (0, RJ.y)(), eJ = RZ[ZJ];
+       } = (0, PX.E)(), fX = PR[RX];
```

#### 111. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1329` → after: `L1329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1329) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1329)

```diff
-         children: [(0, VJ.jsx)(CJ.e, {
+         children: [(0, UX.jsx)(GX.c, {
```

#### 112. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1342` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1342) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1342)

```diff
-       } = (0, RJ.y)(), {
+       } = (0, PX.E)(), {
```

#### 113. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1345` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1345) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1345)

```diff
-       } = JJ, xJ = (0, eJ.useRef)(null), FJ = (0, eJ.useRef)(null), iJ = (0, eJ.useRef)(null), hJ = (0, eJ.useRef)(new Map), [CJ, tJ] = (0, eJ.useState)(null), jJ = (0, eJ.useRef)(CJ), IJ = (0, eJ.useRef)(0), [wJ, LJ] = (0, eJ.useState)(nJ[0]), AJ = null !== CJ && void 0 !== CJ ? … [truncated]
+       } = XX, iX = (0, fX.useRef)(null), LX = (0, fX.useRef)(null), cX = (0, fX.useRef)(null), dX = (0, fX.useRef)(new Map), [GX, NX] = (0, fX.useState)(null), TX = (0, fX.useRef)(GX), uX = (0, fX.useRef)(0), [jX, SX] = (0, fX.useState)(nX[0]), zX = null !== GX && void 0 !== GX ? … [truncated]
```

#### 114. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1353` → after: `L1353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1353) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1353)

```diff
-           return (0, qJ.f)().then((() => {
+           return (0, QX.d)().then((() => {
```

#### 115. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1359` → after: `L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1359) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1359)

```diff
-       }(1, aJ.length), zJ = aJ.slice(0, vJ), QJ = new Set(zJ), GJ = vJ < aJ.length, kJ = GJ ? zJ.filter((JJ => "rules" === JJ)).length * CZ : 1 / 0, dJ = (0, eJ.useRef)(JJ.focusRequest);
+       }(1, pX.length), VX = pX.slice(0, BX), MX = new Set(VX), FX = BX < pX.length, xX = FX ? VX.filter((XX => "rules" === XX)).length * GR : 1 / 0, yX = (0, fX.useRef)(XX.focusRequest);
```

#### 116. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1366` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1366) · [Before (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1366)

```diff
-           xJ.current.style.scrollPaddingTop = `${null!==(JJ=null===(ZJ=iJ.current)||void 0===ZJ?void 0:ZJ.offsetHeight)&&void 0!==JJ?JJ:0}px`
+           iX.current.style.scrollPaddingTop = `${null!==(XX=null===(RX=cX.current)||void 0===RX?void 0:RX.offsetHeight)&&void 0!==XX?XX:0}px`
```

#### 117. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1374` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1374) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1374)

```diff
-             nJ = null === sJ ? null : cJ.querySelector(`[data-lobby-manage-row="${CSS.escape(sJ.name)}"]`);
+             nX = null === aX ? null : CX.querySelector(`[data-lobby-manage-row="${CSS.escape(aX.name)}"]`);
```

#### 118. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1390` → after: `L1390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1390) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1390)

```diff
-             eJ = cJ.getBoundingClientRect().top + (null !== (JJ = null === (ZJ = iJ.current) || void 0 === ZJ ? void 0 : ZJ.offsetHeight) && void 0 !== JJ ? JJ : 0),
+             fX = CX.getBoundingClientRect().top + (null !== (XX = null === (RX = cX.current) || void 0 === RX ? void 0 : RX.offsetHeight) && void 0 !== XX ? XX : 0),
```

#### 119. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1393` → after: `L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1393) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1393)

```diff
-               return (null !== (ZJ = null === (cJ = hJ.current.get(JJ)) || void 0 === cJ ? void 0 : cJ.getBoundingClientRect().top) && void 0 !== ZJ ? ZJ : 1 / 0) - eJ
+               return (null !== (RX = null === (CX = dX.current.get(XX)) || void 0 === CX ? void 0 : CX.getBoundingClientRect().top) && void 0 !== RX ? RX : 1 / 0) - fX
```

#### 120. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1396` → after: `L1396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1396) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1396)

```diff
-           LJ(nJ[(0, PJ.i)(sJ, WJ)])
+           SX(nX[(0, oX.h)(aX, AX)])
```

#### 121. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1486) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1486)

```diff
-                 ruleRowsShown: "rules" === ZJ ? kJ : 1 / 0
+                 ruleRowsShown: "rules" === RX ? xX : 1 / 0
```

#### 122. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1506` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1506) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1506)

```diff
-           const JJ = (0, xJ.h)("lobbyManage"),
+           const XX = (0, iX.k)("lobbyManage"),
```

#### 123. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1508` → after: `L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1508) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1508)

```diff
-             [sJ] = (0, eJ.useState)((() => new FJ.e(cJ)));
+             [aX] = (0, fX.useState)((() => new LX.d(CX)));
```

#### 124. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1521` → after: `L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1521) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1521)

```diff
-               const nJ = sJ.send(JJ, ZJ, null !== eJ && void 0 !== eJ ? eJ : null);
+               const nX = aX.send(XX, RX, null !== fX && void 0 !== fX ? fX : null);
```

#### 125. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1531-L1532` → after: `L1531-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1531-L1532) · [Before (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1531-L1532)

```diff
-         iJ = (0, PJ.l)((0, nJ.c)()),
-         hJ = (0, WJ.l)(),
+         cX = (0, oX.j)((0, nX.d)()),
+         dX = (0, AX.o)(),
```

#### 126. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1541` → after: `L1541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1541) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1541)

```diff
-         null !== hJ && (RJ((JJ => (null === JJ || void 0 === JJ ? void 0 : JJ.seq) === hJ.seq ? JJ : qZ(hJ))), void 0 !== hJ.focusName && "players" === hJ.page ? tJ({
+         null !== dX && (PX((XX => (null === XX || void 0 === XX ? void 0 : XX.seq) === dX.seq ? XX : QR(dX))), void 0 !== dX.focusName && "players" === dX.page ? NX({
```

#### 127. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1544` → after: `L1544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1544) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1544)

```diff
-         }) : (0, WJ.i)(hJ.seq))
+         }) : (0, AX.k)(dX.seq))
```

#### 128. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1548` → after: `L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1548) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1548)

```diff
-           pages: (0, PJ.g)(cJ.state, iJ),
+           pages: (0, oX.d)(CX.state, cX),
```

#### 129. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1552` → after: `L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1552) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1552)

```diff
-           onFocused: WJ.i,
+           onFocused: AX.k,
```

#### 130. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1558` → after: `L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1558) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1558)

```diff
-   38141: (JJ, ZJ, cJ) => {
+   38091: (XX, RX, CX) => {
```

#### 131. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1560-L1561` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1560-L1561) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1560-L1561)

```diff
-       e: () => iJ,
-       f: () => xJ
+       d: () => cX,
+       g: () => iX
```

#### 132. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1563-L1565` → after: `L1563-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1563-L1565) · [Before (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1563-L1565)

```diff
-     var eJ = cJ(1572),
-       sJ = cJ(2113),
-       nJ = cJ(2085);
+     var fX = CX(1619),
+       aX = CX(2165),
+       nX = CX(2140);
```

#### 133. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1578` → after: `L1578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1578) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1578)

```diff
-           xJ = sJ.b.subscribe("lobbyManage", (JJ => {
+           iX = aX.d.subscribe("lobbyManage", (XX => {
```

#### 134. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1581` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1581) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1581)

```diff
-               return null !== (cJ = null === JJ || void 0 === JJ ? void 0 : JJ.results.find((JJ => JJ.requestId === ZJ))) && void 0 !== cJ ? cJ : null
+               return null !== (CX = null === XX || void 0 === XX ? void 0 : XX.results.find((XX => XX.requestId === RX))) && void 0 !== CX ? CX : null
```

#### 135. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1604` → after: `L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1604) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1604)

```diff
-         return this.statuses.delete(ZJ), this.pending.set(ZJ, (null !== (eJ = this.pending.get(ZJ)) && void 0 !== eJ ? eJ : 0) + 1), this.sendAction(JJ).then((JJ => {
+         return this.statuses.delete(RX), this.pending.set(RX, (null !== (fX = this.pending.get(RX)) && void 0 !== fX ? fX : 0) + 1), this.sendAction(XX).then((XX => {
```

#### 136. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1606` → after: `L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1606) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1606)

```diff
-           const sJ = null !== JJ && void 0 !== JJ ? JJ : {
+           const aX = null !== XX && void 0 !== XX ? XX : {
```

#### 137. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1611` → after: `L1611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1611) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1611)

```diff
-             nJ = (null !== (eJ = this.pending.get(ZJ)) && void 0 !== eJ ? eJ : 1) - 1;
+             nX = (null !== (fX = this.pending.get(RX)) && void 0 !== fX ? fX : 1) - 1;
```

#### 138. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1634` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1634) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1634)

```diff
-           JJ = Math.min(null !== (ZJ = JJ) && void 0 !== ZJ ? ZJ : 1 / 0, cJ.until)
+           XX = Math.min(null !== (RX = XX) && void 0 !== RX ? RX : 1 / 0, CX.until)
```

#### 139. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1650` → after: `L1650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1650) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1650)

```diff
-   38147: (JJ, ZJ, cJ) => {
+   38099: (XX, RX, CX) => {
```

#### 140. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1652-L1655` → after: `L1652-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1652-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1652-L1655) · [Before (L1652-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1652-L1655)

```diff
-       b: () => PJ,
-       f: () => hJ,
-       i: () => iJ,
-       l: () => FJ,
+       c: () => oX,
+       g: () => dX,
+       j: () => cX,
+       n: () => LX,
```

#### 141. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1657-L1658` → after: `L1657-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1657-L1658) · [Before (L1657-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1657-L1658)

```diff
-       r: () => eJ,
-       v: () => nJ
+       q: () => fX,
+       s: () => nX
```

#### 142. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1724` → after: `L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1724) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1724)

```diff
-       return ZJ.some((ZJ => ZJ !== JJ.role)) ? ZJ : []
+       return RX.some((RX => RX !== XX.role)) ? RX : []
```

#### 143. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1750` → after: `L1750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1750) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1750)

```diff
-   38281: (JJ, ZJ, cJ) => {
+   38250: (XX, RX, CX) => {
```

#### 144. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1752` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1752) · [Before (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1752)

```diff
-       b: () => hJ
+       c: () => dX
```

#### 145. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1754-L1755` → after: `L1754-L1755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1754-L1755) · [Before (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1754-L1755)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(1116),
+     var fX = CX(58),
+       aX = CX(1189),
```

#### 146. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1757-L1761` → after: `L1757-L1761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1757-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1757-L1761) · [Before (L1757-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1757-L1761)

```diff
-       WJ = cJ(1803),
-       PJ = cJ(1536),
-       xJ = cJ(1400),
-       FJ = cJ(1409),
-       iJ = cJ(1317);
+       AX = CX(1860),
+       oX = CX(1590),
+       iX = CX(1479),
+       LX = CX(1482),
+       cX = CX(1373);
```

#### 147. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1795-L1796` → after: `L1795-L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1795-L1796) · [Before (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1795-L1796)

```diff
-           className: nJ()("AddFriendBodyOverlay", `AddFriendBodyOverlay${tJ}`),
-           children: ["Loading" === tJ && (0, iJ.jsx)(xJ.d, {}), "Success" === tJ && (0, iJ.jsx)(FJ.e, {
+           className: nX()("AddFriendBodyOverlay", `AddFriendBodyOverlay${NX}`),
+           children: ["Loading" === NX && (0, cX.jsx)(iX.c, {}), "Success" === NX && (0, cX.jsx)(LX.c, {
```

#### 148. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1801` → after: `L1801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1801) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1801)

```diff
-           children: [(0, iJ.jsx)(WJ.d, {
+           children: [(0, cX.jsx)(AX.c, {
```

#### 149. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1812` → after: `L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1812) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1812)

```diff
-           }), (0, iJ.jsxs)(PJ.e, {
+           }), (0, cX.jsxs)(oX.d, {
```

#### 150. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1816` → after: `L1816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1816) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1816)

```diff
-             children: [(0, iJ.jsx)(FJ.e, {
+             children: [(0, cX.jsx)(LX.c, {
```

#### 151. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1824` → after: `L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1824) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1824)

```diff
-   38263: (JJ, ZJ, cJ) => {
+   38232: (XX, RX, CX) => {
```

#### 152. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1828-L1829` → after: `L1828-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1828-L1829) · [Before (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1828-L1829)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(1116),
+     var fX = CX(58),
+       aX = CX(1189),
```

#### 153. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1831-L1833` → after: `L1831-L1833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1831-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1831-L1833) · [Before (L1831-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1831-L1833)

```diff
-       WJ = cJ(1201),
-       PJ = cJ(1409),
-       xJ = cJ(1317);
+       AX = CX(1275),
+       oX = CX(1482),
+       iX = CX(1373);
```

#### 154. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1849` → after: `L1849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1849) · [Before (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1849)

```diff
-       } = (0, WJ.y)(), hJ = (0, eJ.useRef)([]);
+       } = (0, AX.E)(), dX = (0, fX.useRef)([]);
```

#### 155. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1878` → after: `L1878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1878) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1878)

```diff
-               children: (0, xJ.jsx)(PJ.e, {
+               children: (0, iX.jsx)(oX.c, {
```

#### 156. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1885` → after: `L1885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1885) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1885)

```diff
-                 children: sJ(`worldSocial:${JJ}`)
+                 children: aX(`worldSocial:${XX}`)
```

#### 157. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1888` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1888) · [Before (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1888)

```diff
-                 children: sJ(`worldSocial:${JJ}Description`)
+                 children: aX(`worldSocial:${XX}Description`)
```

#### 158. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1896` → after: `L1896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1896) · [Before (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1896)

```diff
-   38275: (JJ, ZJ, cJ) => {
+   38247: (XX, RX, CX) => {
```

#### 159. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1898` → after: `L1898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1898) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1898)

```diff
-       c: () => PJ
+       d: () => oX
```

#### 160. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1900-L1903` → after: `L1900-L1903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1900-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1900-L1903) · [Before (L1900-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1900-L1903)

```diff
-     var eJ = cJ(1201),
-       sJ = cJ(3824),
-       nJ = cJ(5128),
-       WJ = cJ(1317);
+     var fX = CX(1275),
+       aX = CX(3747),
+       nX = CX(5026),
+       AX = CX(1373);
```

#### 161. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1907` → after: `L1907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1907) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1907)

```diff
-         rh: ZJ,
+         Id: RX,
```

#### 162. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1913` → after: `L1913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1913) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1913)

```diff
-       } = (0, eJ.y)();
+       } = (0, fX.E)();
```

#### 163. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1919` → after: `L1919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1919) · [Before (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1919)

```diff
-         children: (0, WJ.jsx)(sJ.d, {
+         children: (0, AX.jsx)(aX.g, {
```

#### 164. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1929` → after: `L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1929) · [Before (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1929)

```diff
-               children: (0, WJ.jsx)(nJ.b, {
+               children: (0, AX.jsx)(nX.c, {
```

#### 165. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1945` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1945) · [Before (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1945)

```diff
-   38261: (JJ, ZJ, cJ) => {
+   38224: (XX, RX, CX) => {
```

#### 166. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1947` → after: `L1947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1947) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1947)

```diff
-       b: () => CJ
+       c: () => GX
```

#### 167. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1949-L1959` → after: `L1949-L1959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1949-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1949-L1959) · [Before (L1949-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1949-L1959)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(1201),
-       nJ = cJ(2013),
-       WJ = cJ(80),
-       PJ = cJ(16),
-       xJ = cJ(1572),
-       FJ = cJ(3849),
-       iJ = cJ(35365),
-       hJ = cJ(1536),
-       SJ = cJ(1409),
-       RJ = cJ(1317);
+     var fX = CX(58),
+       aX = CX(1275),
+       nX = CX(2070),
+       AX = CX(104),
+       oX = CX(23),
+       iX = CX(1619),
+       LX = CX(3764),
+       cX = CX(35380),
+       dX = CX(1590),
+       hX = CX(1482),
+       PX = CX(1373);
```

#### 168. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1968` → after: `L1968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1968) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1968)

```diff
-       } = (0, sJ.y)(), {
+       } = (0, aX.E)(), {
```

#### 169. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1970` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1970) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1970)

```diff
-       } = (0, PJ.n)(["isTouchScreen"]), gJ = WJ.featureFlags.canUseInviteLinks, pJ = (0, iJ.k)(gJ && null === cJ), [qJ, jJ] = (0, FJ.j)(), IJ = (0, eJ.useRef)(null);
+       } = (0, oX.n)(["isTouchScreen"]), eX = AX.featureFlags.canUseInviteLinks, bX = (0, cX.m)(eX && null === CX), [QX, TX] = (0, LX.g)(), uX = (0, fX.useRef)(null);
```

#### 170. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1973` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1973) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1973)

```diff
-         children: [(0, RJ.jsx)(SJ.e, {
+         children: [(0, PX.jsx)(hX.c, {
```

#### 171. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1979-L1980` → after: `L1979-L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1979-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1979-L1980) · [Before (L1979-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1979-L1980)

```diff
-       const wJ = gJ ? pJ : ZJ,
-         LJ = tJ && gJ && (0, FJ.e)();
+       const jX = eX ? bX : RX,
+         SX = NX && eX && (0, LX.b)();
```

#### 172. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1990` → after: `L1990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1990) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1990)

```diff
-           value: null !== wJ && void 0 !== wJ ? wJ : "",
+           value: null !== jX && void 0 !== jX ? jX : "",
```

#### 173. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1995` → after: `L1995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1995) · [Before (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1995)

```diff
-         }), (0, RJ.jsxs)(hJ.e, {
+         }), (0, PX.jsxs)(dX.d, {
```

#### 174. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L1999` → after: `L1999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L1999) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L1999)

```diff
-             null !== wJ && (0, FJ.i)(wJ, {
+             null !== jX && (0, LX.d)(jX, {
```

#### 175. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2004` → after: `L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2004) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2004)

```diff
-                     value: "copied" !== JJ || gJ ? JJ : "code"
+                     value: "copied" !== XX || eX ? XX : "code"
```

#### 176. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2008` → after: `L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2008) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2008)

```diff
-                   null === (ZJ = IJ.current) || void 0 === ZJ || ZJ.focus(), nJ.e.showMessage({
+                   null === (RX = uX.current) || void 0 === RX || RX.focus(), nX.j.showMessage({
```

#### 177. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2015` → after: `L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2015) · [Before (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2015)

```diff
-           children: [(0, RJ.jsx)(SJ.e, {
+           children: [(0, PX.jsx)(hX.c, {
```

#### 178. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2022` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2022) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2022)

```diff
-   38268: (JJ, ZJ, cJ) => {
+   38239: (XX, RX, CX) => {
```

#### 179. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2025-L2026` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2026) · [Before (L2025-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2025-L2026)

```diff
-       h: () => SJ,
-       j: () => hJ
+       e: () => dX
```

#### 180. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2028-L2035` → after: `L2028-L2035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2028-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2028-L2035) · [Before (L2028-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2028-L2035)

```diff
-     var eJ = cJ(631),
-       sJ = cJ(1201),
-       nJ = cJ(1757),
-       WJ = cJ(3824),
-       PJ = cJ(3768),
-       xJ = cJ(1536),
-       FJ = cJ(38275),
-       iJ = cJ(1317);
+     var fX = CX(663),
+       aX = CX(1275),
+       nX = CX(1812),
+       AX = CX(3747),
+       oX = CX(3702),
+       iX = CX(1590),
+       LX = CX(38247),
+       cX = CX(1373);
```

#### 181. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2043-L2044` → after: `L2043-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2043-L2044) · [Before (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2043-L2044)

```diff
-         cosmetics: null !== ZJ && void 0 !== ZJ ? ZJ : {},
-         nameColour: null !== (cJ = null === ZJ || void 0 === ZJ ? void 0 : ZJ.nameColour) && void 0 !== cJ ? cJ : eJ.d,
+         cosmetics: null !== RX && void 0 !== RX ? RX : {},
+         nameColour: null !== (CX = null === RX || void 0 === RX ? void 0 : RX.nameColour) && void 0 !== CX ? CX : fX.b,
```

#### 182. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2057` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2057) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2057)

```diff
-         rh: hJ,
+         Id: dX,
```

#### 183. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2064` → after: `L2064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2064) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2064)

```diff
-       } = (0, sJ.y)();
+       } = (0, aX.E)();
```

#### 184. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2067` → after: `L2067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2067) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2067)

```diff
-         children: [null !== eJ && void 0 !== eJ ? eJ : (0, iJ.jsx)(PJ.d, {
+         children: [null !== fX && void 0 !== fX ? fX : (0, cX.jsx)(oX.d, {
```

#### 185. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2086` → after: `L2086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2086) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2086)

```diff
-       return hJ ? (0, iJ.jsx)(FJ.c, {
+       return dX ? (0, cX.jsx)(LX.d, {
```

#### 186. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2088` → after: `L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2088) · [Before (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2088)

```diff
-         rh: hJ,
+         Id: dX,
```

#### 187. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2090` → after: `L2090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2090) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2090)

```diff
-       }) : (0, iJ.jsx)(WJ.d, {
+       }) : (0, cX.jsx)(AX.g, {
```

#### 188. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2100` → after: `L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2100) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2100)

```diff
-         rh: cJ,
+         Id: CX,
```

#### 189. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2108` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2108) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2108)

```diff
-       } = (0, sJ.y)(), hJ = "online" === ZJ.place ? xJ.e : xJ.i;
+       } = (0, aX.E)(), dX = "online" === RX.place ? iX.d : iX.h;
```

#### 190. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2114` → after: `L2114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2114) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2114)

```diff
-         rh: cJ,
+         Id: CX,
```

#### 191. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2120` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2120) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2120)

```diff
-           ariaLabel: `${FJ("worldSocial:invite")} ${ZJ.friend.name}`,
+           ariaLabel: `${LX("worldSocial:invite")} ${RX.friend.name}`,
```

#### 192. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2126` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2126) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2126)

```diff
-   38252: (JJ, ZJ, cJ) => {
+   38213: (XX, RX, CX) => {
```

#### 193. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2128-L2130` → after: `L2128-L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2128-L2130) · [Before (L2128-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2128-L2130)

```diff
-       c: () => xJ,
-       g: () => WJ,
-       j: () => FJ
+       d: () => iX,
+       f: () => AX,
+       h: () => LX
```

#### 194. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2132-L2134` → after: `L2132-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2132-L2134) · [Before (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2132-L2134)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(5399),
-       nJ = cJ(2013);
+     var fX = CX(58),
+       aX = CX(5280),
+       nX = CX(2070);
```

#### 195. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2140` → after: `L2140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2140) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2140)

```diff
-         response: sJ.c.getSocialSettings(JJ)
+         response: aX.d.getSocialSettings(XX)
```

#### 196. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2155` → after: `L2155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2155) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2155)

```diff
-         const cJ = null !== (ZJ = PJ.get(JJ)) && void 0 !== ZJ ? ZJ : null;
+         const CX = null !== (RX = oX.get(XX)) && void 0 !== RX ? RX : null;
```

#### 197. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2165` → after: `L2165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2165) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2165)

```diff
-             eJ = await (null !== ZJ && void 0 !== ZJ ? ZJ : sJ.c.getSocialSettings(JJ));
+             fX = await (null !== RX && void 0 !== RX ? RX : aX.d.getSocialSettings(XX));
```

#### 198. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2194` → after: `L2194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2194) · [Before (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2194)

```diff
-           const xJ = await sJ.c.setSocialSettings(JJ, ZJ);
+           const iX = await aX.d.setSocialSettings(XX, RX);
```

#### 199. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2199` → after: `L2199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2199) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2199)

```diff
-           else if ("error" in xJ) nJ.e.showMessage({
+           else if ("error" in iX) nX.j.showMessage({
```

#### 200. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2203` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2203) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2203)

```diff
-             for (const JJ of xJ.notFound) nJ.e.showMessage({
+             for (const XX of iX.notFound) nX.j.showMessage({
```

#### 201. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2216` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2216) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2216)

```diff
-   38283: (JJ, ZJ, cJ) => {
+   38258: (XX, RX, CX) => {
```

#### 202. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2218-L2219` → after: `L2218-L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2218-L2219) · [Before (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2218-L2219)

```diff
-       b: () => WJ,
-       e: () => nJ
+       c: () => AX,
+       d: () => nX
```

#### 203. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2221` → after: `L2221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2221) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2221)

```diff
-     var eJ = cJ(150);
+     var fX = CX(177);
```

#### 204. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2226` → after: `L2226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2226) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2226)

```diff
-       const eJ = null !== (cJ = sJ.get(JJ)) && void 0 !== cJ ? cJ : new Map;
+       const fX = null !== (CX = aX.get(XX)) && void 0 !== CX ? CX : new Map;
```

#### 205. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2238` → after: `L2238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2238) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2238)

```diff
-   38257: (JJ, ZJ, cJ) => {
+   38215: (XX, RX, CX) => {
```

#### 206. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2305-L2308` → after: `L2306-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2306-L2308) · [Before (L2305-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2305-L2308)

```diff
-       l: () => eJ,
-       m: () => FJ,
-       o: () => WJ,
-       s: () => xJ
+       k: () => LX,
+       n: () => AX,
+       r: () => iX
```

#### 207. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2311` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2311) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2311)

```diff
-   38500: (JJ, ZJ, cJ) => {
+   38477: (XX, RX, CX) => {
```

#### 208. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2313` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2313) · [Before (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2313)

```diff
-       c: () => nJ
+       d: () => nX
```

#### 209. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2315-L2316` → after: `L2315-L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2315-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2315-L2316) · [Before (L2315-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2315-L2316)

```diff
-     var eJ = cJ(45),
-       sJ = cJ(3482);
+     var fX = CX(58),
+       aX = CX(3460);
```

#### 210. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2319` → after: `L2319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2319) · [Before (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2319)

```diff
-       const JJ = (0, sJ.h)("lobbyLeaderboardInfo");
+       const XX = (0, aX.k)("lobbyLeaderboardInfo");
```

#### 211. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L2330` → after: `L2330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R2330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/254.js#L2330) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/254.js#L2330)

```diff
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${sJ.join(", ")}`), eJ
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aX.join(", ")}`), fX
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (75ii39.2d2d305d → rsoc6a.fa9d956b)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (89 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   41375: (JJ, ZJ, cJ) => {
+   41400: (XX, RX, CX) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L6-L7)

```diff
-       e: () => eJ,
-       h: () => sJ
+       c: () => fX,
+       f: () => aX
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L12` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L12) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L12)

```diff
-   40690: (JJ, ZJ, cJ) => {
+   40719: (XX, RX, CX) => {
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L17)

```diff
-       c: () => eJ
+       b: () => fX
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L20)

```diff
-   38285: (JJ, ZJ, cJ) => {
+   38262: (XX, RX, CX) => {
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L22-L23` → after: `L22-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L22-L23) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L22-L23)

```diff
-       d: () => sJ,
-       g: () => eJ
+       c: () => aX,
+       e: () => fX
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L33)

```diff
-   38290: (JJ, ZJ, cJ) => {
+   38264: (XX, RX, CX) => {
```

#### 8. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L35-L36` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L35-L36) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L35-L36)

```diff
-       d: () => nJ,
-       h: () => sJ
+       e: () => nX,
+       f: () => aX
```

#### 9. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L48)

```diff
-   42585: (JJ, ZJ, cJ) => {
+   42581: (XX, RX, CX) => {
```

#### 10. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L51-L53)

```diff
-       e: () => jJ,
-       f: () => qJ,
-       i: () => gJ
+       h: () => TX,
+       k: () => QX,
+       l: () => eX
```

#### 11. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L55-L57` → after: `L55-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L55-L57) · [Before (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L55-L57)

```diff
-     var eJ = cJ(18),
-       sJ = cJ(42593),
-       nJ = cJ(42576),
+     var fX = CX(27),
+       aX = CX(42590),
+       nX = CX(42566),
```

#### 12. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L59-L61` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L59-L61) · [Before (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L59-L61)

```diff
-       PJ = cJ(42579),
-       xJ = cJ(42598),
-       FJ = cJ(42617);
+       oX = CX(42575),
+       iX = CX(42601),
+       LX = CX(42611);
```

#### 13. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L65)

```diff
-       const eJ = (0, nJ.f)();
+       const fX = (0, nX.h)();
```

#### 14. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L70)

```diff
-       return `${JJ[0]},${JJ[1]},${JJ[2]}`
+       return `${XX[0]},${XX[1]},${XX[2]}`
```

#### 15. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L90` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L90) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L90)

```diff
-           Cx: null !== ZJ && void 0 !== ZJ ? ZJ : [0, 0, 0, 0],
+           Ni: null !== RX && void 0 !== RX ? RX : [0, 0, 0, 0],
```

#### 16. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L109` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L109) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L109)

```diff
-           return sJ ? sJ.lastOpened < (null !== (ZJ = null === cJ || void 0 === cJ ? void 0 : cJ.passkeyLastUpdated) && void 0 !== ZJ ? ZJ : 0) ? (SJ.delete(eJ), null) : [...sJ.Cx] : null
+           return aX ? aX.lastOpened < (null !== (RX = null === CX || void 0 === CX ? void 0 : CX.passkeyLastUpdated) && void 0 !== RX ? RX : 0) ? (hX.delete(fX), null) : [...aX.Ni] : null
```

#### 17. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L117-L121` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L117-L121) · [Before (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L117-L121)

```diff
-     }(0, FJ.l)(WJ.e, (JJ => {
-       const ZJ = (0, xJ.g)(WJ.e, JJ);
-       if (!(0, xJ.c)(ZJ) || ZJ.Jn) return;
-       if (CJ++, !ZJ.rs || null === ZJ.Ts) return void(RJ = null);
-       const cJ = hJ(ZJ.Ts);
+     }(0, LX.n)(AX.e, (XX => {
+       const RX = (0, iX.f)(AX.e, XX);
+       if (!(0, iX.b)(RX) || RX.Ia) return;
+       if (GX++, !RX.Ka || null === RX.Ya) return void(PX = null);
+       const CX = dX(RX.Ya);
```

#### 18. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L124-L126` → after: `L124-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L124-L126) · [Before (L124-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L124-L126)

```diff
-         type: ZJ.Us
-       }, null !== ZJ.os && SJ.set(cJ, {
-         Cx: [...ZJ.os],
+         type: RX.la
+       }, null !== RX.Da && hX.set(CX, {
+         Ni: [...RX.Da],
```

#### 19. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L129)

```diff
-     })), (0, FJ.f)((() => {
+     })), (0, LX.h)((() => {
```

#### 20. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L131-L132` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L131-L132) · [Before (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L131-L132)

```diff
-     })), (0, FJ.j)((() => {
-       null !== RJ && (RJ = null, CJ++, eJ.j.ph("chestToggleFromServer", !1, !0))
+     })), (0, LX.l)((() => {
+       null !== PX && (PX = null, GX++, fX.j.ed("chestToggleFromServer", !1, !0))
```

#### 21. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L136)

```diff
-           watch: JJ => (0, eJ.k)("EditBoard", (ZJ => {
+           watch: XX => (0, fX.m)("EditBoard", (RX => {
```

#### 22. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L141)

```diff
-             const eJ = (0, nJ.f)(),
+             const fX = (0, nX.h)(),
```

#### 23. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L147)

```diff
-           watch: JJ => (0, eJ.k)("OpenIronChest", (ZJ => {
+           watch: XX => (0, fX.m)("OpenIronChest", (RX => {
```

#### 24. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L166)

```diff
-             wx: sJ,
+             ui: aX,
```

#### 25. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L169-L173` → after: `L169-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L169-L173) · [Before (L169-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L169-L173)

```diff
-           null === (ZJ = (0, nJ.f)()) || void 0 === ZJ || ZJ.send(PJ.b.UpdateBoard, (0, PJ.S)({
-             jx: cJ,
-             Ix: eJ,
-             wx: sJ,
-             Lx: WJ
+           null === (RX = (0, nX.h)()) || void 0 === RX || RX.send(oX.e.UpdateBoard, (0, oX.W)({
+             Qi: CX,
+             Ti: fX,
+             ui: aX,
+             ji: AX
```

#### 26. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L183-L186` → after: `L183-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L183-L186) · [Before (L183-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L183-L186)

```diff
-           null === (ZJ = (0, nJ.f)()) || void 0 === ZJ || ZJ.send(PJ.b.UpdateBook, (0, PJ.U)({
-             di: cJ,
-             Mi: eJ,
-             Yi: sJ
+           null === (RX = (0, nX.h)()) || void 0 === RX || RX.send(oX.e.UpdateBook, (0, oX._)({
+             xc: CX,
+             yc: fX,
+             kc: aX
```

#### 27. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L191)

```diff
-           null === (ZJ = (0, nJ.f)()) || void 0 === ZJ || ZJ.send(PJ.b.UpdateNameTag, JJ)
+           null === (RX = (0, nX.h)()) || void 0 === RX || RX.send(oX.e.UpdateNameTag, XX)
```

#### 28. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L199-L202` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L199-L202) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L199-L202)

```diff
-             sJ = (0, nJ.f)();
-           eJ && sJ && sJ.send(PJ.b.SetCustomLobbyBlock, (0, PJ.J)({
-             IP: eJ.blockIdOf(cJ),
-             jP: ZJ
+             aX = (0, nX.h)();
+           fX && aX && aX.send(oX.e.SetCustomLobbyBlock, (0, oX.I)({
+             eo: fX.blockIdOf(CX),
+             Go: RX
```

#### 29. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L207)

```diff
-   42629: (JJ, ZJ, cJ) => {
+   42630: (XX, RX, CX) => {
```

#### 30. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L210-L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L211) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L210-L211)

```diff
-       h: () => WJ,
-       i: () => PJ
+       h: () => oX
```

#### 31. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L213-L215` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L213-L215) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L213-L215)

```diff
-     var eJ = cJ(42561),
-       sJ = cJ(5671),
-       nJ = cJ(42576);
+     var fX = CX(42555),
+       aX = CX(5525),
+       nX = CX(42566);
```

#### 32. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L219-L220` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L219-L220) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L219-L220)

```diff
-       const ZJ = null === (JJ = (0, nJ.f)()) || void 0 === JJ ? void 0 : JJ.api.localId;
-       return void 0 === ZJ || ZJ === eJ.wd ? null : String(ZJ)
+       const RX = null === (XX = (0, nX.h)()) || void 0 === XX ? void 0 : XX.api.localId;
+       return void 0 === RX || RX === fX._c ? null : String(RX)
```

#### 33. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L224)

```diff
-       const ZJ = (0, nJ.f)();
+       const RX = (0, nX.h)();
```

#### 34. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L227-L228` → after: `L227-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L227-L228) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L227-L228)

```diff
-       const eJ = (0, sJ.u)((() => {
-         const ZJ = (0, nJ.f)();
+       const fX = (0, aX.s)((() => {
+         const RX = (0, nX.h)();
```

#### 35. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L240-L241` → after: `L240-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L240-L241) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L240-L241)

```diff
-           const cJ = (0, nJ.f)();
-           return null === cJ ? ZJ : JJ(cJ)()
+           const CX = (0, nX.h)();
+           return null === CX ? RX : XX(CX)()
```

#### 36. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L254)

```diff
-   42626: (JJ, ZJ, cJ) => {
+   42624: (XX, RX, CX) => {
```

#### 37. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L256` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L256) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L256)

```diff
-       e: () => FJ
+       d: () => LX
```

#### 38. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L258-L260` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L258-L260) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L258-L260)

```diff
-     var eJ = cJ(42576),
-       sJ = cJ(42629),
-       nJ = cJ(42634);
+     var fX = CX(42566),
+       aX = CX(42630),
+       nX = CX(42637);
```

#### 39. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L264` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L264) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L264)

```diff
-       return null !== (JJ = null === (ZJ = (0, eJ.f)()) || void 0 === ZJ ? void 0 : ZJ.itemBridgeSources) && void 0 !== JJ ? JJ : nJ.c
+       return null !== (XX = null === (RX = (0, fX.h)()) || void 0 === RX ? void 0 : RX.itemBridgeSources) && void 0 !== XX ? XX : nX.e
```

#### 40. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L270` → after: `L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L270) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L270)

```diff
-         watch: ZJ => (0, sJ.i)((cJ => {
+         watch: RX => (0, aX.h)((CX => {
```

#### 41. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L279` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L279) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L279)

```diff
-         watch: ZJ => (0, sJ.i)((cJ => cJ.itemBridgeSources.events[JJ].watch(ZJ)))
+         watch: RX => (0, aX.h)((CX => CX.itemBridgeSources.events[XX].watch(RX)))
```

#### 42. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L316` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L316) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L316)

```diff
-   42634: (JJ, ZJ, cJ) => {
+   42637: (XX, RX, CX) => {
```

#### 43. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L318` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L318) · [Before (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L318)

```diff
-       c: () => xJ
+       e: () => iX
```

#### 44. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L320-L321` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L320-L321) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L320-L321)

```diff
-     var eJ = cJ(41375),
-       sJ = cJ(38285);
+     var fX = CX(41400),
+       aX = CX(38262);
```

#### 45. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L398)

```diff
-           replayRecorder: nJ(sJ.d),
+           replayRecorder: nX(aX.c),
```

#### 46. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L478-L479` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L478-L479) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L478-L479)

```diff
-             vP: 0,
-             gh: null,
+             Jo: 0,
+             Nd: null,
```

#### 47. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L540-L541` → after: `L540-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L540-L541) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L540-L541)

```diff
-           worldCodeAiChunk: () => eJ.e,
-           worldCodeAiGameState: () => eJ.h
+           worldCodeAiChunk: () => fX.c,
+           worldCodeAiGameState: () => fX.f
```

#### 48. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L562` → after: `L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L562) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L562)

```diff
-   42569: (JJ, ZJ, cJ) => {
+   42561: (XX, RX, CX) => {
```

#### 49. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L564-L566` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L564-L565) · [Before (L564-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L564-L566)

```diff
-       c: () => EJ,
-       f: () => bJ,
-       h: () => HJ,
+       d: () => ZX,
+       g: () => WX,
```

#### 50. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L568` → after: `L567-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L567-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L567-L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L568)

```diff
-       l: () => wJ
+       l: () => zX,
+       m: () => jX
```

#### 51. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L570-L582` → after: `L570-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L570-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L570-L582) · [Before (L570-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L570-L582)

```diff
-     var eJ = cJ(40875),
-       sJ = cJ(1247),
-       nJ = cJ(2113),
-       WJ = cJ(2129),
-       PJ = cJ(4588),
-       xJ = cJ(38290),
-       FJ = cJ(1385),
-       iJ = cJ(42576),
-       hJ = cJ(5695),
-       SJ = cJ(3445),
-       RJ = cJ(42579),
-       CJ = cJ(42585),
-       tJ = cJ(42626);
+     var fX = CX(40894),
+       aX = CX(1314),
+       nX = CX(2165),
+       AX = CX(2183),
+       oX = CX(4511),
+       iX = CX(38264),
+       LX = CX(1459),
+       cX = CX(42566),
+       dX = CX(5555),
+       hX = CX(3440),
+       PX = CX(42575),
+       GX = CX(42581),
+       NX = CX(42624);
```

#### 52. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L599-L600` → after: `L599-L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L599-L600) · [Before (L599-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L599-L600)

```diff
-       const ZJ = (0, PJ.d)(JJ);
-       return void 0 !== ZJ && (0, PJ.g)(ZJ) === JJ
+       const RX = (0, oX.e)(XX);
+       return void 0 !== RX && (0, oX.h)(RX) === XX
```

#### 53. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L605` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L605) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L605)

```diff
-       const cJ = null === (ZJ = (0, iJ.f)()) || void 0 === ZJ ? void 0 : ZJ.tables;
+       const CX = null === (RX = (0, cX.h)()) || void 0 === RX ? void 0 : RX.tables;
```

#### 54. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L621` → after: `L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L621) · [Before (L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L621)

```diff
-     const IJ = (0, WJ.g)("DisplayName", "Description");
+     const uX = (0, AX.l)("DisplayName", "Description");
```

#### 55. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L624)

```diff
-       return Boolean(nJ.b.get("useInventory") && nJ.b.get("useFullInventory"))
+       return Boolean(nX.d.get("useInventory") && nX.d.get("useFullInventory"))
```

#### 56. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L629` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L629) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L629)

```diff
-           const JJ = tJ.e.states.inventory;
+           const XX = NX.d.states.inventory;
```

#### 57. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L633)

```diff
-             return null === JJ.chest ? JJ : ((null === (cJ = ZJ) || void 0 === cJ ? void 0 : cJ.from) === JJ && ZJ.chestVersion === (0, CJ.d)() || (ZJ = {
+             return null === XX.chest ? XX : ((null === (CX = RX) || void 0 === CX ? void 0 : CX.from) === XX && RX.chestVersion === (0, GX.d)() || (RX = {
```

#### 58. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L638)

```diff
-                 chest: (0, CJ.i)(JJ.chest)
+                 chest: (0, GX.l)(XX.chest)
```

#### 59. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L649` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L649) · [Before (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L649)

```diff
-         crafting: tJ.e.states.crafting,
+         crafting: NX.d.states.crafting,
```

#### 60. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L653-L654) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L653-L654)

```diff
-             return (null === (JJ = LJ) || void 0 === JJ ? void 0 : JJ.namesVersion) !== (0, PJ.h)() && (LJ = {
-               namesVersion: (0, PJ.h)(),
+             return (null === (XX = SX) || void 0 === XX ? void 0 : XX.namesVersion) !== (0, oX.l)() && (SX = {
+               namesVersion: (0, oX.l)(),
```

#### 61. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L657` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L657) · [Before (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L657)

```diff
-                   const ZJ = (0, PJ.d)(JJ);
+                   const RX = (0, oX.e)(XX);
```

#### 62. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L660` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L660) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L660)

```diff
-                 salvageable: pJ((JJ => !(!qJ(JJ) || null === (0, xJ.d)(JJ)) || void 0))
+                 salvageable: bX((XX => !(!QX(XX) || null === (0, iX.e)(XX)) || void 0))
```

#### 63. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L670-L671` → after: `L670-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L670-L671) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L670-L671)

```diff
-             return (null === (ZJ = JJ) || void 0 === ZJ ? void 0 : ZJ.namesVersion) !== (0, PJ.h)() && (JJ = {
-               namesVersion: (0, PJ.h)(),
+             return (null === (RX = XX) || void 0 === RX ? void 0 : RX.namesVersion) !== (0, oX.l)() && (XX = {
+               namesVersion: (0, oX.l)(),
```

#### 64. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L677` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L677) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L677)

```diff
-             watch: cJ => (0, WJ.r)((eJ => {
+             watch: CX => (0, AX.u)((fX => {
```

#### 65. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L682)

```diff
-         creativeVisibility: (0, WJ.j)((function() {
+         creativeVisibility: (0, AX.n)((function() {
```

#### 66. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L684` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L684) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L684)

```diff
-           for (const sJ of null !== (ZJ = null === (cJ = gJ) || void 0 === cJ ? void 0 : cJ.creativeItemIds()) && void 0 !== ZJ ? ZJ : []) {
+           for (const aX of null !== (RX = null === (CX = eX) || void 0 === CX ? void 0 : CX.creativeItemIds()) && void 0 !== RX ? RX : []) {
```

#### 67. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L686)

```diff
-             const FJ = (0, PJ.g)(sJ);
+             const LX = (0, oX.h)(aX);
```

#### 68. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L688` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L688) · [Before (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L688)

```diff
-             const iJ = null !== (WJ = nJ.b.get((0, eJ.h)(FJ, "showInCreativeInven"))) && void 0 !== WJ ? WJ : null === (xJ = gJ) || void 0 === xJ ? void 0 : xJ.showInCreativeInvenOf(sJ);
+             const cX = null !== (AX = nX.d.get((0, fX.g)(LX, "showInCreativeInven"))) && void 0 !== AX ? AX : null === (iX = eX) || void 0 === iX ? void 0 : iX.showInCreativeInvenOf(aX);
```

#### 69. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L692` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L692) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L692)

```diff
-             publicLobby: (0, sJ.G)((0, FJ.b)().lobbyName),
+             publicLobby: (0, aX.E)((0, LX.b)().lobbyName),
```

#### 70. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L695-L696` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0da536d58427636f03d7669c43d65120694b932f...build/bloxd.io/rsoc6a.fa9d956b#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/rsoc6a.fa9d956b/bundles/bloxd.io/chunks/js/255.js#L695-L696) · [Before (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0da536d58427636f03d7669c43d65120694b932f/bundles/bloxd.io/chunks/js/255.js#L695-L696)

```diff
-         }), ["connectedGameChanged"], (0, WJ.g)("ShowInCreativeInven")),
-         fullInventory: (0, WJ.j)(wJ, [], (0, WJ.i)("useInventory", "useFullInventory"))
+         }), ["connectedGameChanged"], (0, AX.l)("ShowInCreativeInven")),
+         fullInventory: (0, AX.n)(jX, [], (0, AX.m)("useInventory", "useFullInventory"))
```
