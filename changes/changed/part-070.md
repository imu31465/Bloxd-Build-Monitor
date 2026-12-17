# Changed — Bundle Modifications Report (Part 070 / 102)

- **Updated at**: `2026-12-18T01:20 JST`
- **Part**: `70 / 102` (**427** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 069](part-069.md) · [Part 071 →](part-071.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/frameDebug.js` (awn0ps.888c7eee → kq0h7.48001e13 · continued)

- **File**: `bundles/bloxd.io/chunks/js/frameDebug.js` (107 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084)

#### 32. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L343` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L343) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L343)

```diff
-         null !== Kw && (clearTimeout(Kw), Kw = null), 0 !== ow && (Uw(`chat keys ${ow} in ${(0,uw.b)(performance.now()-Lw)} ms from ${(0,uw.b)(Lw)} ms`), ow = 0, pw++)
+         null !== QO && (clearTimeout(QO), QO = null), 0 !== kO && (MO(`chat keys ${kO} in ${(0,HO.d)(performance.now()-aO)} ms from ${(0,HO.d)(aO)} ms`), kO = 0, uO++)
```

#### 33. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L348-L350` → after: `L348-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L348-L350) · [Before (L348-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L348-L350)

```diff
-         Fw = performance.now(), Dw = !1, jw = 0, pw = 0, ww(`chat ${Pw?"already open":"opened"} at ${(0,uw.b)(Fw)} ms`)
-       }(0, Yw.p)((() => {
-         (0, Yw.e)() ? ew(): function() {
+         TO = performance.now(), SO = !1, IO = 0, uO = 0, OO(`chat ${DO?"already open":"opened"} at ${(0,HO.d)(TO)} ms`)
+       }(0, WO.h)((() => {
+         (0, WO.c)() ? gO(): function() {
```

#### 34. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L353` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L353) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L353)

```diff
-           Pw(`chat closed (${Dw?"sent":"not sent"}) at ${(0,uw.b)(ww)} ms: open ${(0,uw.b)(ww-Fw)} ms, ${jw} keys in ${pw} batches`)
+           DO(`chat closed (${SO?"sent":"not sent"}) at ${(0,HO.d)(OO)} ms: open ${(0,HO.d)(OO-TO)} ms, ${IO} keys in ${uO} batches`)
```

#### 35. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L355-L356)

```diff
-       })), (0, Yw.q)((() => {
-         (0, Yw.e)() && (Dw = !0)
+       })), (0, WO.i)((() => {
+         (0, WO.c)() && (SO = !0)
```

#### 36. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L358` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L358) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L358)

```diff
-         (0, Yw.e)() && ww.target instanceof HTMLElement && ww.target.classList.contains(xw) && (jw++, 0 === ow && (Lw = performance.now(), Kw = setTimeout(tw, Sw)), ow++)
+         (0, WO.c)() && OO.target instanceof HTMLElement && OO.target.classList.contains(dO) && (IO++, 0 === kO && (aO = performance.now(), QO = setTimeout(LO, fO)), kO++)
```

#### 37. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L362)

```diff
-       }), (0, Yw.e)() && ew(!0)
+       }), (0, WO.c)() && gO(!0)
```

#### 38. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L364)

```diff
-     var yw = Uw(38221);
+     var cO = MO(38675);
```

#### 39. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L367)

```diff
-       return Pw < 0 || ww < Pw ? ww : ww - Pw
+       return DO < 0 || OO < DO ? OO : OO - DO
```

#### 40. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L389` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L389) · [Before (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L389)

```diff
-         }, this.lastMs = 0, this.hidden = new yw.e, this.hiddenBefore = {
+         }, this.lastMs = 0, this.hidden = new cO.c, this.hiddenBefore = {
```

#### 41. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L414-L417` → after: `L414-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L414-L417) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L414-L417)

```diff
-             const Uw = [`chunks +${Rw(ww.chunksReceived,Pw.chunksReceived)} got`, `+${Rw(ww.chunksCancelled,Pw.chunksCancelled)} cancelled`];
-             ww.chunksStored >= 0 && Uw.push(`${ww.chunksStored} stored`);
-             const Fw = `jobs +${Rw(ww.jobsSent,Pw.jobsSent)} sent, +${Rw(ww.jobsDone,Pw.jobsDone)} done, ${ww.jobsInFlight} in flight`;
-             return `${Uw.join(", ")}; ${Fw}; workers ${ww.workersLive} live, ${ww.workersRetired} retired`
+             const MO = [`chunks +${JO(OO.chunksReceived,DO.chunksReceived)} got`, `+${JO(OO.chunksCancelled,DO.chunksCancelled)} cancelled`];
+             OO.chunksStored >= 0 && MO.push(`${OO.chunksStored} stored`);
+             const TO = `jobs +${JO(OO.jobsSent,DO.jobsSent)} sent, +${JO(OO.jobsDone,DO.jobsDone)} done, ${OO.jobsInFlight} in flight`;
+             return `${MO.join(", ")}; ${TO}; workers ${OO.workersLive} live, ${OO.workersRetired} retired`
```

#### 42. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L426` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L426) · [Before (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L426)

```diff
-         if ((jw > 0 || pw > 0) && (Uw.push((0, yw.f)({
+         if ((IO > 0 || uO > 0) && (MO.push((0, cO.g)({
```

#### 43. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L430)

```diff
-         const ow = `load ${Math.round((ww-this.lastMs)/1e3)}s: ${Uw.join("; ")}`;
+         const kO = `load ${Math.round((OO-this.lastMs)/1e3)}s: ${MO.join("; ")}`;
```

#### 44. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L447)

```diff
-         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${ww} other, longest ${this.longest} in ${(0,uw.b)(this.longestMs)} ms at ${this.longestAhead} ahead`
+         return `${this.count} undrawn: ${this.paced} paced, ${this.skipped} skipped, ${OO} other, longest ${this.longest} in ${(0,HO.d)(this.longestMs)} ms at ${this.longestAhead} ahead`
```

#### 45. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L479-L480` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L479-L480) · [Before (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L479-L480)

```diff
-       const Uw = Lw.b.stack();
-       return [null !== (ww = null === (Pw = (0, pw.f)(Uw)) || void 0 === Pw ? void 0 : Pw.toLowerCase()) && void 0 !== ww ? ww : null, (0, ow.n)(Uw)].filter((ww => null !== ww)).join("+") || "none"
+       const MO = aO.i.stack();
+       return [null !== (OO = null === (DO = (0, uO.i)(MO)) || void 0 === DO ? void 0 : DO.toLowerCase()) && void 0 !== OO ? OO : null, (0, kO.p)(MO)].filter((OO => null !== OO)).join("+") || "none"
```

#### 46. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L488` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L488) · [Before (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L488)

```diff
-               (0, jw.i)("frame", ww)
+               (0, IO.f)("frame", OO)
```

#### 47. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L496` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L496) · [Before (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L496)

```diff
-           })), tw.l.subscribe("gameJoined", (() => {
+           })), LO.k.subscribe("gameJoined", (() => {
```

#### 48. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L498` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L498) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L498)

```diff
-           })), tw.l.subscribe("gamePlayable", (() => {
+           })), LO.k.subscribe("gamePlayable", (() => {
```

#### 49. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L500` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L500) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L500)

```diff
-           })), (0, jw.x)((() => {
+           })), (0, IO.s)((() => {
```

#### 50. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L510` → after: `L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L510) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L510)

```diff
-           this.ahead = ww.headerWord(Fw.J.Pacing) & Fw.hb.AheadMask, this.frame(Pw, Uw, Dw, uw, ww.headerWord(Fw.J.RenderUs) / 1e3, ww.headerWord(Fw.J.TicksRun), jw, ww.headerWord(Fw.J.RenderPending))
+           this.ahead = OO.headerWord(TO.K.Pacing) & TO._.AheadMask, this.frame(DO, MO, SO, HO, OO.headerWord(TO.K.RenderUs) / 1e3, OO.headerWord(TO.K.TicksRun), IO, OO.headerWord(TO.K.RenderPending))
```

#### 51. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L527-L528` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L527-L528) · [Before (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L527-L528)

```diff
-             const Fw = [`long frame ${(0,uw.b)(Uw.intervalMs)} ms ending at ${(0,uw.b)(Uw.endMs)} ms: main ${(0,uw.b)(Uw.mainMs)} (render ${(0,uw.b)(Uw.renderMs)}, ${Uw.ticks} ticks ${(0,uw.b)(Uw.tickMs)}), outside ${(0,uw.b)(Uw.intervalMs-Uw.mainMs)}`, `${Uw.rafs} rafs`];
-             Uw.pendingBefore >= 0 && Fw.push(`pending ${Uw.pendingBefore} -> ${Uw.pendingAfter} (max ${Uw.pendingMax})`), Fw.push(this.longTasks.describe(Uw.endMs - Uw.intervalMs, Uw.endMs)), (0, jw.i)("frame", Fw.join("; "))
+             const TO = [`long frame ${(0,HO.d)(MO.intervalMs)} ms ending at ${(0,HO.d)(MO.endMs)} ms: main ${(0,HO.d)(MO.mainMs)} (render ${(0,HO.d)(MO.renderMs)}, ${MO.ticks} ticks ${(0,HO.d)(MO.tickMs)}), outside ${(0,HO.d)(MO.intervalMs-MO.mainMs)}`, `${MO.rafs} rafs`];
+             MO.pendingBefore >= 0 && TO.push(`pending ${MO.pendingBefore} -> ${MO.pendingAfter} (max ${MO.pendingMax})`), TO.push(this.longTasks.describe(MO.endMs - MO.intervalMs, MO.endMs)), (0, IO.f)("frame", TO.join("; "))
```

#### 52. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L538` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L538) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L538)

```diff
-             null !== Pw && (0, jw.i)("frame", Pw)
+             null !== DO && (0, IO.f)("frame", DO)
```

#### 53. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L545)

```diff
-         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, jw.i)("frame", `start: ${ww} client, ${Pw}, dpr ${window.devicePixelRatio}, long tasks ${null!==(Uw=this.longTasks.kind)&& … [truncated]
+         this.restart(), this.startedMs = performance.now(), this.lastFlushMs = this.startedMs, this.loadLine.start(this.startedMs), this.scheduleFlush(), (0, IO.f)("frame", `start: ${OO} client, ${DO}, dpr ${window.devicePixelRatio}, long tasks ${null!==(MO=this.longTasks.kind)&& … [truncated]
```

#### 54. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L559` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L559) · [Before (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L559)

```diff
-         this.flushTimer = setTimeout(this.flush, ww ? Vw : Jw)
+         this.flushTimer = setTimeout(this.flush, OO ? tO : FO)
```

#### 55. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L564)

```diff
-         (0, Dw.e)(Uw) ? (this.lastDrawnStartMs >= 0 && (Lw.pendingAfter = this.lastPending, this.closeInterval(ww - this.lastDrawnStartMs, ww)), this.lastDrawnStartMs = ww, wP(Lw).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this … [truncated]
+         (0, SO.d)(MO) ? (this.lastDrawnStartMs >= 0 && (aO.pendingAfter = this.lastPending, this.closeInterval(OO - this.lastDrawnStartMs, OO)), this.lastDrawnStartMs = OO, nO(aO).pendingBefore = this.lastPending, this.summary.undrawn.drawn()) : this.lastDrawnStartMs >= 0 && this … [truncated]
```

#### 56. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L569` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L569) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L569)

```diff
-         Uw.frames < bw && (Uw.intervals[Uw.frames] = ww), Uw.frames++, Uw.maxMs = Math.max(Uw.maxMs, ww), (0, zw.x)(ww);
+         MO.frames < GO && (MO.intervals[MO.frames] = OO), MO.frames++, MO.maxMs = Math.max(MO.maxMs, OO), (0, YO.v)(OO);
```

#### 57. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L585)

```diff
-         if (0 === Pw.frames) return Pw.undrawn.count > 0 && (0, jw.i)("frame", `${ww}s: no frames drawn, ${Pw.undrawn.describe()}; pending max ${Uw.pendingMax}`), Pw.undrawn.count > 0;
+         if (0 === DO.frames) return DO.undrawn.count > 0 && (0, IO.f)("frame", `${OO}s: no frames drawn, ${DO.undrawn.describe()}; pending max ${MO.pendingMax}`), DO.undrawn.count > 0;
```

#### 58. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L587-L588` → after: `L587-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L587-L588) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L587-L588)

```diff
-           Dw = [`${Pw.frames} frames, median ${(0,uw.b)((0,uw.e)(Fw,.5))} p95 ${(0,uw.b)((0,uw.e)(Fw,.95))} max ${(0,uw.b)(Pw.maxMs)} ms, ${Pw.slow} over 50, ${Pw.shown+Pw.dropped} over ${Iw}`, `${Uw.rafs} rafs, ${Pw.undrawn.describe()}`, `main ${(0,uw.b)(Uw.mainMs)} ms (render $ … [truncated]
-         return Uw.pendingMax >= 0 && Dw.push(`pending max ${Uw.pendingMax}`), this.ahead >= 0 && Dw.push(`${this.ahead} frames ahead`), Dw.push(`outliers ${Pw.shown} logged, ${Pw.dropped} dropped`), this.loafScripts.dropped > 0 && Dw.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
+           SO = [`${DO.frames} frames, median ${(0,HO.d)((0,HO.f)(TO,.5))} p95 ${(0,HO.d)((0,HO.f)(TO,.95))} max ${(0,HO.d)(DO.maxMs)} ms, ${DO.slow} over 50, ${DO.shown+DO.dropped} over ${vO}`, `${MO.rafs} rafs, ${DO.undrawn.describe()}`, `main ${(0,HO.d)(MO.mainMs)} ms (render $ … [truncated]
+         return MO.pendingMax >= 0 && SO.push(`pending max ${MO.pendingMax}`), this.ahead >= 0 && SO.push(`${this.ahead} frames ahead`), SO.push(`outliers ${DO.shown} logged, ${DO.dropped} dropped`), this.loafScripts.dropped > 0 && SO.push(`loaf lines dropped ${this.loafScripts.dr … [truncated]
```

#### 59. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L594)

```diff
-       return uP ??= new DP, (0, zw.J)(Pw.split(",", 1)[0]), mw || (mw = !0, tw.l.subscribe("gameJoined", (() => {
+       return SD ??= new TD, (0, YO.F)(DO.split(",", 1)[0]), eO || (eO = !0, LO.k.subscribe("gameJoined", (() => {
```

#### 60. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L596-L597` → after: `L596-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L596-L597) · [Before (L596-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L596-L597)

```diff
-       })), tw.l.subscribe("gamePlayable", (() => {
-         const ww = (0, dw.d)();
+       })), LO.k.subscribe("gamePlayable", (() => {
+         const OO = (0, sO.f)();
```

#### 61. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L600-L601` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L600-L601) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L600-L601)

```diff
-         }), Hw)) : (0, jw.i)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
-       }))), (0, zw.N)(), Cw(), uP.start(ww, Pw), uP
+         }), AO)) : (0, IO.f)("frame", "icons at playable: no join noted (blockIconTimings.ts loaded after the join)")
+       }))), (0, YO.J)(), rO(), SD.start(OO, DO), SD
```

#### 62. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L604` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L604) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L604)

```diff
-   12195: (ww, Pw, Uw) => {
+   12691: (OO, DO, MO) => {
```

#### 63. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L607-L608` → after: `L607-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L607-L608) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L607-L608)

```diff
-       D: () => nw,
-       H: () => hw,
+       E: () => EO,
+       F: () => yO,
```

#### 64. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L610-L612` → after: `L610-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L610-L613) · [Before (L610-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L610-L612)

```diff
-       N: () => Qw,
-       e: () => Zw,
-       h: () => Ew,
+       b: () => xO,
+       c: () => PO,
+       g: () => CO,
+       k: () => NO,
```

#### 65. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L617-L618` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L617-L618) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L617-L618)

```diff
-       u: () => Sw,
-       x: () => dw
+       v: () => sO,
+       y: () => pO
```

#### 66. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L620-L623` → after: `L620-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L620-L623) · [Before (L620-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L620-L623)

```diff
-     var Fw = Uw(25),
-       Dw = Uw(12199),
-       uw = Uw(12205),
-       jw = Uw(1691);
+     var TO = MO(18),
+       SO = MO(12694),
+       HO = MO(12702),
+       IO = MO(1687);
```

#### 67. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L633)

```diff
-         ww >= pw || (ww++, (0, jw.i)("frame", `${Pw} at ${(0,uw.b)(performance.now())} ms${ww===pw?" (last of these lines)":""}`))
+         OO >= uO || (OO++, (0, IO.f)("frame", `${DO} at ${(0,HO.d)(performance.now())} ms${OO===uO?" (last of these lines)":""}`))
```

#### 68. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L643-L644` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L643-L644) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L643-L644)

```diff
-       Fw.l.subscribe("cameraZoomSet", (Pw => {
-         0 === tw && Pw > 0 ? ww(`zoom left first person (to ${Pw.toFixed(1)})`) : tw > 0 && 0 === Pw && ww("zoom back to first person"), tw = Pw
+       TO.k.subscribe("cameraZoomSet", (DO => {
+         0 === LO && DO > 0 ? OO(`zoom left first person (to ${DO.toFixed(1)})`) : LO > 0 && 0 === DO && OO("zoom back to first person"), LO = DO
```

#### 69. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L653-L654` → after: `L653-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L653-L654) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L653-L654)

```diff
-       for (const [Dw, uw] of Object.entries(Uw)) Fw.l.subscribe(Dw, (() => {
-         Pw(`emote wheel asked for (${uw})`)
+       for (const [SO, HO] of Object.entries(MO)) TO.k.subscribe(SO, (() => {
+         DO(`emote wheel asked for (${HO})`)
```

#### 70. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L659` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L659) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L659)

```diff
-       (0, jw.l)("frame") && (0, jw.i)("frame", `${ww} prewarm ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
+       (0, IO.k)("frame") && (0, IO.f)("frame", `${OO} prewarm ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 71. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L663` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L663) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L663)

```diff
-       (0, jw.l)("frame") && (0, jw.i)("frame", `chat effect prewarm scope ${ww}, worn in the room: [${Pw.join(", ")}], at ${(0,uw.b)(performance.now())} ms`)
+       (0, IO.k)("frame") && (0, IO.f)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${DO.join(", ")}], at ${(0,HO.d)(performance.now())} ms`)
```

#### 72. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L667` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L667) · [Before (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L667)

```diff
-       if ((0, jw.l)("frame")) {
+       if ((0, IO.k)("frame")) {
```

#### 73. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L669` → after: `L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L669) · [Before (L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L669)

```diff
-         (0, jw.i)("frame", `chat effect prewarm drew ${ww} ${Fw} after ${Math.round(Pw)} ms, at ${(0,uw.b)(performance.now())} ms`)
+         (0, IO.f)("frame", `chat effect prewarm drew ${OO} ${TO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 74. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L674` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L674) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L674)

```diff
-       (0, jw.l)("frame") && (0, jw.i)("frame", `emote wheel drawn closed (opacity ${Uw}) ${ww} after ${Math.round(Pw)} ms, at ${(0,uw.b)(performance.now())} ms`)
+       (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel drawn closed (opacity ${MO}) ${OO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 75. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L678` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L678) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L678)

```diff
-       (0, jw.l)("frame") && (0, jw.i)("frame", `join wait prewarm ${ww} ${Pw} after ${Math.round(Uw)} ms, at ${(0,uw.b)(performance.now())} ms`)
+       (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm ${OO} ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 76. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L682` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L682) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L682)

```diff
-       (0, jw.l)("frame") && (0, jw.i)("frame", `join wait prewarm off (${ww}), at ${(0,uw.b)(performance.now())} ms`)
+       (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm off (${OO}), at ${(0,HO.d)(performance.now())} ms`)
```

#### 77. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L686` → after: `L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L686) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L686)

```diff
-       (0, jw.l)("frame") && (0, jw.i)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,uw.b)(performance.now())} ms`)
+       (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,HO.d)(performance.now())} ms`)
```

#### 78. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L732-L735` → after: `L732-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L732-L735) · [Before (L732-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L732-L735)

```diff
-         ow = null !== (ww = Pw.closedMs) && void 0 !== ww ? ww : Dw,
-         Lw = `to ${Math.round(Dw-ow)} ms after its close ${Math.round(ow-Pw.openedMs)} ms in`,
-         Kw = 0 === Fw ? "no drawn frames counted" : `longest frame ${(0,uw.b)(Uw)} ms of ${Fw}`;
-       mw++, (0, jw.i)("frame", `${Pw.text}; ${Kw} ${Lw}${mw===pw?" (last of these lines)":""}`)
+         kO = null !== (OO = DO.closedMs) && void 0 !== OO ? OO : SO,
+         aO = `to ${Math.round(SO-kO)} ms after its close ${Math.round(kO-DO.openedMs)} ms in`,
+         QO = 0 === TO ? "no drawn frames counted" : `longest frame ${(0,HO.d)(MO)} ms of ${TO}`;
+       eO++, (0, IO.f)("frame", `${DO.text}; ${QO} ${aO}${eO===uO?" (last of these lines)":""}`)
```

#### 79. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L740` → after: `L740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L740) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L740)

```diff
-       if (Yw(), !(0, jw.l)("frame") || mw >= pw) return;
+       if (WO(), !(0, IO.k)("frame") || eO >= uO) return;
```

#### 80. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L743-L746` → after: `L743-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L743-L746) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L743-L746)

```diff
-         tw = [`emote wheel opened (${ww}) at ${(0,uw.b)(Fw)} ms`];
-       null === qw ? tw.push("never drawn before", null === ow ? "no render loss" : "a render loss before") : tw.push(`last drawn ${Math.round(Fw-qw.atMs)} ms before (${qw.by})`, qw.slots === Bw(Pw) ? "slots same" : "slots changed", null !== ow && ow >= qw.atMs ? "a render loss si … [truncated]
-         return null === Lw ? "page not hidden since the frame topic started" : null === Kw ? `page hidden ${Math.round(ww-Lw)} ms before, not shown since` : `page last hidden ${Math.round(ww-Lw)} ms before (for ${Math.round(Kw-Lw)} ms)`
-       }(Fw), `backend ${Hw}`), Mw = {
+         LO = [`emote wheel opened (${OO}) at ${(0,HO.d)(TO)} ms`];
+       null === RO ? LO.push("never drawn before", null === kO ? "no render loss" : "a render loss before") : LO.push(`last drawn ${Math.round(TO-RO.atMs)} ms before (${RO.by})`, RO.slots === iO(DO) ? "slots same" : "slots changed", null !== kO && kO >= RO.atMs ? "a render loss si … [truncated]
+         return null === aO ? "page not hidden since the frame topic started" : null === QO ? `page hidden ${Math.round(OO-aO)} ms before, not shown since` : `page last hidden ${Math.round(OO-aO)} ms before (for ${Math.round(QO-aO)} ms)`
+       }(TO), `backend ${AO}`), jO = {
```

#### 81. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L763` → after: `L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L763) · [Before (L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L763)

```diff
-   7642: (ww, Pw, Uw) => {
+   7604: (OO, DO, MO) => {
```

#### 82. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L766-L767` → after: `L766-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L766-L767) · [Before (L766-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L766-L767)

```diff
-       f: () => Lw,
-       i: () => Qw
+       i: () => aO,
+       m: () => zO
```

#### 83. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L769-L770)

```diff
-     var Fw = Uw(2368),
-       Dw = Uw(1409);
+     var TO = MO(2345),
+       SO = MO(1372);
```

#### 84. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L778)

```diff
-       return void 0 === Pw ? null : (0, Dw.l)(Pw)
+       return void 0 === DO ? null : (0, SO.o)(DO)
```

#### 85. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L782` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L782) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L782)

```diff
-       const Pw = (null !== ww && void 0 !== ww ? ww : "").trim().replace(/[\s=,:]+/g, ".").slice(0, ow);
+       const DO = (null !== OO && void 0 !== OO ? OO : "").trim().replace(/[\s=,:]+/g, ".").slice(0, kO);
```

#### 86. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L802` → after: `L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L802) · [Before (L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L802)

```diff
-               if (Uw === uw) return ew = !0, void ww.log(`menu line cap reached: ${uw} lines logged this page load`);
+               if (MO === HO) return gO = !0, void OO.log(`menu line cap reached: ${HO} lines logged this page load`);
```

#### 87. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L805` → after: `L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L805) · [Before (L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L805)

```diff
-           })(`${Fw} ${function(ww,Pw){const Uw=[...ww].filter((ww=>{let[,Uw]=ww;return Pw-Uw<=jw})).sort(((ww,Pw)=>Pw[1]-ww[1])).map((ww=>{let[Uw,Fw]=ww;return`
+           })(`${TO} ${function(OO,DO){const MO=[...OO].filter((OO=>{let[,MO]=OO;return DO-MO<=IO})).sort(((OO,DO)=>DO[1]-OO[1])).map((OO=>{let[MO,TO]=OO;return`
```

#### 88. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L811` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L811) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L811)

```diff
-             `}));return Uw.length>0?`
+             `}));return MO.length>0?`
```

#### 89. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L815)

```diff
-             `:"via=programmatic"}(Pw,ww.now())} ${(()=>{const Pw=ww.page();return`locked=${tw(Pw.locked)} hidden=${tw(Pw.hidden)} focus=${tw(Pw.focused)}`})()}`)
+             `:"via=programmatic"}(DO,OO.now())} ${(()=>{const DO=OO.page();return`locked=${LO(DO.locked)} hidden=${LO(DO.hidden)} focus=${LO(DO.focused)}`})()}`)
```

#### 90. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L824)

```diff
-           Fw = ww, null === Pw && null !== ww ? Qw(`menu open name=${Kw(ww)}`) : null !== Pw && null === ww && Qw(`menu close name=${Kw(Pw)}`)
+           TO = OO, null === DO && null !== OO ? zO(`menu open name=${QO(OO)}`) : null !== DO && null === OO && zO(`menu close name=${QO(DO)}`)
```

#### 91. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L830` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L830) · [Before (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L830)

```diff
-           ow = !1, Fw && Qw(`chest close to=${Kw(Pw)} menu=${Kw(ww.everythingMenu())} alive=${tw(ww.alive())}`)
+           kO = !1, TO && zO(`chest close to=${QO(DO)} menu=${QO(OO.everythingMenu())} alive=${LO(OO.alive())}`)
```

#### 92. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L835` → after: `L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L835) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L835)

```diff
-           Qw(`chest open again=${tw("inventory"===Dw)}`)
+           zO(`chest open again=${LO("inventory"===SO)}`)
```

#### 93. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L841` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L841) · [Before (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L841)

```diff
-       return "Escape" === ww.key ? "escape" : (0, Fw.e)(ww.target) ? null : "Tab" === ww.key ? "tab" : "key"
+       return "Escape" === OO.key ? "escape" : (0, TO.d)(OO.target) ? null : "Tab" === OO.key ? "tab" : "key"
```

#### 94. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L844` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L844) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L844)

```diff
-   38221: (ww, Pw, Uw) => {
+   38675: (OO, DO, MO) => {
```

#### 95. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L846` → after: `L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L846) · [Before (L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L846)

```diff
-       return `hidden ${ww.changes} changes, ${Math.round(ww.hiddenMs)} ms`
+       return `hidden ${OO.changes} changes, ${Math.round(OO.hiddenMs)} ms`
```

#### 96. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L849-L850` → after: `L849-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L849-L850) · [Before (L849-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L849-L850)

```diff
-       e: () => Dw,
-       f: () => Fw
+       c: () => SO,
+       g: () => TO
```

#### 97. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L857` → after: `L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L857) · [Before (L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L857)

```diff
-         this.changes++, document.hidden ? this.hiddenSinceMs = ww : this.hiddenSinceMs >= 0 && (this.hiddenMs += ww - this.hiddenSinceMs, this.hiddenSinceMs = -1)
+         this.changes++, document.hidden ? this.hiddenSinceMs = OO : this.hiddenSinceMs >= 0 && (this.hiddenMs += OO - this.hiddenSinceMs, this.hiddenSinceMs = -1)
```

#### 98. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L867` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L867) · [Before (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L867)

```diff
-   38206: (ww, Pw, Uw) => {
+   38658: (OO, DO, MO) => {
```

#### 99. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L870-L871` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L870) · [Before (L870-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L870-L871)

```diff
-       d: () => Qw,
-       g: () => Kw,
+       f: () => zO,
```

#### 100. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L873` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L872) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L873)

```diff
-       j: () => ow,
+       i: () => LO,
```

#### 101. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L875` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L874-L875) · [Before (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L875)

```diff
-       n: () => pw
+       o: () => aO,
+       p: () => uO
```

#### 102. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L877-L878` → after: `L877-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L877-L878) · [Before (L877-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L877-L878)

```diff
-     var Fw = Uw(1691),
-       Dw = Uw(25);
+     var TO = MO(1687),
+       SO = MO(18);
```

#### 103. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L893` → after: `L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L893) · [Before (L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L893)

```diff
-       return (0, Fw.l)("frame")
+       return (0, TO.k)("frame")
```

#### 104. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L933` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L933) · [Before (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L933)

```diff
-     Dw.l.subscribe("gameJoined", (() => {
+     SO.k.subscribe("gameJoined", (() => {
```

#### 105. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L940` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L940) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L940)

```diff
-   12199: (ww, Pw, Uw) => {
+   12694: (OO, DO, MO) => {
```

#### 106. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L955)

```diff
-   38204: (ww, Pw, Uw) => {
+   38651: (OO, DO, MO) => {
```

#### 107. `bundles/bloxd.io/chunks/js/frameDebug.js` (Changed code · before: `L958` → after: `L958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-6b7e99216f03da41b1104495ec5b1b49e4ddfd1739c5fee99f2a658a46d45084) · [After (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/frameDebug.js#L958) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/frameDebug.js#L958)

```diff
-       e: () => Fw
+       g: () => TO
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/glLookClassic.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/glLookClassic.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6e)

#### 1. `bundles/bloxd.io/chunks/js/glLookClassic.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e8f30977ad92d7e7808040e123749dbf707f3a20b4e9ed683e94f76fd2c3be6e) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/glLookClassic.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/glLookClassic.js#L4-L5)

```diff
-   46377: ww => {
-     ww.exports = "bloxd-gl-look 2 classic 11858 aa738894d8c67f7d5a859a80dd64e8048496296ede523c012bf1fe04ddf2efab\n405 3739 7262\n11858 37 38 39 43 75 81 1 1459 2072 1957 11859 11860 11861 1462 1704 11862 3332 11863 11864 11865 11866 11867 1 91 92 11868 11869 188 189 93 1 11870 19 … [truncated]
+   46393: OO => {
+     OO.exports = "bloxd-gl-look 2 classic 11939 4a83fa03a4754bb5e387496eb6f0ade8d903b06136e526e428ca6728b9ff5a27\n405 3739 7262\n11939 37 38 39 43 75 81 1 1461 2074 1959 11940 11941 11942 1464 1706 11943 3334 11944 11945 11946 11947 11948 1 91 92 11949 11950 188 189 93 1 11951 19 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/glLookLow.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/glLookLow.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21)

#### 1. `bundles/bloxd.io/chunks/js/glLookLow.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-c1b3ae3412e3ed9a444e6143be27da817a2d513aacc3dbf8335333131defea21) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/glLookLow.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/glLookLow.js#L4-L5)

```diff
-   46370: ww => {
-     ww.exports = "bloxd-gl-look 2 low 11858 7844d06b8674407f7a40d21e900243e55919a737549ab18dc523a248416eeb7b\n8735 28015 54474\n11858 11859 11860 11861 11862 11863 11864 9 11865 11866 11867 11868 11869 11870 11871 11872 11873 11874 11875 11876 11877 11878 11879 11880 9 11881 1188 … [truncated]
+   46391: OO => {
+     OO.exports = "bloxd-gl-look 2 low 11939 c082db9dbd05d426a741ce474f9997dc1791f5258ff720041c9e5ca40f1dda48\n8758 28853 57028\n11939 11940 11941 11942 11943 11944 11945 9 11946 11947 11948 11949 11950 11951 11952 11953 11954 11955 11956 11957 11958 11959 11960 11961 9 11962 1196 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/homeDesign.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/homeDesign.js` (313 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc)

#### 1. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2)

```diff
- export const ids = [48, 268, 272];
+ export const ids = [48, 272, 276];
```

#### 2. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L4)

```diff
-   38027: (ww, Pw, Uw) => {
+   38485: (OO, DO, MO) => {
```

#### 3. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L6-L7)

```diff
-       d: () => gw,
-       f: () => Qw
+       c: () => XO,
+       g: () => zO
```

#### 4. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L9-L10)

```diff
-     var Fw = Uw(76),
-       Dw = Uw(1390),
+     var TO = MO(63),
+       SO = MO(1348),
```

#### 5. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L12-L17` → after: `L12-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L12-L17) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L12-L17)

```diff
-       jw = Uw(38034),
-       pw = Uw(4498),
-       ow = Uw(38029),
-       Lw = Uw(1853),
-       Kw = Uw(3264),
-       tw = Uw(1428);
+       IO = MO(38497),
+       uO = MO(4406),
+       kO = MO(38490),
+       aO = MO(1844),
+       QO = MO(3223),
+       LO = MO(1386);
```

#### 6. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L21)

```diff
-       return (0, ow.g)(ww).then((Pw => {
+       return (0, kO.f)(OO).then((DO => {
```

#### 7. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L24)

```diff
-           for (const ww of Object.values(Pw))(0, Kw.j)(ww)
+           for (const OO of Object.values(DO))(0, QO.g)(OO)
```

#### 8. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L38` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L38) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L38)

```diff
-       const pw = `AchievementArtOutline${Dw}${Uw?"Silhouette":""}`;
+       const uO = `AchievementArtOutline${SO}${MO?"Silhouette":""}`;
```

#### 9. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L82)

```diff
-           filter: `url(#${pw})`,
+           filter: `url(#${uO})`,
```

#### 10. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L102` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L102) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L102)

```diff
-             if (null === ww || ew.has(ww) || !(0, ow.c)(ww)) return;
+             if (null === OO || gO.has(OO) || !(0, kO.b)(OO)) return;
```

#### 11. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L104)

```diff
-             return (0, ow.g)(ww).then((Uw => {
+             return (0, kO.f)(OO).then((MO => {
```

#### 12. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L112)

```diff
-           }), [ww]), null === ww ? null : (null === Uw || void 0 === Uw ? void 0 : Uw.scope) === ww ? Uw.art : null !== (Pw = ew.get(ww)) && void 0 !== Pw ? Pw : null
+           }), [OO]), null === OO ? null : (null === MO || void 0 === MO ? void 0 : MO.scope) === OO ? MO.art : null !== (DO = gO.get(OO)) && void 0 !== DO ? DO : null
```

#### 13. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L117` → after: `L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L117) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L117)

```diff
-           return null !== (Uw = null === (Fw = jw.f.getDefinition((0, pw.f)(ww, Pw))) || void 0 === Fw ? void 0 : Fw.category) && void 0 !== Uw ? Uw : null
+           return null !== (MO = null === (TO = IO.d.getDefinition((0, uO.g)(OO, DO))) || void 0 === TO ? void 0 : TO.category) && void 0 !== MO ? MO : null
```

#### 14. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L120)

```diff
-         className: uw()("AchievementIcon", Ww && `AchievementTile-${Ww}`, hw, {
+         className: HO()("AchievementIcon", pO && `AchievementTile-${pO}`, EO, {
```

#### 15. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L142` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L142) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L142)

```diff
-   38029: (ww, Pw, Uw) => {
+   38490: (OO, DO, MO) => {
```

#### 16. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L144-L145` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L144-L145) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L144-L145)

```diff
-       c: () => uw,
-       g: () => jw
+       b: () => HO,
+       f: () => IO
```

#### 17. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L147` → after: `L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L147) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L147)

```diff
-     var Fw = Uw(4506);
+     var TO = MO(4412);
```

#### 18. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L149)

```diff
-       [Fw.cb, () => Uw.e(354).then((() => Uw(44105))).then((ww => ww.default))]
+       [TO.ab, () => MO.e(356).then((() => MO(44318))).then((OO => OO.default))]
```

#### 19. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L157` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L157) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L157)

```diff
-       return Pw ? Pw().catch((Pw => (console.error(`Failed to load achievement art for ${ww}`, Pw), null))) : null
+       return DO ? DO().catch((DO => (console.error(`Failed to load achievement art for ${OO}`, DO), null))) : null
```

#### 20. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L160` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L160) · [Before (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L160)

```diff
-   38059: (ww, Pw, Uw) => {
+   38511: (OO, DO, MO) => {
```

#### 21. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L164-L170` → after: `L164-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L164-L170) · [Before (L164-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L164-L170)

```diff
-     Uw(7089);
-     var Fw = Uw(76),
-       Dw = Uw(1813),
-       uw = Uw(4564),
-       jw = Uw(7095),
-       pw = Uw(6695),
-       ow = Uw(1428);
+     MO(7086);
+     var TO = MO(63),
+       SO = MO(1804),
+       HO = MO(4464),
+       IO = MO(7094),
+       uO = MO(6714),
+       kO = MO(1386);
```

#### 22. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L180)

```diff
-             Pw.saved = !0, (0, pw.q)(Uw), ww()
+             DO.saved = !0, (0, uO.m)(MO), OO()
```

#### 23. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L185` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L185) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L185)

```diff
-         disableExitButton: !0 !== (null === (ww = (0, uw.k)()) || void 0 === ww ? void 0 : ww.pickerCloseButton),
+         disableExitButton: !0 !== (null === (OO = (0, HO.n)()) || void 0 === OO ? void 0 : OO.pickerCloseButton),
```

#### 24. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L188` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L188) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L188)

```diff
-           Pw.saved || (0, pw.t)("popup")
+           DO.saved || (0, uO.q)("popup")
```

#### 25. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L199)

```diff
-         (0, pw.m)()
+         (0, uO.l)()
```

#### 26. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L207` → after: `L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L207) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L207)

```diff
-   38022: (ww, Pw, Uw) => {
+   38480: (OO, DO, MO) => {
```

#### 27. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L209` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L209) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L209)

```diff
-       d: () => Lw
+       b: () => aO
```

#### 28. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L211-L216` → after: `L211-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L211-L216) · [Before (L211-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L211-L216)

```diff
-     var Fw = Uw(1527),
-       Dw = Uw(1853),
-       uw = Uw(5350),
-       jw = Uw(5565),
-       pw = Uw(5480),
-       ow = Uw(1428);
+     var TO = MO(1489),
+       SO = MO(1844),
+       HO = MO(5293),
+       IO = MO(5512),
+       uO = MO(5438),
+       kO = MO(1386);
```

#### 29. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L224-L225` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L224-L225) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L224-L225)

```diff
-       } = (0, Fw.F)();
-       return (0, ow.jsxs)(jw.c, {
+       } = (0, TO.E)();
+       return (0, kO.jsxs)(IO.b, {
```

#### 30. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L227)

```diff
-         children: [(0, ow.jsx)(pw.e, {
+         children: [(0, kO.jsx)(uO.d, {
```

#### 31. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L233)

```diff
-         }), (0, ow.jsx)(uw.e, {}), Pw]
+         }), (0, kO.jsx)(HO.d, {}), DO]
```

#### 32. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L237)

```diff
-   38053: (ww, Pw, Uw) => {
+   13100: (OO, DO, MO) => {
```

#### 33. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L240-L241` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L240) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L240-L241)

```diff
-       f: () => gw,
-       j: () => Zw,
+       h: () => XO,
```

#### 34. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L243-L244` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L242-L244) · [Before (L243-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L243-L244)

```diff
-       o: () => Ww,
-       p: () => sw
+       p: () => wO,
+       t: () => pO,
+       x: () => CO
```

#### 35. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L246-L250` → after: `L246-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L246-L250) · [Before (L246-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L246-L250)

```diff
-     var Fw = Uw(810),
-       Dw = Uw(448),
-       uw = Uw(425),
-       jw = Uw(38056),
-       pw = Uw(472);
+     var TO = MO(685),
+       SO = MO(372),
+       HO = MO(355),
+       IO = MO(13104),
+       uO = MO(390);
```

#### 36. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L252` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L252) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L252)

```diff
-       skyblock: [jw.c]
+       skyblock: [IO.b]
```

#### 37. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L254-L259` → after: `L254-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L254-L259) · [Before (L254-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L254-L259)

```diff
-     var Lw = Uw(797),
-       Kw = Uw(157),
-       tw = Uw(5130),
-       ew = Uw(36),
-       Qw = Uw(2360),
-       hw = Uw(3111);
+     var aO = MO(675),
+       QO = MO(111),
+       LO = MO(5038),
+       gO = MO(27),
+       zO = MO(2341),
+       EO = MO(3073);
```

#### 38. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L280-L281` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L280-L281) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L280-L281)

```diff
-       const uw = Kw.b[ww];
-       return (0, Lw.C)(uw) ? null : {
+       const HO = QO.c[OO];
+       return (0, aO.B)(HO) ? null : {
```

#### 39. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L283)

```diff
-         backgroundImage: (0, tw.m)(ww, (0, tw.d)(uw)),
+         backgroundImage: (0, LO.l)(OO, (0, LO.d)(HO)),
```

#### 40. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L290)

```diff
-         ccu: null !== Pw ? null !== (Fw = Pw[ww]) && void 0 !== Fw ? Fw : 0 : null,
+         ccu: null !== DO ? null !== (TO = DO[OO]) && void 0 !== TO ? TO : 0 : null,
```

#### 41. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L296)

```diff
-         countdownInformation: (0, hw.l)(ww)
+         countdownInformation: (0, EO.k)(OO)
```

#### 42. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L301` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L301) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L301)

```diff
-       const Uw = Kw.h[ww.schematicId];
+       const MO = QO.g[OO.schematicId];
```

#### 43. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L304` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L304) · [Before (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L304)

```diff
-         backgroundImage: (0, tw.h)(ww, "large"),
+         backgroundImage: (0, LO.f)(OO, "large"),
```

#### 44. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L324-L325` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L324-L325) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L324-L325)

```diff
-           const Uw = (0, Fw.s)(ww),
-             Dw = Pw.find((Pw => "custom" === Pw.type ? Pw.schematicId === Uw : Pw.gameNameWithVariation === ww));
+           const MO = (0, TO.w)(OO),
+             SO = DO.find((DO => "custom" === DO.type ? DO.schematicId === MO : DO.gameNameWithVariation === OO));
```

#### 45. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L329` → after: `L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L329) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L329)

```diff
-         Lw = null !== (jw = ew.h.getItem(ow)) && void 0 !== jw ? jw : [],
+         aO = null !== (IO = gO.g.getItem(kO)) && void 0 !== IO ? IO : [],
```

#### 46. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L332` → after: `L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L332) · [Before (L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L332)

```diff
-       for (const Fw of Kw)(0, Dw.I)(Fw) && !tw.includes(Fw) && tw.push(Fw);
+       for (const TO of QO)(0, SO.H)(TO) && !LO.includes(TO) && LO.push(TO);
```

#### 47. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L341)

```diff
-       for (const Fw of Zw)(0, Dw.I)(Fw) || Ew.includes(Fw) || Ew.push(Fw);
+       for (const TO of xO)(0, SO.H)(TO) || PO.includes(TO) || PO.push(TO);
```

#### 48. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L350)

```diff
-       return null !== (Pw = null !== (Uw = (0, uw.j)() ? function(ww) {
+       return null !== (DO = null !== (MO = (0, HO.l)() ? function(OO) {
```

#### 49. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L352)

```diff
-           const Fw = [Pw, ...Uw.map((ww => (0, pw.Vb)(Pw, ww)))];
+           const TO = [DO, ...MO.map((OO => (0, uO.Ub)(DO, OO)))];
```

#### 50. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L356)

```diff
-       }(ww) : null) && void 0 !== Uw ? Uw : null === (Fw = Kw.b[ww]) || void 0 === Fw ? void 0 : Fw.listedVariations) && void 0 !== Pw ? Pw : null
+       }(OO) : null) && void 0 !== MO ? MO : null === (TO = QO.c[OO]) || void 0 === TO ? void 0 : TO.listedVariations) && void 0 !== DO ? DO : null
```

#### 51. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L363-L364` → after: `L363-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L363-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L363-L405) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L363-L364)

```diff
-       const Dw = ew.h.getItem((0, hw.p)(ww));
-       return Dw && Fw.includes(Dw) ? Dw : null !== (Pw = null === (Uw = Kw.b[ww]) || void 0 === Uw ? void 0 : Uw.defaultListedVariation) && void 0 !== Pw ? Pw : Fw[0]
+       const SO = gO.g.getItem((0, EO.o)(OO));
+       return SO && TO.includes(SO) ? SO : null !== (DO = null === (MO = QO.c[OO]) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : TO[0]
+     }
+   },
+   38469: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => aO
+     });
+     var TO = MO(63),
+       SO = MO(13),
+       HO = MO(1489),
+       IO = MO(4951),
+       uO = MO(4464),
+       kO = MO(1386);
+ 
+     function aO(OO) {
+ ... (27 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L367` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L408) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L367)

```diff
-   38011: (ww, Pw, Uw) => {
+   38464: (OO, DO, MO) => {
```

#### 53. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L372` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L413-L414) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L372)

```diff
-     var Fw = Uw(1390),
+     var TO = MO(383),
+       SO = MO(1348),
```

#### 54. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L374-L382` → after: `L416-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L416-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L416-L426) · [Before (L374-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L374-L382)

```diff
-       uw = Uw(76),
-       jw = Uw(2030),
-       pw = Uw(18),
-       ow = Uw(1392),
-       Lw = Uw(1401),
-       Kw = Uw(5638),
-       tw = Uw(1434),
-       ew = Uw(1448),
-       Qw = Uw(1182);
+       IO = MO(63),
+       uO = MO(2014),
+       kO = MO(13),
+       aO = MO(1357),
+       QO = MO(1372),
+       LO = MO(2341),
+       gO = MO(5585),
+       zO = MO(5985),
+       EO = MO(1398),
+       PO = MO(1109),
+       xO = MO(1407);
```

#### 55. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L392-L393` → after: `L436-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L436-L437) · [Before (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L392-L393)

```diff
-     function Zw(ww) {
-       return Ew[ww]
+     function wO(OO, DO) {
+       return DO.tab + DO.down + pO[OO][1]
```

#### 56. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L397` → after: `L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L441) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L397)

```diff
-       return hw + (Pw ? 16 : 0) + Ew[ww][1] + 8
+       return XO + wO(OO, DO)
```

#### 57. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L400-L401` → after: `L444-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L444-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L444-L445) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L400-L401)

```diff
-     function Ww(ww, Pw, Uw) {
-       return Ew[ww][0] + 32 + (Uw ? 28 : 0) <= Pw
+     function ZO(OO, DO) {
+       return pO[OO][0] + 32 <= DO
```

#### 58. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L404-L405` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L448-L450) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L404-L405)

```diff
-     function nw(ww, Pw, Uw) {
-       let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "on";
+     function KO(OO, DO, MO, TO) {
+       let SO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "on",
+         HO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : DO;
```

#### 59. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L407` → after: `L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L452) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L407)

```diff
-         uw = "off" === Fw ? null : function(ww, Pw, Uw) {
+         uO = "off" === SO ? null : function(OO, DO, MO, TO) {
```

#### 60. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L409-L411` → after: `L454-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L454-L455) · [Before (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L409-L411)

```diff
-           const Dw = (0, ew.k)(Pw, Uw);
-           return null !== (Fw = ("tablet" === ww ? ["728x90", "320x50"] : ["320x50"]).find((ww => Ww(ww, Pw, !Dw) && Ew[ww][1] <= .2 * Uw && gw(ww, Dw) <= .3 * Uw))) && void 0 !== Fw ? Fw : null
-         }(ww, Pw, Uw);
+           return null !== (SO = ("tablet" === OO ? ["728x90", "320x100", "320x50"] : ["320x50"]).find((OO => pO[OO][0] + TO.across <= DO && pO[OO][1] <= .2 * MO && wO(OO, TO) <= .3 * MO))) && void 0 !== SO ? SO : null
+         }(OO, HO, MO, TO);
```

#### 61. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L421` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L465) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L421)

```diff
-         const Dw = null === uw ? 0 : gw(uw, !1);
+         const HO = null === uO ? 0 : CO(uO, TO);
```

#### 62. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L431` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L475) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L431)

```diff
-       return "tablet" === ww && Ww("728x90", Pw, !1) ? jw = "728x90" : Ww("320x100", Pw, !1) && (jw = "320x100"), {
+       return "tablet" === OO && ZO("728x90", DO) ? kO = "728x90" : ZO("320x100", DO) && (kO = "320x100"), {
```

#### 63. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L440-L442` → after: `L492-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L492-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L492-L498) · [Before (L440-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L440-L442)

```diff
-     function sw(ww, Pw, Uw, Fw, Dw) {
-       var uw;
-       return "desktop" === ww ? "none" : null !== (uw = nw(ww, Uw, Fw, Dw)[Pw]) && void 0 !== uw ? uw : "none"
+     function jO(OO, DO) {
+       var MO, TO, SO;
+       const HO = "/" === (0, uO.s)().pathname && null !== (MO = null === (TO = (0, UO.n)()) || void 0 === TO || null === (SO = TO.ads) || void 0 === SO ? void 0 : SO.anchor) && void 0 !== MO ? MO : "on";
+       return (0, PO.r)(((MO, TO) => null === DO ? "none" : function(OO, DO, MO, TO, SO, HO, IO) {
+         var uO;
+         return "desktop" === OO ? "none" : null !== (uO = KO(OO, MO, TO, SO, HO, IO)[DO]) && void 0 !== uO ? uO : "none"
+       }((0, sO.b)(), "anchor", MO, TO, OO, HO, DO)), [OO, HO, DO])
```

#### 64. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L456-L457` → after: `L509-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L509-L510) · [Before (L456-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L456-L457)

```diff
-           } = (0, pw.p)(["hideAds"]);
-           return (0, tw.e)() && !ww
+           } = (0, kO.n)(["hideAds"]), DO = (0, QO.i)((0, aO.n)(), TO.s.SEASON_PASS);
+           return (0, EO.b)() && !OO && !DO
```

#### 65. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L464-L465` → after: `L517-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L517-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L517-L518) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L464-L465)

```diff
-           } = (0, pw.p)(["menuCoversPage", "gameState"]), Dw = (0, ow.f)();
-           return (Lw.b && !0 === (null === (ww = (0, aw.k)()) || void 0 === ww || null === (Pw = ww.ads) || void 0 === Pw ? void 0 : Pw.everyPage) || !Dw && !Uw) && ("landingPage" === Fw || "studio" === Fw)
+           } = (0, kO.n)(["menuCoversPage", "gameState"]), SO = (0, aO.k)();
+           return (!0 === (null === (OO = (0, UO.n)()) || void 0 === OO || null === (DO = OO.ads) || void 0 === DO ? void 0 : DO.everyPage) || !SO && !MO) && ("landingPage" === TO || "studio" === TO)
```

#### 66. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L467-L475` → after: `L520-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L520-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L520-L544) · [Before (L467-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L467-L475)

```diff
-         Ww = function(ww) {
-           var Pw, Uw, Fw;
-           const Dw = (0, Aw.d)(),
-             uw = null !== (Pw = null === (Uw = (0, aw.k)()) || void 0 === Uw || null === (Fw = Uw.ads) || void 0 === Fw ? void 0 : Fw.anchor) && void 0 !== Pw ? Pw : "on",
-             pw = (0, Qw.k)(((Pw, Uw) => sw(Dw, ww, Pw, Uw, uw))),
-             ow = (0, Qw.k)(((Pw, Uw) => sw(Dw, ww, Pw, Uw, "on")));
-           return "/" === (0, jw.t)().pathname ? pw : ow
-         }("anchor"),
-         nw = (0, Qw.k)(ew.k),
+         xO = (0, IO.useRef)(null),
+         wO = (0, IO.useRef)(null),
+         ZO = function(OO, DO) {
+           const [MO, TO] = (0, IO.useState)(null);
+           return (0, IO.useEffect)((() => {
+             const MO = OO.current,
+               SO = DO.current;
+             let HO = 0,
+               IO = 0;
+             const uO = new ResizeObserver((OO => {
+               for (const DO of OO) DO.target === MO ? HO = DO.contentRect.width : IO = DO.contentRect.width;
+               HO > 0 && IO > 0 && TO((OO => (null === OO || void 0 === OO ? void 0 : OO.band) === HO && OO.remPx === IO ? OO : {
+                 band: HO,
+                 remPx: IO
+               }))
+             }));
+ ... (9 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L477-L482` → after: `L546-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L546-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L546-L555) · [Before (L477-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L477-L482)

```diff
-         Hw = !0 === (null === (Pw = (0, aw.k)()) || void 0 === Pw || null === (Uw = Pw.ads) || void 0 === Uw ? void 0 : Uw.flush);
-       let qw = null;
-       if (dw && (qw = Hw ? Zw(Ww)[1] : gw(Ww, nw)), (0, uw.useLayoutEffect)((() => {
-           const ww = document.documentElement.classList;
-           return ww.add("HomeDesignAnchorAd"), () => {
-             ww.remove("HomeDesignAnchorAd")
+         YO = iO ? CO(yO, sO) : null,
+         [WO, fO] = "none" === yO ? [0, 0] : function(OO) {
+           return pO[OO]
+         }(yO),
+         NO = Math.ceil(WO + sO.across),
+         lO = Math.ceil(fO + sO.down),
+         dO = (0, IO.useMemo)((() => ({
+           maxDims: {
+             width: NO,
+             height: lO
```

#### 68. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L484-L488` → after: `L557-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L557-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L557-L583) · [Before (L484-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L484-L488)

```diff
-         }), []), (0, uw.useLayoutEffect)((() => {
-           if (null === qw) return;
-           const ww = document.documentElement.style;
-           return ww.setProperty("--home-ad-anchor-clearance", Hw ? `calc(${qw}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px)))` : `calc(${qw-8}px + max(var(--notchBottom), env(safe-area-inset-bottom, 0px), 8px))`), () => {
-             ww.removeProperty("--home-ad-anchor-clearance")
+         })), [NO, lO]),
+         qO = (0, IO.useRef)(null),
+         hO = (0, IO.useRef)(null),
+         rO = (0, IO.useRef)(null),
+         cO = (0, IO.useCallback)((OO => {
+           var DO;
+           const MO = hO.current,
+             TO = qO.current,
+             SO = xO.current;
+           if (null === MO || null === TO || null === SO) return;
+           let HO = null;
+           if (null !== OO) {
+             var IO;
+             const DO = TO.getBoundingClientRect(),
+               {
+                 ad: MO
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L490-L492` → after: `L585-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L585-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L585-L603) · [Before (L490-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L490-L492)

```diff
-         }), [qw, Hw]), !dw) return null;
-       const [Mw, mw] = Zw(Ww);
-       return (0, lw.jsxs)("aside", {
+           const uO = null === HO ? "none" : `${HO.left} ${HO.top} ${HO.width} ${HO.height}`;
+           (null === (DO = rO.current) || void 0 === DO ? void 0 : DO.ring) === MO && rO.current.place === uO || (rO.current = {
+             ring: MO,
+             place: uO
+           }, null !== HO ? (MO.style.display = "", MO.style.left = `${HO.left}px`, MO.style.top = `${HO.top}px`, MO.style.width = `${HO.width}px`, MO.style.height = `${HO.height}px`) : MO.style.display = "none")
+         }), []);
+       return (0, IO.useLayoutEffect)((() => {
+         const OO = document.documentElement.classList;
+         return OO.add("HomeDesignAnchorAd"), () => {
+           OO.remove("HomeDesignAnchorAd")
+         }
+       }), []), (0, IO.useLayoutEffect)((() => {
+         if (null === YO) return;
+         const OO = document.documentElement.style;
+         return OO.setProperty("--home-ad-anchor-clearance", `calc(${YO}px + var(--home-ad-foot))`), () => {
+           OO.removeProperty("--home-ad-anchor-clearance")
+ ... (3 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L494-L495` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L605) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L494-L495)

```diff
-           HomeDesignAdHidden: !Ew,
-           HomeDesignAdFlush: Hw
+           HomeDesignAdHidden: !iO || !PO
```

#### 71. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L497-L515` → after: `L607-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L607-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L607-L629) · [Before (L497-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L497-L515)

```diff
-         "aria-label": "Advertisement",
-         children: [!Hw && (0, lw.jsx)("span", {
-           className: "HomeDesignAdLabel",
-           children: "Ad"
-         }), (0, lw.jsx)(Kw.d, {
-           info: {
-             adType: "leaderboard",
-             adId: 3,
-             adAlias: "banner_homepage"
-           },
-           sizeInfo: {
-             maxDims: {
-               width: Mw,
-               height: mw
-             }
-           },
- ... (3 more removed lines; see GitHub link above)
+         "aria-label": iO ? "Advertisement" : void 0,
+         children: [(0, AO.jsx)("span", {
+           ref: wO,
+           className: "HomeDesignAdRemProbe"
+         }), iO && (0, AO.jsxs)("div", {
+           ref: qO,
+           className: "HomeDesignAdHolder",
+           children: [(0, AO.jsx)("div", {
+             ref: hO,
+             className: "HomeDesignAdRing"
+           }), (0, AO.jsx)(gO.b, {
+             info: RO,
+             sizeInfo: dO,
+             showing: PO,
+             covered: SO,
+             verticalAlign: "end",
+ ... (7 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L519-L526` → after: `L633-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L633-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L633-L642) · [Before (L519-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L519-L526)

```diff
-     var Hw = Uw(97),
-       qw = Uw(5342),
-       Mw = Uw(7171),
-       mw = Uw(6524),
-       fw = Uw(6528),
-       Bw = Uw(5443),
-       zw = (Uw(38013), Uw(2180)),
-       Yw = Uw(38022);
+     var yO = MO(80),
+       iO = MO(5290),
+       YO = MO(7160),
+       WO = MO(6557),
+       fO = MO(6562),
+       NO = MO(38469),
+       lO = MO(1933),
+       dO = MO(5395),
+       qO = (MO(38475), MO(2153)),
+       hO = MO(38480);
```

#### 73. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L529` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L645) · [Before (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L529)

```diff
-       return (0, zw.g)(), (0, lw.jsx)("div", {
+       return (0, qO.i)(), (0, AO.jsx)("div", {
```

#### 74. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L533` → after: `L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L649) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L533)

```diff
-           children: (0, lw.jsx)(Yw.d, {})
+           children: (0, AO.jsx)(hO.b, {})
```

#### 75. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L546` → after: `L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L662) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L546)

```diff
-       ow.b.close(), xw(!0)
+       aO.i.close(), BO(!0)
```

#### 76. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L566` → after: `L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L682) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L566)

```diff
-       var ww, Pw;
+       var OO;
```

#### 77. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L569` → after: `L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L685) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L569)

```diff
-         if (Uw) return pw.d.set({
+         if (DO) return kO.e.set({
```

#### 78. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L572` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L688) · [Before (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L572)

```diff
-           pw.d.set({
+           kO.e.set({
```

#### 79. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L577-L578` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L693-L694) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L577-L578)

```diff
-       const Fw = !0 === (null === (ww = (0, aw.k)()) || void 0 === ww ? void 0 : ww.partyPageUnderPopups),
-         Dw = (0, ow.n)(),
+       const MO = !0 === (null === (OO = (0, UO.n)()) || void 0 === OO ? void 0 : OO.partyPageUnderPopups),
+         TO = (0, aO.t)(),
```

#### 80. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L587` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L703) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L587)

```diff
-           children: [(0, Bw.b)() && (0, lw.jsx)(Sw, {}), !(0, Bw.b)() && (0, lw.jsx)(qw.b, {
+           children: [(0, dO.c)() && (0, AO.jsx)(rO, {}), !(0, dO.c)() && (0, AO.jsx)(iO.b, {
```

#### 81. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L590` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L706) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L590)

```diff
-             partyTop: (0, lw.jsx)(Mw.e, {
+             partyTop: (0, AO.jsx)(YO.d, {
```

#### 82. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L595` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L711-L713) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L595)

```diff
-         }), (0, lw.jsx)(fw.b, {
+         }), (0, AO.jsx)(NO.c, {
+           page: "party"
+         }), (0, AO.jsx)(fO.e, {
```

#### 83. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L597` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L715) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L597)

```diff
-         }), (0, lw.jsx)(mw.f, {
+         }), (0, AO.jsx)(WO.g, {
```

#### 84. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L602` → after: `L720`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L720) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L602)

```diff
-       }), null !== (Pw = Fw ? document.querySelector(".WholeAppWrapperInner") : null) && void 0 !== Pw ? Pw : document.body) : null
+       }), MO ? (0, lO.e)() : document.body) : null
```

#### 85. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L604` → after: `L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L722) · [Before (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L604)

```diff
-     var Rw = Uw(2926);
+     var vO = MO(2874);
```

#### 86. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L633` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L751) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L633)

```diff
-         if (ww) return pw.d.set({
+         if (OO) return kO.e.set({
```

#### 87. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L636` → after: `L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L754) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L636)

```diff
-           pw.d.set({
+           kO.e.set({
```

#### 88. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L642` → after: `L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L760) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L642)

```diff
-         children: [(0, lw.jsx)(Rw.e, {
+         children: [(0, AO.jsx)(vO.b, {
```

#### 89. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L646` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L764) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L646)

```diff
-         }), (0, lw.jsx)(mw.f, {
+         }), (0, AO.jsx)(WO.g, {
```

#### 90. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L650-L659` → after: `L768-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L768-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L768-L777) · [Before (L650-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L650-L659)

```diff
-       }), document.body) : null
-     }
-     var Xw = Uw(4508),
-       Nw = Uw(4506),
-       bw = Uw(978),
-       wP = Uw(38027),
-       PP = Uw(2014),
-       UP = Uw(6008),
-       FP = Uw(4534),
-       DP = Uw(6016);
+       }), (0, lO.e)()) : null
+     }
+     var MD = MO(4418),
+       TD = MO(4412),
+       SD = MO(888),
+       HD = MO(38485),
+       ID = MO(2005),
+       uD = MO(6002),
+       kD = MO(4441),
+       aD = MO(6011);
```

#### 91. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L661-L676` → after: `L779-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L779-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L779-L793) · [Before (L661-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L661-L676)

```diff
-     var jP = Uw(459),
-       pP = Uw(868),
-       oP = Uw(127),
-       LP = Uw(2900),
-       KP = Uw(3228),
-       tP = Uw(1813),
-       eP = Uw(3113),
-       QP = Uw(4459),
-       hP = Uw(3239),
-       EP = Uw(4569),
-       ZP = Uw(6695),
-       gP = Uw(4511),
-       WP = Uw(1527),
-       nP = Uw(5127),
-       sP = Uw(5321),
-       aP = Uw(5299);
+     var LD = MO(761),
+       gD = MO(96),
+       zD = MO(2856),
+       ED = MO(3190),
+       PD = MO(1804),
+       xD = MO(3075),
+       XD = MO(4379),
+       pD = MO(3204),
+       wD = MO(4466),
+       CD = MO(6714),
+       ZD = MO(4420),
+       KD = MO(1489),
+       UD = MO(5036),
+       sD = MO(5257),
+       AD = MO(5237);
```

#### 92. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L686` → after: `L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L803) · [Before (L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L686)

```diff
-         "aria-label": `Tier ${Pw.tier}`,
+         "aria-label": `Tier ${DO.tier}`,
```

#### 93. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L700` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L817) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L700)

```diff
-             strokeDasharray: `${AP*Pw.progress} ${AP}`,
+             strokeDasharray: `${RD*DO.progress} ${RD}`,
```

#### 94. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L712` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L829) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L712)

```diff
-         body: () => (0, lw.jsx)(QP.c, {
+         body: () => (0, AO.jsx)(XD.b, {
```

#### 95. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L732` → after: `L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L848) · [Before (L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L732)

```diff
-       } = (0, WP.F)(), {
+       } = (0, KD.E)(), {
```

#### 96. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L738` → after: `L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L854) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L738)

```diff
-       } = (0, eP.k)(), {
+       } = (0, xD.m)(), {
```

#### 97. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L740` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L856) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L740)

```diff
-       } = (0, LP.l)(), Zw = (0, hP.L)(), {
+       } = (0, zD.k)(), PO = (0, pD.M)(), {
```

#### 98. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L743` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L859) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L743)

```diff
-       } = (0, EP.e)(), {
+       } = (0, wD.i)(), {
```

#### 99. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L745` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L861) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L745)

```diff
-       } = (0, ZP.C)(), sw = function() {
+       } = (0, CD.z)(), wO = function() {
```

#### 100. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L747-L748` → after: `L863-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L863-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L863-L864) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L747-L748)

```diff
-         const Fw = (0, sP.g)(),
-           Dw = (0, sP.f)();
+         const TO = (0, sD.i)(),
+           SO = (0, sD.g)();
```

#### 101. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L752` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L868) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L752)

```diff
-           pw = null === uw ? jw < Fw.endsAtMs : (0, aP.u)(uw, jw);
+           uO = null === HO ? IO < TO.endsAtMs : (0, AD.p)(HO, IO);
```

#### 102. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L754` → after: `L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L870) · [Before (L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L754)

```diff
-           tier: null !== (ww = null === uw || void 0 === uw ? void 0 : uw.tier) && void 0 !== ww ? ww : 0,
+           tier: null !== (OO = null === HO || void 0 === HO ? void 0 : HO.tier) && void 0 !== OO ? OO : 0,
```

#### 103. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L756-L757` → after: `L872-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L872-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L872-L873) · [Before (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L756-L757)

```diff
-           claimable: null !== (Pw = null === uw || void 0 === uw ? void 0 : uw.claimable.length) && void 0 !== Pw ? Pw : 0,
-           timeLeft: pw ? `${(0,nP.b)(((null!==(Uw=null===uw||void 0===uw?void 0:uw.endsAtMs)&&void 0!==Uw?Uw:Fw.endsAtMs)-jw)/6e4).split(" ")[0]} left` : null,
+           claimable: null !== (DO = null === HO || void 0 === HO ? void 0 : HO.claimable.length) && void 0 !== DO ? DO : 0,
+           timeLeft: uO ? `${(0,UD.c)(((null!==(MO=null===HO||void 0===HO?void 0:HO.endsAtMs)&&void 0!==MO?MO:TO.endsAtMs)-IO)/6e4).split(" ")[0]} left` : null,
```

#### 104. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L760` → after: `L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L876) · [Before (L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L760)

```diff
-       }(), aw = (0, gP.g)(), Aw = (0, zw.f)(tw).length, dw = [];
+       }(), CO = (0, ZD.d)(), ZO = (0, qO.f)(QO).length, KO = [];
```

#### 105. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L775` → after: `L891-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L891-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L891-L895) · [Before (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L775)

```diff
-       }), null !== sw && sw.claimable > 0 ? Hw = `Claim ${sw.claimable}` : null !== sw && Lw && null !== sw.timeLeft && (Hw = sw.timeLeft);
+       }), null !== wO && wO.claimable > 0 ? UO = {
+         text: `Claim ${wO.claimable}`
+       } : null !== wO && IO && null !== wO.timeLeft && (UO = {
+         text: wO.timeLeft
+       });
```

#### 106. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L798` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L918) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L798)

```diff
-         label: null === hw ? "Friends" : `Party (${hw.memberSocialPreviews.length+1})`,
+         label: null === zO ? "Friends" : `Party (${zO.memberSocialPreviews.length+1})`,
```

#### 107. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L800-L801` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L920) · [Before (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L800-L801)

```diff
-         badge: null === (Pw = dw.at(0)) || void 0 === Pw ? void 0 : Pw.text,
-         badgeOnline: null === (Uw = dw.at(0)) || void 0 === Uw ? void 0 : Uw.online,
+         badge: KO.at(0),
```

#### 108. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L815` → after: `L934-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L934-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L934-L936) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L815)

```diff
-         badge: null !== Zw || Ww ? "New" : void 0,
+         badge: null !== PO || XO ? {
+           text: "New"
+         } : void 0,
```

#### 109. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L818` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L939) · [Before (L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L818)

```diff
-           (0, hP.t)({
+           (0, pD.s)({
```

#### 110. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L829` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L950) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L829)

```diff
-           pw.d.set({
+           kO.e.set({
```

#### 111. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L837` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L958-L960) · [Before (L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L837)

```diff
-         badge: Ew > 0 ? `${Ew} new` : void 0,
+         badge: EO > 0 ? {
+           text: `${EO} new`
+         } : void 0,
```

#### 112. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L845` → after: `L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L968) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L845)

```diff
-           ow.b.openPage(jP.p.SETTINGS)
+           aO.i.openPage(TO.s.SETTINGS)
```

#### 113. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L855` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L978) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L855)

```diff
-       } : null, jw && (0, ZP.k)(nw) ? {
+       } : null, HO && (0, CD.i)(pO) ? {
```

#### 114. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L860` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L983) · [Before (L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L860)

```diff
-         run: ZP.l
+         run: CD.j
```

#### 115. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L873` → after: `L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L996) · [Before (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L873)

```diff
-           dP(Kw("homePage:socialsPopupTitle"), Kw("homePage:socialsPopupSubtitle"), jP.vc)
+           eD(uO("homePage:socialsPopupTitle"), uO("homePage:socialsPopupSubtitle"), TO.wc)
```

#### 116. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L881` → after: `L1004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1004) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1004) · [Before (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L881)

```diff
-           dP(Kw("homePage:appsPopupTitle"), Kw("homePage:appsPopupSubtitle"), jP.H)
+           eD(uO("homePage:appsPopupTitle"), uO("homePage:appsPopupSubtitle"), TO.O)
```

#### 117. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L889` → after: `L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1012) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L889)

```diff
-           (0, gP.c)()
+           (0, ZD.b)()
```

#### 118. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L895` → after: `L1018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1018) · [Before (L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L895)

```diff
-       return `${ww<600&&Pw>=ww?"bar":"rail"} ${Pw>500&&ww>=600?"tablet":"phone"} ${ww>Pw?"sideways":"upright"} ${Pw}`
+       return `${OO<600&&DO>=OO?"bar":"rail"} ${DO>500&&OO>=600?"tablet":"phone"} ${OO>DO?"sideways":"upright"} ${DO}`
```

#### 119. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L899` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1022) · [Before (L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L899)

```diff
-       const [ww, Pw, Uw, Fw] = (0, Qw.k)(MP).split(" ");
+       const [OO, DO, MO, TO] = (0, PO.r)(YD).split(" ");
```

#### 120. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L921` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1044) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L921)

```diff
-               Pw((Pw => Pw[ww] === Uw ? Pw : {
+               DO((DO => DO[OO] === MO ? DO : {
```

#### 121. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L940` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1063) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L940)

```diff
-       const Uw = null !== (ww = null === (Pw = screen.orientation) || void 0 === Pw ? void 0 : Pw.angle) && void 0 !== ww ? ww : "number" === typeof window.orientation ? window.orientation : 0;
+       const MO = null !== (OO = null === (DO = screen.orientation) || void 0 === DO ? void 0 : DO.angle) && void 0 !== OO ? OO : "number" === typeof window.orientation ? window.orientation : 0;
```

#### 122. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L946` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1069) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L946)

```diff
-       return (0, uw.useEffect)((() => (0, Qw.n)((() => {
+       return (0, IO.useEffect)((() => (0, PO.u)((() => {
```

#### 123. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L952` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1075) · [Before (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L952)

```diff
-       return ww.left !== ww.right ? ww.right > ww.left ? "right" : "left" : ww.left > 0 && null !== Pw ? Pw : "left"
+       return OO.left !== OO.right ? OO.right > OO.left ? "right" : "left" : OO.left > 0 && null !== DO ? DO : "left"
```

#### 124. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L954-L955` → after: `L1077-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1077-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1077-L1078) · [Before (L954-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L954-L955)

```diff
-     var SP = Uw(1853),
-       iP = Uw(1604);
+     var qD = MO(1844),
+       hD = MO(1570);
```

#### 125. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L961` → after: `L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1084) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L961)

```diff
-       return (0, lw.jsx)("span", {
+       return (0, AO.jsxs)("span", {
```

#### 126. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L965` → after: `L1088-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1088-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1088-L1091) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L965)

```diff
-         children: Pw.text
+         children: [void 0 !== DO.icon && (0, AO.jsx)(qD.b, {
+           className: "H1ActionBadgeIcon",
+           name: DO.icon
+         }), DO.text]
```

#### 127. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L978-L981` → after: `L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1104) · [Before (L978-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L978-L981)

```diff
-       void 0 !== Uw.badge && pw.push({
-         text: Uw.badge,
-         online: Uw.badgeOnline
-       }), void 0 !== Uw.secondBadge && pw.push(Uw.secondBadge);
+       void 0 !== MO.badge && uO.push(MO.badge), void 0 !== MO.secondBadge && uO.push(MO.secondBadge);
```

#### 128. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L987` → after: `L1110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1110) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L987)

```diff
-         } [Fw], `H1Action-${Uw.id}`, {
+         } [TO], `H1Action-${MO.id}`, {
```

#### 129. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L994` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1117) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L994)

```diff
-             children: null !== (Pw = Uw.glyph) && void 0 !== Pw ? Pw : (0, lw.jsx)(SP.b, {
+             children: null !== (DO = MO.glyph) && void 0 !== DO ? DO : (0, AO.jsx)(qD.b, {
```

#### 130. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1025` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1148) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1025)

```diff
-         ...iP.h,
+         ...hD.e,
```

#### 131. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1042` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1165) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1042)

```diff
-           const Pw = "friends" === ww.id ? "friends" === Fw : void 0;
+           const DO = "friends" === OO.id ? "friends" === TO : void 0;
```

#### 132. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1064-L1072` → after: `L1187-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1187-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1187-L1195) · [Before (L1064-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1064-L1072)

```diff
-     var vP = Uw(1612),
-       CP = Uw(4516),
-       yP = Uw(2894),
-       RP = Uw(5330),
-       OP = Uw(4680),
-       cP = Uw(4694),
-       TP = Uw(4232),
-       JP = Uw(2725),
-       VP = Uw(1943);
+     var BD = MO(1579),
+       mD = MO(4423),
+       FD = MO(2849),
+       tD = MO(5275),
+       oD = MO(4586),
+       vD = MO(4599),
+       VD = MO(4129),
+       bD = MO(2685),
+       GD = MO(1940);
```

#### 133. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1080` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1203) · [Before (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1080)

```diff
-         children: [(0, lw.jsx)(yP.b, {
+         children: [(0, AO.jsx)(FD.c, {
```

#### 134. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1086-L1088` → after: `L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1209) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1086-L1088)

```diff
-           badge: {
-             text: Pw.badge
-           }
+           badge: DO.badge
```

#### 135. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1101` → after: `L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1222) · [Before (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1101)

```diff
-       const jw = (0, OP.h)(),
+       const HO = (0, oD.l)(),
```

#### 136. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1110` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1231) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1110)

```diff
-           children: [(0, lw.jsx)(CP.c, {}), (0, lw.jsxs)(VP.P, {
+           children: [(0, AO.jsx)(mD.d, {}), (0, AO.jsxs)(GD.R, {
```

#### 137. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1123` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1244) · [Before (L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1123)

```diff
-             children: [(0, lw.jsx)(RP.d, {}), pw && null !== jw && (0, lw.jsx)(cP.e, {
+             children: [(0, AO.jsx)(tD.b, {}), uO && null !== HO && (0, AO.jsx)(vD.c, {
```

#### 138. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1125` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1246) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1125)

```diff
-               labelKeys: (0, TP.p)(Date.now()).socialBarKeys,
+               labelKeys: (0, VD.t)(Date.now()).socialBarKeys,
```

#### 139. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1153-L1159` → after: `L1274-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1274-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1274-L1280) · [Before (L1153-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1153-L1159)

```diff
-       NP = Uw(5459),
-       bP = Uw(5515),
-       wU = Uw(5336),
-       PU = Uw(5353),
-       UU = Uw(5517),
-       FU = Uw(5506),
-       DU = Uw(5478);
+       MM = MO(5403),
+       TM = MO(5454),
+       SM = MO(5284),
+       HM = MO(5299),
+       IM = MO(5457),
+       uM = MO(5448),
+       kM = MO(5430);
```

#### 140. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1162` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1283) · [Before (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1162)

```diff
-       ow.b.openPage(jP.p.SOCIAL)
+       aO.i.openPage(TO.s.SOCIAL)
```

#### 141. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1174` → after: `L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1295) · [Before (L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1174)

```diff
-       } = (0, eP.k)(), {
+       } = (0, xD.m)(), {
```

#### 142. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1182` → after: `L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1303) · [Before (L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1182)

```diff
-       } = (0, UU.l)(!0), ew = (0, bP.d)(pw, Lw);
+       } = (0, IM.k)(!0), gO = (0, TM.d)(uO, aO);
```

#### 143. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1190` → after: `L1311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1311) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1190)

```diff
-           children: [(0, lw.jsx)(wU.d, {
+           children: [(0, AO.jsx)(SM.e, {
```

#### 144. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1193` → after: `L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1314) · [Before (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1193)

```diff
-           }), (0, lw.jsxs)(VP.P, {
+           }), (0, AO.jsxs)(GD.R, {
```

#### 145. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1206` → after: `L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1327) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1206)

```diff
-             children: [(0, lw.jsx)(Mw.e, {}), ow.length > 0 && (0, lw.jsxs)(VP.W, {
+             children: [(0, AO.jsx)(YO.d, {}), kO.length > 0 && (0, AO.jsxs)(GD.X, {
```

#### 146. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1216` → after: `L1337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1337) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1216)

```diff
-               }), " ", 1 === ow.length ? "1 friend request" : `${ow.length} friend requests`]
+               }), " ", 1 === kO.length ? "1 friend request" : `${kO.length} friend requests`]
```

#### 147. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1220` → after: `L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1341) · [Before (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1220)

```diff
-             children: [null !== Kw && tw.length > 0 && (0, lw.jsx)(UU.e, {
+             children: [null !== QO && LO.length > 0 && (0, AO.jsx)(IM.f, {
```

#### 148. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1224` → after: `L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1345) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1224)

```diff
-             }), jw && (0, lw.jsx)(XP.d, {}), !jw && Lw.length > 0 && (0, lw.jsxs)("section", {
+             }), HO && (0, AO.jsx)(DM.c, {}), !HO && aO.length > 0 && (0, AO.jsxs)("section", {
```

#### 149. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1231` → after: `L1352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1352) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1231)

```diff
-               }), (0, lw.jsx)(FU.c, {
+               }), (0, AO.jsx)(uM.e, {
```

#### 150. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1241` → after: `L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1362) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1241)

```diff
-               }), (0, lw.jsx)(DU.e, {
+               }), (0, AO.jsx)(kM.b, {
```

#### 151. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1245` → after: `L1366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1366) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1245)

```diff
-                 children: ew.map(((ww, Pw) => (0, lw.jsx)(PU.e, {
+                 children: gO.map(((OO, DO) => (0, AO.jsx)(HM.i, {
```

#### 152. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1250` → after: `L1371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1371) · [Before (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1250)

```diff
-                     zw.d.removeFriendFromState(ww)
+                     qO.b.removeFriendFromState(OO)
```

#### 153. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1253` → after: `L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1374) · [Before (L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1253)

```diff
-                   children: (0, lw.jsx)(PU.b, {
+                   children: (0, AO.jsx)(HM.e, {
```

#### 154. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1258` → after: `L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1379) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1258)

```diff
-                 }, `${ww.name}_${ww.isError}`)))
+                 }, `${OO.name}_${OO.isError}`)))
```

#### 155. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1263` → after: `L1384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1384) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1263)

```diff
-             children: [(0, lw.jsxs)(VP.W, {
+             children: [(0, AO.jsxs)(GD.X, {
```

#### 156. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1274` → after: `L1395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1395) · [Before (L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1274)

```diff
-             }), (0, lw.jsx)(NP.b, {
+             }), (0, AO.jsx)(MM.e, {
```

#### 157. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1281-L1283` → after: `L1402-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1402-L1404) · [Before (L1281-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1281-L1283)

```diff
-     var pU = Uw(3064),
-       oU = Uw(4275),
-       LU = Uw(6584);
+     var LM = MO(3020),
+       gM = MO(4175),
+       zM = MO(6616);
```

#### 158. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1291` → after: `L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1412) · [Before (L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1291)

```diff
-       } = (0, WP.F)();
+       } = (0, KD.E)();
```

#### 159. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1296` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1417) · [Before (L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1296)

```diff
-           children: (0, lw.jsx)(oU.e, {
+           children: (0, AO.jsx)(gM.c, {
```

#### 160. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1301` → after: `L1422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1422) · [Before (L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1301)

```diff
-           children: (0, lw.jsx)(oU.i, {
+           children: (0, AO.jsx)(gM.d, {
```

#### 161. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1306` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1427) · [Before (L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1306)

```diff
-           children: (0, lw.jsx)(LU.g, {
+           children: (0, AO.jsx)(zM.i, {
```

#### 162. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1311` → after: `L1432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1432) · [Before (L1311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1311)

```diff
-         }), "playRequest" !== Pw.destination.kind && (0, lw.jsx)(VP.n, {
+         }), "playRequest" !== DO.destination.kind && (0, AO.jsx)(GD.m, {
```

#### 163. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1313` → after: `L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1434) · [Before (L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1313)

```diff
-           analyticsClick: (0, pU.i)(Pw, !0, "social_menu"),
+           analyticsClick: (0, LM.f)(DO, !0, "social_menu"),
```

#### 164. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1315` → after: `L1436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1436) · [Before (L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1315)

```diff
-             (0, pU.e)(Pw)
+             (0, LM.d)(DO)
```

#### 165. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1338` → after: `L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1459) · [Before (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1338)

```diff
-       } = (0, WP.F)(), {
+       } = (0, KD.E)(), {
```

#### 166. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1345` → after: `L1466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1466) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1345)

```diff
-       } = (0, UU.l)(!0);
+       } = (0, IM.k)(!0);
```

#### 167. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1349-L1350` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1470) · [Before (L1349-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1349-L1350)

```diff
-         }),
-         online: !1
+         })
```

#### 168. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1353-L1354` → after: `L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1473) · [Before (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1353-L1354)

```diff
-         text: "Add players",
-         online: !1
+         text: "Add players"
```

#### 169. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1361-L1362` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1480) · [Before (L1361-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1361-L1362)

```diff
-           text: ww ? String(Fw.length) : Uw,
-           online: !1
+           text: OO ? String(TO.length) : MO
```

#### 170. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1371-L1385` → after: `L1489-L1503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1489-L1503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1489-L1503) · [Before (L1371-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1371-L1385)

```diff
-       } : null
-     }
-     var QU = Uw(148),
-       hU = Uw(1368),
-       EU = Uw(157),
-       ZU = Uw(3111),
-       gU = Uw(7167),
-       WU = Uw(2050),
-       nU = Uw(36),
-       sU = Uw(3107),
-       aU = Uw(7241),
-       AU = Uw(38053),
-       lU = Uw(6976),
-       dU = Uw(2162),
-       HU = Uw(1185);
+       } : void 0
+     }
+     var XM = MO(107),
+       pM = MO(1318),
+       wM = MO(111),
+       CM = MO(3073),
+       ZM = MO(7158),
+       KM = MO(2034),
+       UM = MO(27),
+       sM = MO(3064),
+       AM = MO(7233),
+       RM = MO(13100),
+       jM = MO(6965),
+       eM = MO(2146),
+       yM = MO(1116);
```

#### 171. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1389-L1390` → after: `L1507-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1507-L1508) · [Before (L1389-L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1389-L1390)

```diff
-       const Fw = EU.b[Pw];
-       return ww(null !== (Uw = Fw.variationTitle) && void 0 !== Uw ? Uw : Fw.title)
+       const TO = wM.c[DO];
+       return OO(null !== (MO = TO.variationTitle) && void 0 !== MO ? MO : TO.title)
```

#### 172. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1401` → after: `L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1519) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1401)

```diff
-       } = (0, WP.F)(), pw = (0, PP.useNavigatePreserveSearch)(), {
+       } = (0, KD.E)(), uO = (0, ID.useNavigatePreserveSearch)(), {
```

#### 173. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1404` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1522) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1404)

```diff
-       } = Uw, Kw = null !== (Pw = (0, AU.l)(ow)) && void 0 !== Pw ? Pw : [], [tw, ew] = (0, uw.useState)((() => (0, AU.p)(ow))), Qw = (0, sU.r)({
+       } = MO, QO = null !== (DO = (0, RM.p)(kO)) && void 0 !== DO ? DO : [], [LO, gO] = (0, IO.useState)((() => (0, RM.x)(kO))), zO = (0, sM.m)({
```

#### 174. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1423-L1424` → after: `L1541-L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1541-L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1541-L1542) · [Before (L1423-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1423-L1424)

```diff
-         return ww(), (0, HU.j)("(orientation: portrait)", ww)
-       }), []), (0, vP.r)("overlay", hw, Fw), (0, uw.useEffect)((() => (0, dU.o)(Fw)), [Fw]), (0, lw.jsx)("div", {
+         return OO(), (0, yM.g)("(orientation: portrait)", OO)
+       }), []), (0, BD.r)("overlay", EO, TO), (0, IO.useEffect)((() => (0, eM.r)(TO)), [TO]), (0, AO.jsx)("div", {
```

#### 175. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1437` → after: `L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1555) · [Before (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1437)

```diff
-           }), (0, lw.jsx)(VP.n, {
+           }), (0, AO.jsx)(GD.m, {
```

#### 176. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1441` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1559) · [Before (L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1441)

```diff
-             analyticsClick: (0, lU.g)("tile_flip", tw),
+             analyticsClick: (0, jM.e)("tile_flip", LO),
```

#### 177. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1443` → after: `L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1561) · [Before (L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1443)

```diff
-               Ew && !(0, sU.n)(tw, null, "game_page", !1) && ((0, aU.h)(), pw((0, QU.b)(tw)))
+               PO && !(0, sM.j)(LO, null, "game_page", !1) && ((0, AM.d)(), uO((0, XM.b)(LO)))
```

#### 178. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1449` → after: `L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1567) · [Before (L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1449)

```diff
-               }), (0, sU.e)(jw, Qw, "general:play")]
+               }), (0, sM.d)(SO, zO, "general:play")]
```

#### 179. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1463` → after: `L1581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1581) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1463)

```diff
-                   ew(Pw), nU.h.setItem((0, ZU.p)(Pw), Pw)
+                   gO(DO), UM.g.setItem((0, CM.o)(DO), DO)
```

#### 180. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1473` → after: `L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1591) · [Before (L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1473)

```diff
-               to: (0, WU.t)(tw),
+               to: (0, KM.A)(LO),
```

#### 181. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1490-L1491` → after: `L1608-L1609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1608-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1608-L1609) · [Before (L1490-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1490-L1491)

```diff
-       const Dw = (0, QU.g)(decodeURIComponent(Fw));
-       return void 0 === EU.b[Dw] || hU.d.includes(Dw) || "classic_worlds" === Dw || "releaseCountdown" === (null === (Uw = (0, ZU.l)(Dw)) || void 0 === Uw ? void 0 : Uw.type) || (0, gU.g)(Dw) ? null : Dw
+       const SO = (0, XM.f)(decodeURIComponent(TO));
+       return void 0 === wM.c[SO] || pM.c.includes(SO) || "classic_worlds" === SO || "releaseCountdown" === (null === (MO = (0, CM.k)(SO)) || void 0 === MO ? void 0 : MO.type) || (0, ZM.f)(SO) ? null : SO
```

#### 182. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1516` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1634) · [Before (L1516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1516)

```diff
-         } = (0, jw.t)(),
+         } = (0, uO.s)(),
```

#### 183. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1598` → after: `L1716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1716) · [Before (L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1598)

```diff
-               Uw.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-Pw.getBoundingClientRect().bottom)}px`)
+               MO.style.setProperty("--h1-under-games", `${Math.max(0,window.innerHeight-DO.getBoundingClientRect().bottom)}px`)
```

#### 184. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1648` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1766) · [Before (L1648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1648)

```diff
-         xw = (null !== (Pw = null === ew || void 0 === ew ? void 0 : ew.mapActions(iw, kw)) && void 0 !== Pw ? Pw : iw).map((ww => {
+         dO = (null !== (DO = null === gO || void 0 === gO ? void 0 : gO.mapActions(NO, lO)) && void 0 !== DO ? DO : NO).map((OO => {
```

#### 185. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1651-L1652` → after: `L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1769) · [Before (L1651-L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1651-L1652)

```diff
-             badge: null === Sw || void 0 === Sw ? void 0 : Sw.text,
-             badgeOnline: null === Sw || void 0 === Sw ? void 0 : Sw.online,
+             badge: fO,
```

#### 186. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1658` → after: `L1775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1775) · [Before (L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1658)

```diff
-           return void 0 === Pw || "more" === ww.id ? ww : {
+           return void 0 === DO || "more" === OO.id ? OO : {
```

#### 187. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1665` → after: `L1782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1782) · [Before (L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1665)

```diff
-         Gw = null !== (Uw = null === ew || void 0 === ew ? void 0 : ew.inSheet) && void 0 !== Uw ? Uw : [],
+         qO = null !== (MO = null === gO || void 0 === gO ? void 0 : gO.inSheet) && void 0 !== MO ? MO : [],
```

#### 188. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1683` → after: `L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1800) · [Before (L1683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1683)

```diff
-           Aw(ww), pw.current = null !== ww && void 0 !== ww ? ww : void 0
+           KO(OO), SO.current = null !== OO && void 0 !== OO ? OO : void 0
```

#### 189. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1706` → after: `L1823-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1823-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1823-L1825) · [Before (L1706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1706)

```diff
-             moreBadge: yw ? "New" : void 0,
+             moreBadge: cO ? {
+               text: "New"
+             } : void 0,
```

#### 190. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1747` → after: `L1866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1866) · [Before (L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1747)

```diff
-                   }), (0, lw.jsx)(UP.c, {}), void 0 !== (null === ew || void 0 === ew ? void 0 : ew.FooterLinks) && (0, lw.jsx)(ew.FooterLinks, {})]
+                   }), (0, AO.jsx)(uD.d, {}), void 0 !== (null === gO || void 0 === gO ? void 0 : gO.FooterLinks) && (0, AO.jsx)(gO.FooterLinks, {})]
```

#### 191. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1755-L1763` → after: `L1874-L1882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1874-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1874-L1882) · [Before (L1755-L1763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1755-L1763)

```diff
-     var zU = Uw(810),
-       YU = Uw(1256),
-       SU = Uw(1998),
-       iU = Uw(6436),
-       kU = Uw(6442),
-       xU = Uw(7030),
-       GU = Uw(6535),
-       vU = Uw(4576),
-       CU = Uw(6702);
+     var lM = MO(685),
+       dM = MO(1192),
+       qM = MO(1989),
+       hM = MO(6472),
+       rM = MO(6479),
+       cM = MO(7027),
+       JM = MO(6567),
+       BM = MO(4474),
+       mM = MO(6722);
```

#### 192. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1769` → after: `L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1888) · [Before (L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1769)

```diff
-       } = (0, WP.F)(), {
+       } = (0, KD.E)(), {
```

#### 193. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1773` → after: `L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1892) · [Before (L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1773)

```diff
-       } = (0, ZP.C)(), ow = (0, vU.i)(), {
+       } = (0, CD.z)(), uO = (0, BM.h)(), {
```

#### 194. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1775` → after: `L1894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1894) · [Before (L1775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1775)

```diff
-       } = (0, pw.p)(["partySheetShown"]), [Kw, tw] = (0, uw.useState)(null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.picks) && void 0 !== ww ? ww : []);
+       } = (0, kO.n)(["partySheetShown"]), [QO, LO] = (0, IO.useState)(null !== (OO = null === MO || void 0 === MO ? void 0 : MO.picks) && void 0 !== OO ? OO : []);
```

#### 195. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1778` → after: `L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1897) · [Before (L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1778)

```diff
-         Fw && tw(null !== (ww = null === Uw || void 0 === Uw ? void 0 : Uw.picks) && void 0 !== ww ? ww : [])
+         TO && LO(null !== (OO = null === MO || void 0 === MO ? void 0 : MO.picks) && void 0 !== OO ? OO : [])
```

#### 196. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1780` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1899) · [Before (L1780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1780)

```diff
-         Fw && jw && !ow && !Lw && (0, ZP.m)()
+         TO && SO && !uO && !aO && (0, CD.l)()
```

#### 197. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1790` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1909) · [Before (L1790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1790)

```diff
-           }), CU.h.map((ww => {
+           }), mM.i.map((OO => {
```

#### 198. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1804` → after: `L1923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1923) · [Before (L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1804)

```diff
-               }), Pw(`homePage:interest_${ww.id}`)]
+               }), DO(`homePage:interest_${OO.id}`)]
```

#### 199. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1807` → after: `L1926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1926) · [Before (L1807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1807)

```diff
-         }), (0, lw.jsx)(VP.W, {
+         }), (0, AO.jsx)(GD.X, {
```

#### 200. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1810` → after: `L1929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1929) · [Before (L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1810)

```diff
-             (0, ZP.t)("strip")
+             (0, CD.q)("strip")
```

#### 201. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1813` → after: `L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1932) · [Before (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1813)

```diff
-         }), Kw.length > 0 && (0, lw.jsx)(VP.n, {
+         }), QO.length > 0 && (0, AO.jsx)(GD.m, {
```

#### 202. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1816` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1935) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1816)

```diff
-             (0, ZP.q)(Kw)
+             (0, CD.m)(QO)
```

#### 203. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1838` → after: `L1957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1957) · [Before (L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1838)

```diff
-             analyticsClick: (0, lU.d)("continue", Pw, ww)
+             analyticsClick: (0, jM.c)("continue", DO, OO)
```

#### 204. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1855` → after: `L1974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1974) · [Before (L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1855)

```diff
-       } = (0, WP.F)(), jw = function() {
+       } = (0, KD.E)(), HO = function() {
```

#### 205. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1859-L1861` → after: `L1978-L1980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1978-L1980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1978-L1980) · [Before (L1859-L1861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1859-L1861)

```diff
-           if ("custom" === Fw.type && SU.e.isTakenDown(Fw.schematicId)) continue;
-           const Dw = "bloxd" === Fw.type ? null !== (Pw = null === (Uw = EU.b[Fw.gameNameWithVariation]) || void 0 === Uw ? void 0 : Uw.recentlyPlayedAs) && void 0 !== Pw ? Pw : Fw.gameNameWithVariation : (0, zU.y)(Fw.schematicId);
-           "classic_worlds" === Dw || "custom" !== Fw.type && void 0 === EU.b[Dw] || ww.includes(Dw) || ww.push(Dw)
+           if ("custom" === TO.type && qM.d.isTakenDown(TO.schematicId)) continue;
+           const SO = "bloxd" === TO.type ? null !== (DO = null === (MO = wM.c[TO.gameNameWithVariation]) || void 0 === MO ? void 0 : MO.recentlyPlayedAs) && void 0 !== DO ? DO : TO.gameNameWithVariation : (0, lM.A)(TO.schematicId);
+           "classic_worlds" === SO || "custom" !== TO.type && void 0 === wM.c[SO] || OO.includes(SO) || OO.push(SO)
```

#### 206. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1865-L1866` → after: `L1984-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR1984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L1984-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L1984-L1985) · [Before (L1865-L1866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1865-L1866)

```diff
-       return (0, lw.jsxs)(kU.e.Provider, {
-         value: (0, YU.v)(),
+       return (0, AO.jsxs)(rM.f.Provider, {
+         value: (0, dM.u)(),
```

#### 207. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1886` → after: `L2005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2005) · [Before (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1886)

```diff
-             ...(0, DP.g)(DP.b),
+             ...(0, aD.e)(aD.b),
```

#### 208. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1894` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2013) · [Before (L1894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1894)

```diff
-               const Fw = ww.thumbnails.map((ww => 0 === Pw ? ww : (0, uw.cloneElement)(ww, {
+               const TO = OO.thumbnails.map((OO => 0 === DO ? OO : (0, IO.cloneElement)(OO, {
```

#### 209. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1898-L1899` → after: `L2017-L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2017-L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2017-L2018) · [Before (L1898-L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1898-L1899)

```diff
-                 children: [ww.leading, Kw ? Fw : Fw.filter(Lw)]
-               }, `${Pw}-${Uw}`)
+                 children: [OO.leading, QO ? TO : TO.filter(aO)]
+               }, `${DO}-${MO}`)
```

#### 210. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1909` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2028) · [Before (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1909)

```diff
-     var TU = Uw(38059);
+     var VM = MO(38511);
```

#### 211. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1913` → after: `L2032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2032) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1913)

```diff
-       nU.h.setItem(JU, !0), (0, ZP.l)(), (0, TU.showInterestPopup)()
+       UM.g.setItem(bM, !0), (0, CD.j)(), (0, VM.showInterestPopup)()
```

#### 212. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1915-L1918` → after: `L2034-L2037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2034-L2037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2034-L2037) · [Before (L1915-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1915-L1918)

```diff
-     var rU = Uw(4290),
-       IU = Uw(1455),
-       XU = Uw(4470),
-       NU = Uw(7036);
+     var nM = MO(4189),
+       OT = MO(1410),
+       DT = MO(4389),
+       MT = MO(7035);
```

#### 213. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1926` → after: `L2045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2045) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1926)

```diff
-         children: [(0, lw.jsx)(yP.b, {
+         children: [(0, AO.jsx)(FD.c, {
```

#### 214. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1932-L1934` → after: `L2051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2051) · [Before (L1932-L1934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1932-L1934)

```diff
-           badge: {
-             text: Pw.badge
-           }
+           badge: DO.badge
```

#### 215. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1954` → after: `L2071-L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2071-L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2071-L2073) · [Before (L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1954)

```diff
-         Qw = (0, NU.g)(ow, Kw ? "x" : "y", Uw.map((ww => ww.id)).join());
+         zO = MO.find((OO => "home" === OO.id)),
+         EO = MO.filter((OO => OO !== zO)),
+         PO = (0, MT.e)(kO, QO ? "x" : "y", EO.map((OO => OO.id)).join());
```

#### 216. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1960` → after: `L2079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2079) · [Before (L1960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1960)

```diff
-             Pw.setProperty("--h12-nav-width", `${ww.offsetWidth}px`), Pw.setProperty("--h12-nav-height", `${ww.offsetHeight}px`)
+             DO.setProperty("--h12-nav-width", `${OO.offsetWidth}px`), DO.setProperty("--h12-nav-height", `${OO.offsetHeight}px`)
```

#### 217. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1977` → after: `L2108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2108) · [Before (L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1977)

```diff
-       return (0, uw.useLayoutEffect)((() => {
+       (0, IO.useLayoutEffect)((() => {
```

#### 218. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1979-L1981` → after: `L2110-L2112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2110-L2112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2110-L2112) · [Before (L1979-L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1979-L1981)

```diff
-         if (!jw || void 0 === Ew || null === ww) return;
-         const Pw = ww.querySelector(`.H1Action-${Ew}`);
-         if (null === Pw) return void console.warn(`H12Nav: no item for the selected ${Ew}`);
+         if (!SO || void 0 === XO || XO === (null === zO || void 0 === zO ? void 0 : zO.id) || null === OO) return;
+         const DO = OO.querySelector(`.H1Action-${XO}`);
+         if (null === DO) return void console.warn(`H12Nav: no item for the selected ${XO}`);
```

#### 219. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1989` → after: `L2120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2120) · [Before (L1989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1989)

```diff
-       }), [jw, Ew, Kw]), (0, uw.useLayoutEffect)((() => {
+       }), [SO, XO, QO, null === zO || void 0 === zO ? void 0 : zO.id]), (0, IO.useLayoutEffect)((() => {
```

#### 220. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L1999` → after: `L2130-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2130-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2130-L2143) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L1999)

```diff
-       }), [ew]), (0, lw.jsx)("nav", {
+       }), [gO]);
+       const pO = OO => {
+         if ("alerts" === OO.id && void 0 === OO.run) return (0, AO.jsx)(TT, {
+           action: OO
+         }, OO.id);
+         const DO = "friends" === OO.id || "more" === OO.id ? TO === OO.id : void 0;
+         return (0, AO.jsx)(cD, {
+           action: OO,
+           look: "nav",
+           expanded: DO,
+           selected: null === TO ? !0 === OO.current : !0 === DO
+         }, OO.id)
+       };
+       return (0, AO.jsxs)("nav", {
```

#### 221. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2006` → after: `L2150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2150) · [Before (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2006)

```diff
-         children: (0, lw.jsxs)("div", {
+         children: [void 0 !== zO && pO(zO), (0, AO.jsx)("div", {
```

#### 222. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2008` → after: `L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2152) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2008)

```diff
-           children: [(0, lw.jsx)("div", {
+           children: (0, AO.jsx)("div", {
```

#### 223. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2011-L2036` → after: `L2155-L2157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2155-L2157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2155-L2157) · [Before (L2011-L2036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2011-L2036)

```diff
-             children: Uw.map((ww => {
-               if ("alerts" === ww.id && void 0 === ww.run) return (0, lw.jsx)(bU, {
-                 action: ww
-               }, ww.id);
-               const Pw = "friends" === ww.id || "more" === ww.id ? Fw === ww.id : void 0;
-               return (0, lw.jsx)(xP, {
-                 action: ww,
-                 look: "nav",
-                 expanded: Pw,
-                 selected: null === Fw ? !0 === ww.current : !0 === Pw
-               }, ww.id)
-             }))
-           }), Qw.before && (0, lw.jsx)("span", {
-             className: "H12NavCue H12NavCueBefore",
-             "aria-hidden": !0,
-             children: (0, lw.jsx)(SP.b, {
- ... (10 more removed lines; see GitHub link above)
+             children: EO.map(pO)
+           })
+         })]
```

#### 224. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2057-L2058` → after: `L2178-L2179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2178-L2179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2178-L2179) · [Before (L2057-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2057-L2058)

```diff
-           } = (0, ZP.C)();
-           return null !== ww && (0, ZP.y)(ww)
+           } = (0, CD.z)();
+           return null !== OO && (0, CD.x)(OO)
```

#### 225. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2063-L2064` → after: `L2184-L2185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2184-L2185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2184-L2185) · [Before (L2063-L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2063-L2064)

```diff
-         } = (0, IU.b)(),
-         Kw = (0, lw.jsx)(rU.d, {
+         } = (0, OT.d)(),
+         QO = (0, AO.jsx)(nM.e, {
```

#### 226. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2106` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2227) · [Before (L2106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2106)

```diff
-                     glyph: (0, lw.jsx)(XP.d, {
+                     glyph: (0, AO.jsx)(DM.c, {
```

#### 227. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2115` → after: `L2236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2236) · [Before (L2115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2115)

```diff
-                       children: [(0, lw.jsx)(VP.M, {}), (0, lw.jsx)(SP.b, {
+                       children: [(0, AO.jsx)(GD.J, {}), (0, AO.jsx)(qD.b, {
```

#### 228. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2133` → after: `L2254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2254) · [Before (L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2133)

```diff
-                     glyph: (0, lw.jsx)(XU.b, {})
+                     glyph: (0, AO.jsx)(DT.d, {})
```

#### 229. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2141` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2262) · [Before (L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2141)

```diff
-                     run: qw.f
+                     run: iO.d
```

#### 230. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2196` → after: `L2316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2316) · [Before (L2196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2196)

```diff
-       } = null !== (FF = DF.slots) && void 0 !== FF ? FF : {},
+       } = null !== (uT = kT.slots) && void 0 !== uT ? uT : {},
```

#### 231. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2205` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2325) · [Before (L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2205)

```diff
-             } = (0, ZP.C)(), Pw = (0, vU.i)(), {
+             } = (0, CD.z)(), DO = (0, BM.h)(), {
```

#### 232. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2207` → after: `L2327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2327) · [Before (L2207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2207)

```diff
-             } = (0, pw.p)(["partySheetShown"]), Fw = (0, ow.f)();
+             } = (0, kO.n)(["partySheetShown"]), TO = (0, aO.k)();
```

#### 233. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2209` → after: `L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2329) · [Before (L2209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2209)

```diff
-               !ww || Pw || Uw || Fw || !0 !== nU.h.getItem(JU) && (nU.h.setItem(JU, !0), (0, TU.showInterestPopup)())
+               !OO || DO || MO || TO || !0 !== UM.g.getItem(bM) && (UM.g.setItem(bM, !0), (0, VM.showInterestPopup)())
```

#### 234. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2220` → after: `L2340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2340) · [Before (L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2220)

```diff
-     var oF = Uw(1330);
+     var gT = MO(1267);
```

#### 235. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2224` → after: `L2344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2344) · [Before (L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2224)

```diff
-       const Dw = oF.e["tablet" === (0, Aw.d)() ? "tablet" : "phone"],
+       const SO = gT.c["tablet" === (0, sO.b)() ? "tablet" : "phone"],
```

#### 236. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2240` → after: `L2360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2360) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2240)

```diff
-         ow = (null !== (Pw = ww[0]) && void 0 !== Pw ? Pw : []).reduce(((ww, Pw) => ww + Pw.thumbnails.length), 0);
+         kO = (null !== (DO = OO[0]) && void 0 !== DO ? DO : []).reduce(((OO, DO) => OO + DO.thumbnails.length), 0);
```

#### 237. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2243` → after: `L2363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2363) · [Before (L2243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2243)

```diff
-           leading: null !== (Uw = null === (Fw = jw.find((ww => null !== ww.leading))) || void 0 === Fw ? void 0 : Fw.leading) && void 0 !== Uw ? Uw : null,
+           leading: null !== (MO = null === (TO = IO.find((OO => null !== OO.leading))) || void 0 === TO ? void 0 : TO.leading) && void 0 !== MO ? MO : null,
```

#### 238. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2278-L2279` → after: `L2398-L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2398-L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2398-L2399) · [Before (L2278-L2279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2278-L2279)

```diff
-     var QF = Uw(448),
-       hF = Uw(4524);
+     var XT = MO(372),
+       pT = MO(4432);
```

#### 239. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2305` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2425) · [Before (L2305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2305)

```diff
-         children: [(0, lw.jsx)(XP.d, {
+         children: [(0, AO.jsx)(DM.c, {
```

#### 240. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2318` → after: `L2438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2438) · [Before (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2318)

```diff
-       vw(), ow.b.openPage(ww)
+       FO(), aO.i.openPage(OO)
```

#### 241. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2322` → after: `L2442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2442) · [Before (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2322)

```diff
-       vw(), ow.b.close()
+       FO(), aO.i.close()
```

#### 242. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2332` → after: `L2452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2452) · [Before (L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2332)

```diff
-           } = (0, WP.F)(), {
+           } = (0, KD.E)(), {
```

#### 243. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2334` → after: `L2454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2454) · [Before (L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2334)

```diff
-           } = (0, jw.t)(), Uw = (0, ow.f)(), Fw = (0, ow.n)(), Dw = Cw(), pw = (0, uw.useContext)(sF), Lw = mP(), {
+           } = (0, uO.s)(), MO = (0, aO.k)(), SO = (0, aO.t)(), HO = tO(), kO = (0, ED.h)(), QO = (0, IO.useContext)(sT), LO = WD(), {
```

#### 244. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2336` → after: `L2456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2456) · [Before (L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2336)

```diff
-           } = (0, IU.b)(), tw = eU(!0), ew = gF(), {
+           } = (0, OT.d)(), zO = xM(!0), EO = ZT(), {
```

#### 245. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2339` → after: `L2459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2459) · [Before (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2339)

```diff
-           } = ew, Ew = (0, hF.k)(), Zw = null === Ew ? "-" : (0, QF.O)((0, hF.e)(Ew)), gw = "/" === Pw, Ww = Uw || Dw, nw = ww => Fw === ww && !Dw, sw = qP({
+           } = EO, XO = (0, pT.j)(), pO = null === XO ? "-" : (0, XT.M)((0, pT.e)(XO)), wO = "/" === DO, CO = MO || HO, ZO = OO => SO === OO && !HO, KO = iD({
```

#### 246. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2343` → after: `L2463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2463) · [Before (L2343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2343)

```diff
-               AF(jP.p.SOCIAL)
+               RT(TO.s.SOCIAL)
```

#### 247. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2362-L2363` → after: `L2482-L2486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2482-L2486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2482-L2486) · [Before (L2362-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2362-L2363)

```diff
-                   badge: Qw ? Zw : void 0,
-                   badgeOnline: !0,
+                   badge: PO ? {
+                     text: pO,
+                     online: !0,
+                     icon: "user"
+                   } : void 0,
```

#### 248. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2370-L2371` → after: `L2493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2493) · [Before (L2370-L2371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2370-L2371)

```diff
-                   badge: null === tw || void 0 === tw ? void 0 : tw.text,
-                   badgeOnline: null === tw || void 0 === tw ? void 0 : tw.online,
+                   badge: zO,
```

#### 249. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2373` → after: `L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2495) · [Before (L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2373)

```diff
-                   current: nw(jP.p.SOCIAL)
+                   current: ZO(TO.s.SOCIAL)
```

#### 250. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2380` → after: `L2502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2502) · [Before (L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2380)

```diff
-                     children: [(0, lw.jsx)(VP.M, {}), (0, lw.jsx)(SP.b, {
+                     children: [(0, AO.jsx)(GD.J, {}), (0, AO.jsx)(qD.b, {
```

#### 251. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2384` → after: `L2506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2506) · [Before (L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2384)

```diff
-                   current: nw(jP.p.COSMETIC_SHOP),
+                   current: ZO(TO.s.COSMETIC_SHOP),
```

#### 252. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2400` → after: `L2522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2522) · [Before (L2400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2400)

```diff
-                   current: nw(jP.p.SETTINGS),
+                   current: ZO(TO.s.SETTINGS),
```

#### 253. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2402` → after: `L2524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2524) · [Before (L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2402)

```diff
-                     AF(jP.p.SETTINGS)
+                     RT(TO.s.SETTINGS)
```

#### 254. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2424` → after: `L2554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2554) · [Before (L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2424)

```diff
-             glyph: (0, lw.jsx)(rU.d, {
+             glyph: (0, AO.jsx)(nM.e, {
```

#### 255. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2430` → after: `L2560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2560) · [Before (L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2430)

```diff
-             current: nw(jP.p.CUSTOMISATION),
+             current: ZO(TO.s.CUSTOMISATION),
```

#### 256. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2432` → after: `L2562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2562) · [Before (L2432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2432)

```diff
-               AF(jP.p.CUSTOMISATION)
+               RT(TO.s.CUSTOMISATION)
```

#### 257. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2446` → after: `L2576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2576) · [Before (L2446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2446)

```diff
-             current: nw(jP.A),
+             current: ZO(TO.G),
```

#### 258. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2448` → after: `L2578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2578) · [Before (L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2448)

```diff
-               AF(jP.A)
+               RT(TO.G)
```

#### 259. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2452` → after: `L2582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2582) · [Before (L2452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2452)

```diff
-           return void 0 === hw ? aw : hw(aw)
+           return void 0 === xO ? UO : xO(UO)
```

#### 260. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2511` → after: `L2639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2639) · [Before (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2511)

```diff
-         } = (0, pw.p)(["menuCoversPage"]), Uw = gF(), {
+         } = (0, kO.n)(["menuCoversPage"]), MO = ZT(), {
```

#### 261. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2513` → after: `L2641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2641) · [Before (L2513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2513)

```diff
-         } = (0, jw.t)();
+         } = (0, uO.s)();
```

#### 262. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2631` → after: `L2759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2759) · [Before (L2631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2631)

```diff
-           vw(), ow.b.close(), "/" !== window.location.pathname && (0, PP.navigatePreserveSearch)("/")
+           FO(), aO.i.close(), "/" !== window.location.pathname && (0, ID.navigatePreserveSearch)("/")
```

#### 263. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2641` → after: `L2769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2769) · [Before (L2641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2641)

```diff
-       return (Pw ? xF : kF).flatMap((Pw => ww.filter((ww => ww.id === Pw)).map((ww => "alerts" === ww.id ? {
+       return (DO ? cT : rT).flatMap((DO => OO.filter((OO => OO.id === DO)).map((OO => "alerts" === OO.id ? {
```

#### 264. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2645` → after: `L2773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2773) · [Before (L2645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2645)

```diff
-           vw(), ow.b.close(), Jw(!0)
+           FO(), aO.i.close(), GO(!0)
```

#### 265. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2660` → after: `L2788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2788) · [Before (L2660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2660)

```diff
-       } = (0, pw.p)(["menuCoversPage"]);
+       } = (0, kO.n)(["menuCoversPage"]);
```

#### 266. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2668` → after: `L2796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2796) · [Before (L2668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2668)

```diff
-     var CF = Uw(4455);
+     var mT = MO(4373);
```

#### 267. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2678` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2806) · [Before (L2678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2678)

```diff
-         } = (0, WP.F)(), Pw = (0, gP.g)();
+         } = (0, KD.E)(), DO = (0, ZD.d)();
```

#### 268. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2680` → after: `L2808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2808) · [Before (L2680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2680)

```diff
-           children: [CF.i && (0, lw.jsx)("button", {
+           children: [mT.l && (0, AO.jsx)("button", {
```

#### 269. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2684` → after: `L2812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2812) · [Before (L2684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2684)

```diff
-               (0, CF.d)(ww, Pw)
+               (0, mT.g)(OO, DO)
```

#### 270. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2691` → after: `L2819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2819) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2691)

```diff
-               (0, CF.e)(ww)
+               (0, mT.j)(OO)
```

#### 271. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2750` → after: `L2878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2878) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2750)

```diff
-       } = (0, WP.F)(), Uw = {
+       } = (0, KD.E)(), MO = {
```

#### 272. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2756` → after: `L2884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2884) · [Before (L2756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2756)

```diff
-           vw(), Vw(), ow.b.close(), (0, CF.e)(Pw)
+           FO(), nO(), aO.i.close(), (0, mT.j)(DO)
```

#### 273. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2770-L2771` → after: `L2898-L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2898-L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2898-L2899) · [Before (L2770-L2771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2770-L2771)

```diff
-         } = (0, WP.F)(), Pw = (0, gP.g)();
-         return CF.i ? (0, lw.jsx)("button", {
+         } = (0, KD.E)(), DO = (0, ZD.d)();
+         return mT.l ? (0, AO.jsx)("button", {
```

#### 274. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2775` → after: `L2903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2903) · [Before (L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2775)

```diff
-             (0, CF.d)(ww, Pw)
+             (0, mT.g)(OO, DO)
```

#### 275. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2807` → after: `L2935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2935) · [Before (L2807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2807)

```diff
-       return "number" === typeof Pw ? Pw : 0
+       return "number" === typeof DO ? DO : 0
```

#### 276. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2822` → after: `L2950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR2950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L2950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L2950) · [Before (L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2822)

```diff
-             window.history.go(-(XF(ww) + ("number" === typeof Pw ? Pw : 0)))
+             window.history.go(-(DS(OO) + ("number" === typeof DO ? DO : 0)))
```

#### 277. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2877` → after: `L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3005) · [Before (L2877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2877)

```diff
-       ow.b.back()
+       aO.i.back()
```

#### 278. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2881` → after: `L3009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3009) · [Before (L2881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2881)

```diff
-       pw.d.set({
+       kO.e.set({
```

#### 279. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2891` → after: `L3019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3019) · [Before (L2891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2891)

```diff
-       } = (0, pw.p)(["menuStack", "searchOpen", "gameState"]), Fw = "inGame" !== Uw;
+       } = (0, kO.n)(["menuStack", "searchOpen", "gameState"]), TO = "inGame" !== MO;
```

#### 280. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2932` → after: `L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3060) · [Before (L2932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2932)

```diff
-         pw.d.set({
+         kO.e.set({
```

#### 281. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2938` → after: `L3066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3066) · [Before (L2938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2938)

```diff
-       (0, Xw.b)() && Lw.b && Promise.all([Uw.e(156), Uw.e(104), Uw.e(159), Uw.e(292), Uw.e(148), Uw.e(197), Uw.e(290), Uw.e(111), Uw.e(196), Uw.e(302), Uw.e(289), Uw.e(285), Uw.e(213)]).then((() => Uw(38246))).then((ww => ww.preloadAchievementsBody())).then((() => (0, wP.f)(Nw.cb … [truncated]
+       (0, MD.e)() && Promise.all([MO.e(105), MO.e(158), MO.e(161), MO.e(296), MO.e(152), MO.e(227), MO.e(113), MO.e(294), MO.e(111), MO.e(205), MO.e(306), MO.e(186), MO.e(292), MO.e(258)]).then((() => MO(38698))).then((OO => OO.preloadAchievementsBody())).then((() => (0, HD.g)(TD … [truncated]
```

#### 282. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2961` → after: `L3089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3089) · [Before (L2961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2961)

```diff
-       return "number" === typeof Uw ? Uw : 0
+       return "number" === typeof MO ? MO : 0
```

#### 283. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2976` → after: `L3104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3104) · [Before (L2976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2976)

```diff
-         pw.d.set({
+         kO.e.set({
```

#### 284. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2978` → after: `L3106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3106) · [Before (L2978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2978)

```diff
-         }), Vw(), vw(), ow.b.close(), ww || setTimeout((() => {
+         }), nO(), FO(), aO.i.close(), OO || setTimeout((() => {
```

#### 285. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2980` → after: `L3108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3108) · [Before (L2980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2980)

```diff
-           const ww = "/" === window.location.pathname ? Pw : eD();
+           const OO = "/" === window.location.pathname ? DO : xS();
```

#### 286. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L2991` → after: `L3119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3119) · [Before (L2991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L2991)

```diff
-           } else "/" !== window.location.pathname && pw.d.get("router").navigate({
+           } else "/" !== window.location.pathname && kO.e.get("router").navigate({
```

#### 287. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3004-L3005` → after: `L3132-L3146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3132-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3132-L3146) · [Before (L3004-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3004-L3005)

```diff
-     var ED = Uw(2059),
-       ZD = Uw(1409);
+     var wS = MO(2037);
+     const CS = ["home", "settings"],
+       ZS = ["search", "socials"];
+ 
+     function KS() {
+       const {
+         searchOpen: OO
+       } = (0, kO.n)(["searchOpen"]);
+       (0, IO.useLayoutEffect)((() => {
+         const DO = document.documentElement.classList;
+         return DO.toggle("H31SearchOpen", OO), () => {
+           DO.remove("H31SearchOpen")
+         }
+       }), [OO])
+     }
```

#### 288. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3013` → after: `L3154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3154) · [Before (L3013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3013)

```diff
-       } = (0, WP.F)(), {
+       } = (0, KD.E)(), {
```

#### 289. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3015` → after: `L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3156) · [Before (L3015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3015)

```diff
-       } = (0, jw.t)(), {
+       } = (0, uO.s)(), {
```

#### 290. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3018-L3024` → after: `L3159-L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3159-L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3159-L3162) · [Before (L3018-L3024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3018-L3024)

```diff
-       } = (0, pw.p)(["menuCoversPage", "searchOpen"]), Lw = !Dw && !ow && WF(Fw, Pw);
-       return (0, uw.useLayoutEffect)((() => {
-         const ww = document.documentElement.classList;
-         return ww.toggle("H31SearchBoxShown", Lw), ww.toggle("H31SearchOpen", ow), () => {
-           ww.remove("H31SearchBoxShown", "H31SearchOpen")
-         }
-       }), [Lw, ow]), Lw ? (0, lw.jsxs)("button", {
+       } = (0, kO.n)(["menuCoversPage", "searchOpen"]), aO = !SO && !HO && KT(TO, DO);
+       return KS(), (0, IO.useLayoutEffect)((() => (document.documentElement.classList.toggle("H31SearchBoxShown", aO), () => {
+         document.documentElement.classList.remove("H31SearchBoxShown")
+       })), [aO]), aO ? (0, AO.jsxs)("button", {
```

#### 291. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3028` → after: `L3166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3166) · [Before (L3028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3028)

```diff
-           pw.d.set({
+           kO.e.set({
```

#### 292. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3045` → after: `L3183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3183) · [Before (L3045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3045)

```diff
-         const Pw = TF(ww).filter((ww => "search" !== ww.id)).map((ww => {
+         const DO = VT(OO).map((OO => {
```

#### 293. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3049` → after: `L3187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3187) · [Before (L3049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3049)

```diff
-             return "shop" === ww.id || void 0 === Pw ? ww : {
+             return "shop" === OO.id || void 0 === DO ? OO : {
```

#### 294. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3052-L3053` → after: `L3190-L3191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3190-L3191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3190-L3191) · [Before (L3052-L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3052-L3053)

```diff
-                 (0, ZD.i)(ow.b.stack(), jP.p.COSMETIC_SHOP) && (0, ED.h)(window.location.pathname) ? function(ww) {
-                   ow.b.closePage(jP.p.COSMETIC_SHOP);
+                 (0, QO.i)(aO.i.stack(), TO.s.COSMETIC_SHOP) && (0, wS.j)(window.location.pathname) ? function(OO) {
+                   aO.i.closePage(TO.s.COSMETIC_SHOP);
```

#### 295. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3056` → after: `L3194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3194) · [Before (L3056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3056)

```diff
-                     Pw++, (0, ED.h)(window.location.pathname) && Pw < 60 ? requestAnimationFrame(Uw) : (Pw >= 60 && console.warn("H31: the Store's URL stayed after it closed"), requestAnimationFrame(ww))
+                     DO++, (0, wS.j)(window.location.pathname) && DO < 60 ? requestAnimationFrame(MO) : (DO >= 60 && console.warn("H31: the Store's URL stayed after it closed"), requestAnimationFrame(OO))
```

#### 296. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3063-L3066` → after: `L3201-L3204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3201-L3204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3201-L3204) · [Before (L3063-L3066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3063-L3066)

```diff
-           Uw = Pw.find((ww => "settings" === ww.id)),
-           Fw = Pw.filter((ww => ww !== Uw)),
-           Dw = Fw.findIndex((ww => "alerts" === ww.id));
-         return void 0 === Uw || -1 === Dw ? Fw : [...Fw.slice(0, Dw + 1), Uw, ...Fw.slice(Dw + 1)]
+           MO = OO => OO.flatMap((OO => DO.filter((DO => DO.id === OO)))),
+           SO = MO(CS),
+           HO = MO(ZS);
+         return [...SO, ...DO.filter((OO => !SO.includes(OO) && !HO.includes(OO))), ...HO]
```

#### 297. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3069-L3071` → after: `L3207-L3209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3207-L3209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3207-L3209) · [Before (L3069-L3071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3069-L3071)

```diff
-         const ww = (0, ow.n)(),
-           Pw = (0, Qw.k)(ew.k);
-         return ww === jP.p.CUSTOMISATION || ww === jP.p.SETTINGS && !Pw
+         const OO = (0, aO.t)(),
+           DO = (0, PO.r)(xO.k);
+         return OO === TO.s.CUSTOMISATION || OO === TO.s.SETTINGS && !DO
```

#### 298. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3090-L3091` → after: `L3228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3228) · [Before (L3090-L3091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3090-L3091)

```diff
-         anchor: "on",
-         flush: !0
+         anchor: "on"
```

#### 299. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3165` → after: `L3244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3244) · [Before (L3165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3165)

```diff
-             return (0, lw.jsxs)(lw.Fragment, {
+             return KS(), (0, AO.jsxs)(AO.Fragment, {
```

#### 300. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3169-L3171` → after: `L3248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3248) · [Before (L3169-L3171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3169-L3171)

```diff
-               }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(AD, {
-                 options: WD
-               })]
+               }), (0, AO.jsx)(uS, {})]
```

#### 301. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3183` → after: `L3261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3261) · [Before (L3183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3183)

```diff
-         const ww = (0, ow.n)() === jP.p.COSMETIC_SHOP,
+         const OO = (0, aO.t)() === TO.s.COSMETIC_SHOP,
```

#### 302. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3193` → after: `L3271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3271) · [Before (L3193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3193)

```diff
-           return Dw.observe(null !== (Pw = document.querySelector(".EverythingMenuContainer")) && void 0 !== Pw ? Pw : document.body, {
+           return SO.observe(null !== (DO = document.querySelector(".EverythingMenuContainer")) && void 0 !== DO ? DO : document.body, {
```

#### 303. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3207` → after: `L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3285) · [Before (L3207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3207)

```diff
-       }), [ww]), null === ww ? null : (0, Hw.createPortal)((0, lw.jsx)(sD.c, {
+       }), [OO]), null === OO ? null : (0, yO.createPortal)((0, AO.jsx)(eS.d, {
```

#### 304. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3214-L3229` → after: `L3292-L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3292-L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3292-L3296) · [Before (L3214-L3229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3214-L3229)

```diff
-         ...lD,
-         slots: {
-           ...lD.slots,
-           Home: function(ww) {
-             return (0, lw.jsxs)(lw.Fragment, {
-               children: [(0, lw.jsx)(RF, {
-                 ...ww,
-                 options: dD
-               }), (0, lw.jsx)(FD, {}), (0, lw.jsx)(AD, {
-                 options: dD
-               }), (0, lw.jsx)(HD, {})]
-             })
-           }
-         },
-         pageNav: function() {
-           return (0, lw.jsxs)(lw.Fragment, {
+       ...RS,
+       slots: {
+         ...RS.slots,
+         Home: function(OO) {
+           return KS(), (0, AO.jsxs)(AO.Fragment, {
```

#### 305. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3234-L3241` → after: `L3302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3302) · [Before (L3234-L3241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3234-L3241)

```diff
-         },
-         ads: {
-           anchor: "on",
-           flush: !0,
-           everyPage: !0
-         },
-         blockPassTargetClearOfFinal: !0,
-         tabbedMenusInBar: !0
+         }
```

#### 306. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3243-L3246` → after: `L3304-L3355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3304-L3355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3304-L3355) · [Before (L3243-L3246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3243-L3246)

```diff
-       MD = {
-         full: 2 / 3,
-         square: 1
-       };
+       pageNav: function() {
+         return KS(), (0, AO.jsxs)(AO.Fragment, {
+           children: [(0, AO.jsx)(oT, {
+             options: jS
+           }), (0, AO.jsx)(uS, {}), (0, AO.jsx)(eO, {})]
+         })
+       },
+       ads: {
+         anchor: "on",
+         everyPage: !0
+       },
+       blockPassTargetClearOfFinal: !0,
+       tabbedMenusInBar: !0
+     };
+ 
+     function YS(OO) {
+ ... (36 more added lines; see GitHub link above)
```

#### 307. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3251` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3360) · [Before (L3251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3251)

```diff
-           for (const [ww, Dw] of Object.entries(Fw)) Pw.setProperty(`--home-tile-target-${Uw}-${ww}`, `${Dw.tileWidth}px`), Pw.setProperty(`--home-tile-height-per-width-${Uw}-${ww}`, String(MD[Dw.shape]));
+           for (const [OO, SO] of Object.entries(TO)) DO.setProperty(`--home-tile-target-${MO}-${OO}`, `${SO.tileWidth}px`), DO.setProperty(`--home-tile-height-per-width-${MO}-${OO}`, String(WS[SO.shape]));
```

#### 308. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3280` → after: `L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3389) · [Before (L3280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3280)

```diff
-             return (0, lw.jsxs)(lw.Fragment, {
+             return KS(), (0, AO.jsxs)(AO.Fragment, {
```

#### 309. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3285-L3286` → after: `L3394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3394) · [Before (L3285-L3286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3285-L3286)

```diff
-                 options: dD,
-                 balance: !0
+                 options: jS
```

#### 310. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3294` → after: `L3403-L3409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3403-L3409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3403-L3409) · [Before (L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3294)

```diff
-         backOnGameAndCreatePages: !0
+         backOnGameAndCreatePages: !0,
+         pageTitles: {
+           [TO.s.SOCIAL]: "socialBar:friends",
+           [TO.s.CUSTOMISATION]: "general:player",
+           party: "socialBar:party",
+           [TO.s.SETTINGS]: "general:settings"
+         }
```

#### 311. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3298` → after: `L3413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3413) · [Before (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3298)

```diff
-   38056: (ww, Pw, Uw) => {
+   13104: (OO, DO, MO) => {
```

#### 312. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3300-L3301` → after: `L3415-L3416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3415-L3416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3415-L3416) · [Before (L3300-L3301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3300-L3301)

```diff
-       c: () => Dw,
-       d: () => Fw
+       b: () => SO,
+       f: () => TO
```

#### 313. `bundles/bloxd.io/chunks/js/homeDesign.js` (Changed code · before: `L3306` → after: `L3421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54ccR3421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-3c7a2404b08378555decd3c7165061cf564b21e2e9b3d5a9c88c062bf39b54cc) · [After (L3421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesign.js#L3421) · [Before (L3306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesign.js#L3306)

```diff
-   38013: () => {}
+   38475: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/homeDesignFoundation.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/homeDesignFoundation.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9f234c02f7f01cb2f2a8ceb4610345173cf6df2ccc25c80ad2056c8057e4e1e6)

#### 1. `bundles/bloxd.io/chunks/js/homeDesignFoundation.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9f234c02f7f01cb2f2a8ceb4610345173cf6df2ccc25c80ad2056c8057e4e1e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9f234c02f7f01cb2f2a8ceb4610345173cf6df2ccc25c80ad2056c8057e4e1e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesignFoundation.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesignFoundation.js#L4)

```diff
-   38004: (ww, Pw, Uw) => {
+   38459: (OO, DO, MO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/homeDesignFoundation.js` (Changed code · before: `L22-L23` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9f234c02f7f01cb2f2a8ceb4610345173cf6df2ccc25c80ad2056c8057e4e1e6R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-9f234c02f7f01cb2f2a8ceb4610345173cf6df2ccc25c80ad2056c8057e4e1e6) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/homeDesignFoundation.js#L21) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/homeDesignFoundation.js#L22-L23)

```diff
-       const Dw = document.documentElement.classList;
-       Dw.add("HomeDesign", `HomeDesign-${ww}`, "phone" === Pw ? "HomeDevicePhone" : "HomeDeviceTablet"), Dw.toggle("HomeDesignNewMenus", Fw.b), jw(Uw)
+       document.documentElement.classList.add("HomeDesign", `HomeDesign-${OO}`, "phone" === DO ? "HomeDevicePhone" : "HomeDeviceTablet"), HO(MO)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-brands.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/icons-brands.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621)

#### 1. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L4)

```diff
-   11440: (ww, Pw) => {
+   11884: (OO, DO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L9)

```diff
-     Pw.d = {
+     DO.b = {
```

#### 3. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L13)

```diff
-     }, Pw.h = Pw.d
+     }, DO.f = DO.b
```

#### 4. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L15)

```diff
-   11444: (ww, Pw) => {
+   11888: (OO, DO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L20)

```diff
-     Pw.e = {
+     DO.b = {
```

#### 6. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L24)

```diff
-     }, Pw.g = Pw.e
+     }, DO.e = DO.b
```

#### 7. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L26)

```diff
-   11453: (ww, Pw) => {
+   11893: (OO, DO) => {
```

#### 8. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L31)

```diff
-     Pw.e = {
+     DO.c = {
```

#### 9. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L35` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L35) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L35)

```diff
-     }, Pw.f = Pw.e
+     }, DO.f = DO.c
```

#### 10. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L37` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L37) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L37)

```diff
-   11456: (ww, Pw) => {
+   11897: (OO, DO) => {
```

#### 11. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L48-L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L92) · [Before (L48-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L48-L92)

```diff
-   11465: (ww, Pw) => {
-     var Uw = "instagram",
-       Fw = [],
-       Dw = "f16d",
-       uw = "M224.3 141a115 115 0 1 0 -.6 230 115 115 0 1 0 .6-230zm-.6 40.4a74.6 74.6 0 1 1 .6 149.2 74.6 74.6 0 1 1 -.6-149.2zm93.4-45.1a26.8 26.8 0 1 1 53.6 0 26.8 26.8 0 1 1 -53.6 0zm129.7 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-3 … [truncated]
-     Pw.d = {
-       prefix: "fab",
-       iconName: Uw,
-       icon: [448, 512, Fw, Dw, uw]
-     }, Pw.h = Pw.d
-   },
-   11471: (ww, Pw) => {
-     var Uw = "reddit-alien",
-       Fw = [],
-       Dw = "f281",
-       uw = "M373 138.6c-25.2 0-46.3-17.5-51.9-41-30.6 4.3-54.2 30.7-54.2 62.4l0 .2c47.4 1.8 90.6 15.1 124.9 36.3 12.6-9.7 28.4-15.5 45.5-15.5 41.3 0 74.7 33.4 74.7 74.7 0 29.8-17.4 55.5-42.7 67.5-2.4 86.8-97 156.6-213.2 156.6S45.5 410.1 43 323.4c-25.4-11.9-43-37.7-43-67.7 0-41.3  … [truncated]
- ... (29 more removed lines; see GitHub link above)
+   11925: (OO, DO) => {
```

#### 12. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L101)

```diff
-     }, Pw.g = Pw.d
+     }, DO.e = DO.d
```

#### 13. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L103` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L103) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L103)

```diff
-   11493: (ww, Pw) => {
+   11927: (OO, DO) => {
```

#### 14. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L108)

```diff
-     Pw.b = {
+     DO.e = {
```

#### 15. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L112)

```diff
-     }, Pw.e = Pw.b
+     }, DO.h = DO.e
```

#### 16. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L114` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L114) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L114)

```diff
-   11502: (ww, Pw) => {
+   11930: (OO, DO) => {
```

#### 17. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L119)

```diff
-     Pw.e = {
+     DO.c = {
```

#### 18. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L123)

```diff
-     }, Pw.g = Pw.e
+     }, DO.e = DO.c
```

#### 19. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L125` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L125) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L125)

```diff
-   11432: (ww, Pw, Uw) => {
+   11877: (OO, DO, MO) => {
```

#### 20. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L129-L139` → after: `L129-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L129-L139) · [Before (L129-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L129-L139)

```diff
-     var Fw = Uw(11440),
-       Dw = Uw(11444),
-       uw = Uw(11453),
-       jw = Uw(11456),
-       pw = Uw(11465),
-       ow = Uw(11471),
-       Lw = Uw(11479),
-       Kw = Uw(11483),
-       tw = Uw(11488),
-       ew = Uw(11493),
-       Qw = Uw(11502);
+     var TO = MO(11884),
+       SO = MO(11888),
+       HO = MO(11893),
+       IO = MO(11897),
+       uO = MO(11905),
+       kO = MO(11909),
+       aO = MO(11918),
+       QO = MO(11922),
+       LO = MO(11925),
+       gO = MO(11927),
+       zO = MO(11930);
```

#### 21. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L141-L142` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L141-L142) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L141-L142)

```diff
-       apple: Fw.h,
-       chrome: Dw.g,
+       apple: TO.f,
+       chrome: SO.e,
```

#### 22. `bundles/bloxd.io/chunks/js/icons-brands.js` (Changed code · before: `L144-L151` → after: `L144-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-00ce0ea0f8395dbba5e8d1ea850f792e7b40e5979a3cf8551818dba23759f621) · [After (L144-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-brands.js#L144-L151) · [Before (L144-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-brands.js#L144-L151)

```diff
-       "google-play": jw.g,
-       instagram: pw.h,
-       "reddit-alien": ow.g,
-       tiktok: Lw.e,
-       twitch: Kw.h,
-       windows: tw.g,
-       "x-twitter": ew.e,
-       youtube: Qw.g
+       "google-play": IO.d,
+       instagram: uO.d,
+       "reddit-alien": kO.d,
+       tiktok: aO.d,
+       twitch: QO.g,
+       windows: LO.e,
+       "x-twitter": gO.h,
+       youtube: zO.e
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-duotone.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/icons-duotone.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd)

#### 1. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L4)

```diff
-   11414: (ww, Pw) => {
+   11869: (OO, DO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L9)

```diff
-     Pw.c = {
+     DO.e = {
```

#### 3. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L13)

```diff
-     }, Pw.d = Pw.c
+     }, DO.g = DO.e
```

#### 4. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L15)

```diff
-   11423: (ww, Pw) => {
+   11875: (OO, DO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L26)

```diff
-   11406: (ww, Pw, Uw) => {
+   11865: (OO, DO, MO) => {
```

#### 6. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L30-L31)

```diff
-     var Fw = Uw(11414),
-       Dw = Uw(11423);
+     var TO = MO(11869),
+       SO = MO(11875);
```

#### 7. `bundles/bloxd.io/chunks/js/icons-duotone.js` (Changed code · before: `L33` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bdR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-30673dc02508331beb4aa43b52ab19dc9fbaa8e7863c87c1d5ba24ca014518bd) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-duotone.js#L33) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-duotone.js#L33)

```diff
-       "hat-santa": Fw.d,
+       "hat-santa": TO.g,
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/icons-regular.js` (awn0ps.888c7eee → kq0h7.48001e13)

- **File**: `bundles/bloxd.io/chunks/js/icons-regular.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8)

#### 1. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-regular.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-regular.js#L4)

```diff
-   11379: (ww, Pw) => {
+   11834: (OO, DO) => {
```

#### 2. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-regular.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-regular.js#L9)

```diff
-     Pw.b = {
+     DO.e = {
```

#### 3. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-regular.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-regular.js#L13)

```diff
-     }, Pw.c = Pw.b
+     }, DO.g = DO.e
```

#### 4. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L15` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-regular.js#L15) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-regular.js#L15)

```diff
-   11382: (ww, Pw) => {
+   11838: (OO, DO) => {
```

#### 5. `bundles/bloxd.io/chunks/js/icons-regular.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/63d95aa3031d1ea462ede15f88b13e352efd8c1b...build/bloxd.io/kq0h7.48001e13#diff-e0b5369e6f50db924b436de1ae9f2184a08f1a9013d1e82a4ff5ffbc8aedcbe8) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/kq0h7.48001e13/bundles/bloxd.io/chunks/js/icons-regular.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/63d95aa3031d1ea462ede15f88b13e352efd8c1b/bundles/bloxd.io/chunks/js/icons-regular.js#L20)

```diff
-     Pw.b = {
+     DO.e = {
```
