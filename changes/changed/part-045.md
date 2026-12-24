# Changed — Bundle Modifications Report (Part 045 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `45 / 84` (**446** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 044](part-044.md) · [Part 046 →](part-046.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (854 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 624. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6638-L6639` → after: `L6645-L6646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6645-L6646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6645-L6646) · [Before (L6638-L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6638-L6639)

```diff
-         let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fV.d;
-         this.readGamepads = VV, this.requireTrustedPads = GV, this.nativeReader = FV, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, thi … [truncated]
+         let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mi.e;
+         this.readGamepads = ii, this.requireTrustedPads = ui, this.nativeReader = Ui, this.running = !1, this.listening = !1, this.rafId = 0, this.lastTimestampMs = 0, this.activeInfo = null, this.slots = [], this.trustedIndices = new Set, this.warnedNonStandardIds = new Set, thi … [truncated]
```

#### 625. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6643` → after: `L6650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6650) · [Before (L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6643)

```diff
-         }, this.PX = VV => {
+         }, this.xS = ii => {
```

#### 626. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6650` → after: `L6657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6657) · [Before (L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6650)

```diff
-             this.anyPadConnected && (this.rafId = requestAnimationFrame(this.PX))
+             this.anyPadConnected && (this.rafId = requestAnimationFrame(this.xS))
```

#### 627. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6688` → after: `L6695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6695) · [Before (L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6688)

```diff
-         return GV && GV.id === this.activeInfo.id ? VV : null
+         return ui && ui.id === this.activeInfo.id ? ii : null
```

#### 628. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6714-L6715` → after: `L6721-L6722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6721-L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6721-L6722) · [Before (L6714-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6714-L6715)

```diff
-             leftRest: new lV.e,
-             rightRest: new lV.e
+             leftRest: new Wi.c,
+             rightRest: new Wi.c
```

#### 629. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6720-L6721` → after: `L6727-L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6727-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6727-L6728) · [Before (L6720-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6720-L6721)

```diff
-             gV = null === iV.lastPollMs ? 0 : Math.min(Math.max(0, VV - iV.lastPollMs), lV.h);
-           iV.lastPollMs = VV, iV.leftInBandMs = Math.hypot(dV.x, dV.y) < MV ? null === iV.leftInBandMs ? 0 : iV.leftInBandMs + gV : null, iV.rightInBandMs = Math.hypot(RV.x, RV.y) < MV ? null === iV.rightInBandMs ? 0 : iV.rightInBandMs + gV : null, !iV.leftSettled && null !== iV. … [truncated]
+             zi = null === Ri.lastPollMs ? 0 : Math.min(Math.max(0, ii - Ri.lastPollMs), Wi.e);
+           Ri.lastPollMs = ii, Ri.leftInBandMs = Math.hypot(vi.x, vi.y) < Pi ? null === Ri.leftInBandMs ? 0 : Ri.leftInBandMs + zi : null, Ri.rightInBandMs = Math.hypot(Xi.x, Xi.y) < Pi ? null === Ri.rightInBandMs ? 0 : Ri.rightInBandMs + zi : null, !Ri.leftSettled && null !== Ri. … [truncated]
```

#### 630. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6723` → after: `L6730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6730) · [Before (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6723)

```diff
-             oV = (0, kV.q)(YV, iV.held),
+             si = (0, ei.x)(Yi, Ri.held),
```

#### 631. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6742` → after: `L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6749) · [Before (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6742)

```diff
-         const eV = null !== (FV = null === (iV = KV) || void 0 === iV ? void 0 : iV.slot.held) && void 0 !== FV ? FV : [],
+         const Qi = null !== (Ui = null === (Ri = li) || void 0 === Ri ? void 0 : Ri.slot.held) && void 0 !== Ui ? Ui : [],
```

#### 632. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6756` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6763) · [Before (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6756)

```diff
-           const fV = (0, kV.x)(GV);
+           const mi = (0, ei.D)(ui);
```

#### 633. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6763` → after: `L6770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6770) · [Before (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6763)

```diff
-         return GV && (0, IV.i)(GV) ? (0, dV.e)(GV) : GV
+         return ui && (0, Ii.f)(ui) ? (0, vi.b)(ui) : ui
```

#### 634. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6774` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6781) · [Before (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6774)

```diff
-         if ((0, KV.k)(VV.id)) return !1;
+         if ((0, li.n)(ii.id)) return !1;
```

#### 635. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6776` → after: `L6783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6783) · [Before (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6776)

```diff
-         return (0, KV.e)(VV, this.androidChromium) ? GV : (this.warnedNonStandardIds.has(VV.id) || (this.warnedNonStandardIds.add(VV.id), console.warn(`Controller "${VV.id}" has no standard button mapping, so it is ignored.`)), GV && (0, yV.c)(VV), !1)
+         return (0, li.b)(ii, this.androidChromium) ? ui : (this.warnedNonStandardIds.has(ii.id) || (this.warnedNonStandardIds.add(ii.id), console.warn(`Controller "${ii.id}" has no standard button mapping, so it is ignored.`)), ui && (0, Gi.d)(ii), !1)
```

#### 636. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6782` → after: `L6789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6789) · [Before (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6782)

```diff
-           family: (0, iV.d)(VV.id, VV.vendorName)
+           family: (0, Ri.b)(ii.id, ii.vendorName)
```

#### 637. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6794` → after: `L6801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6801) · [Before (L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6794)

```diff
-         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.PX))
+         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.xS))
```

#### 638. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6799` → after: `L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6806) · [Before (L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6799)

```diff
-   12764: (VV, GV, FV) => {
+   13115: (ii, ui, Ui) => {
```

#### 639. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6801` → after: `L6808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6808) · [Before (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6801)

```diff
-       c: () => kV
+       e: () => ei
```

#### 640. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6818` → after: `L6825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6825) · [Before (L6818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6818)

```diff
-   12863: (VV, GV, FV) => {
+   13227: (ii, ui, Ui) => {
```

#### 641. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6820-L6821` → after: `L6827-L6828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6827-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6827-L6828) · [Before (L6820-L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6820-L6821)

```diff
-       d: () => fV,
-       g: () => KV
+       b: () => mi,
+       e: () => li
```

#### 642. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6823-L6824` → after: `L6830-L6831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6830-L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6830-L6831) · [Before (L6823-L6824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6823-L6824)

```diff
-     var kV = FV(27),
-       iV = FV(12854);
+     var ei = Ui(31),
+       Ri = Ui(13219);
```

#### 643. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6828` → after: `L6835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6835) · [Before (L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6828)

```diff
-         VV !== lV && (lV = VV, kV.i.wX(iV.i, lV))
+         ii !== Wi && (Wi = ii, ei.h.dS(Ri.k, Wi))
```

#### 644. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6831` → after: `L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6838) · [Before (L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6831)

```diff
-   12856: (VV, GV, FV) => {
+   13223: (ii, ui, Ui) => {
```

#### 645. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6833-L6834` → after: `L6840-L6841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6840-L6841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6840-L6841) · [Before (L6833-L6834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6833-L6834)

```diff
-       b: () => KV,
-       c: () => yV
+       d: () => li,
+       e: () => Gi
```

#### 646. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6836-L6837` → after: `L6843-L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6843-L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6843-L6844) · [Before (L6836-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6836-L6837)

```diff
-     var kV = FV(27),
-       iV = FV(12854);
+     var ei = Ui(31),
+       Ri = Ui(13219);
```

#### 647. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6845` → after: `L6852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6852) · [Before (L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6845)

```diff
-         }, kV.i.wX(iV.m, lV))
+         }, ei.h.dS(Ri.m, Wi))
```

#### 648. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6848` → after: `L6855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6855) · [Before (L6848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6848)

```diff
-   12868: (VV, GV, FV) => {
+   13235: (ii, ui, Ui) => {
```

#### 649. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6853-L6854` → after: `L6860-L6861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6860-L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6860-L6861) · [Before (L6853-L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6853-L6854)

```diff
-     var kV = FV(27),
-       iV = FV(12854);
+     var ei = Ui(31),
+       Ri = Ui(13219);
```

#### 650. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6858` → after: `L6865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6865) · [Before (L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6858)

```diff
-         VV !== lV && (lV = VV, kV.i.wX(iV.o, lV))
+         ii !== Wi && (Wi = ii, ei.h.dS(Ri.o, Wi))
```

#### 651. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6861` → after: `L6868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6868) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6861)

```diff
-   12973: (VV, GV, FV) => {
+   13352: (ii, ui, Ui) => {
```

#### 652. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6863-L6864` → after: `L6870-L6871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6870-L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6870-L6871) · [Before (L6863-L6864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6863-L6864)

```diff
-       b: () => fV,
-       d: () => KV
+       e: () => mi,
+       i: () => li
```

#### 653. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6866-L6867` → after: `L6873-L6874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6873-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6873-L6874) · [Before (L6866-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6866-L6867)

```diff
-     var kV = FV(27),
-       iV = FV(12854);
+     var ei = Ui(31),
+       Ri = Ui(13219);
```

#### 654. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6871` → after: `L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6878) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6871)

```diff
-         VV !== lV && (lV = VV, kV.i.wX(iV.s, lV))
+         ii !== Wi && (Wi = ii, ei.h.dS(Ri.q, Wi))
```

#### 655. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6874` → after: `L6881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6881) · [Before (L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6874)

```diff
-   12796: (VV, GV, FV) => {
+   13164: (ii, ui, Ui) => {
```

#### 656. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6876` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6883) · [Before (L6876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6876)

```diff
-       e: () => kV
+       c: () => ei
```

#### 657. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6893` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6900) · [Before (L6893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6893)

```diff
-   12306: (VV, GV, FV) => {
+   12643: (ii, ui, Ui) => {
```

#### 658. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6896` → after: `L6903-L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6903-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6903-L6904) · [Before (L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6896)

```diff
-       f: () => MV,
+       e: () => Pi,
+       h: () => li,
```

#### 659. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6898-L6899` → after: `L6906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6906) · [Before (L6898-L6899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6898-L6899)

```diff
-       k: () => wV,
-       o: () => YV
+       k: () => Yi
```

#### 660. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6901-L6903` → after: `L6908-L6910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6908-L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6908-L6910) · [Before (L6901-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6901-L6903)

```diff
-     var kV = FV(36),
-       iV = FV(12268),
-       lV = FV(12225);
+     var ei = Ui(45),
+       Ri = Ui(12600),
+       Wi = Ui(12562);
```

#### 661. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6906` → after: `L6913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6913) · [Before (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6906)

```diff
-           return FV(12309)
+           return Ui(12652)
```

#### 662. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6911` → after: `L6918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6918) · [Before (L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6911)

```diff
-       KV = [...lV.X, "LeftStick", "RightStick"],
+       li = [...Wi.fb, "LeftStick", "RightStick"],
```

#### 663. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6933` → after: `L6940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6940) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6933)

```diff
-         return null !== (FV = null === (kV = dV[IV[VV]]) || void 0 === kV ? void 0 : kV[GV]) && void 0 !== FV ? FV : 1
+         return null !== (Ui = null === (ei = vi[Ii[ii]]) || void 0 === ei ? void 0 : ei[ui]) && void 0 !== Ui ? Ui : 1
```

#### 664. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6936` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6943) · [Before (L6936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6936)

```diff
-         const FV = `./${IV[VV]}/${GV}.svg`;
+         const Ui = `./${Ii[ii]}/${ui}.svg`;
```

#### 665. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6957` → after: `L6964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6964) · [Before (L6957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6957)

```diff
-         VV !== gV && (gV = VV, kV.j.setItem(eV, VV), RV(VV))
+         ii !== zi && (zi = ii, ei.i.setItem(Qi, ii), Xi(ii))
```

#### 666. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6960-L6961` → after: `L6967-L6968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6967-L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6967-L6968) · [Before (L6960-L6961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6960-L6961)

```diff
-         const VV = kV.j.getItem(eV);
-         (0, iV.g)(VV) && VV !== gV && (gV = VV, RV(VV))
+         const ii = ei.i.getItem(Qi);
+         (0, Ri.f)(ii) && ii !== zi && (zi = ii, Xi(ii))
```

#### 667. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6964` → after: `L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6971) · [Before (L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6964)

```diff
-   12999: (VV, GV, FV) => {
+   13374: (ii, ui, Ui) => {
```

#### 668. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6966-L6967` → after: `L6973-L6974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6973-L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6973-L6974) · [Before (L6966-L6967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6966-L6967)

```diff
-       d: () => rV,
-       g: () => ZV
+       b: () => ci,
+       c: () => oi
```

#### 669. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6969-L6975` → after: `L6976-L6982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6976-L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L6976-L6982) · [Before (L6969-L6975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L6969-L6975)

```diff
-     var kV = FV(76),
-       iV = FV(27),
-       lV = FV(1966),
-       fV = FV(12250),
-       KV = FV(12218),
-       yV = FV(12288),
-       IV = FV(12265);
+     var ei = Ui(80),
+       Ri = Ui(31),
+       Wi = Ui(1928),
+       mi = Ui(12587),
+       li = Ui(12553),
+       Gi = Ui(12619),
+       Ii = Ui(12595);
```

#### 670. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7000` → after: `L7007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7007) · [Before (L7000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7000)

```diff
-         return 0 === GV ? dV : LV(VV, 1 / GV)
+         return 0 === ui ? vi : Di(ii, 1 / ui)
```

#### 671. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7155-L7156` → after: `L7162-L7163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7162-L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7162-L7163) · [Before (L7155-L7156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7155-L7156)

```diff
-         fV = null !== (FV = VV.beta) && void 0 !== FV ? FV : 0,
-         KV = null !== (kV = VV.gamma) && void 0 !== kV ? kV : 0;
+         mi = null !== (Ui = ii.beta) && void 0 !== Ui ? Ui : 0,
+         li = null !== (ei = ii.gamma) && void 0 !== ei ? ei : 0;
```

#### 672. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7160` → after: `L7167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7167) · [Before (L7160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7160)

```diff
-         z: null !== (iV = VV.alpha) && void 0 !== iV ? iV : 0
+         z: null !== (Ri = ii.alpha) && void 0 !== Ri ? Ri : 0
```

#### 673. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7163` → after: `L7170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7170) · [Before (L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7163)

```diff
-     var TV = FV(13002);
+     var gi = Ui(13383);
```

#### 674. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7191` → after: `L7198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7198) · [Before (L7191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7191)

```diff
-           filters: TV.i
+           filters: gi.g
```

#### 675. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7200` → after: `L7207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7207) · [Before (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7200)

```diff
-         return (await this.hid.getDevices()).some((VV => null !== (0, TV.f)(VV.vendorId, VV.productId)))
+         return (await this.hid.getDevices()).some((ii => null !== (0, gi.c)(ii.vendorId, ii.productId)))
```

#### 676. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7209` → after: `L7216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7216) · [Before (L7209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7209)

```diff
-         const GV = (0, TV.f)(VV.vendorId, VV.productId);
+         const ui = (0, gi.c)(ii.vendorId, ii.productId);
```

#### 677. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7237` → after: `L7244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7244) · [Before (L7237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7237)

```diff
-           console.warn(`Could not turn on motion for ${GV}`, iV), this.controllers.get(VV) === kV && (this.forget(kV), this.onControllersChanged())
+           console.warn(`Could not turn on motion for ${ui}`, Ri), this.controllers.get(ii) === ei && (this.forget(ei), this.onControllersChanged())
```

#### 678. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7245-L7247` → after: `L7252-L7254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7252-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7252-L7254) · [Before (L7245-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7245-L7247)

```diff
-         if ((0, TV.h)(FV))
-           for (const kV of TV.s[FV]) await GV.receiveFeatureReport(kV).catch((VV => {
-             console.debug(`Motion controller feature report ${kV} unavailable`, VV)
+         if ((0, gi.e)(Ui))
+           for (const ei of gi.u[Ui]) await ui.receiveFeatureReport(ei).catch((ii => {
+             console.debug(`Motion controller feature report ${ei} unavailable`, ii)
```

#### 679. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7255` → after: `L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7262) · [Before (L7255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7255)

```diff
-               of TV.u) await GV.sendReport(TV.v, (0, TV.b)(this.switchPacketCounter++, VV, FV)), await new Promise((VV => {
+               of gi.x) await ui.sendReport(gi.y, (0, gi.b)(this.switchPacketCounter++, ii, Ui)), await new Promise((ii => {
```

#### 680. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7260` → after: `L7267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7267) · [Before (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7260)

```diff
-         const FV = (0, TV.m)(VV.kind, GV.reportId, GV.data, VV.device.productId);
+         const Ui = (0, gi.q)(ii.kind, ui.reportId, ui.data, ii.device.productId);
```

#### 681. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7265-L7266` → after: `L7272-L7273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7272-L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7272-L7273) · [Before (L7265-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7265-L7266)

```diff
-         if (null !== iV && kV > 0 && (iV = Math.max(.001, Math.min(.017, kV / FV.readings.length))), null === iV && null !== FV.sensorClock && (0, TV.h)(VV.kind)) {
-           const GV = (0, TV.o)(VV.kind, VV.lastClock, FV.sensorClock);
+         if (null !== Ri && ei > 0 && (Ri = Math.max(.001, Math.min(.017, ei / Ui.readings.length))), null === Ri && null !== Ui.sensorClock && (0, gi.e)(ii.kind)) {
+           const ui = (0, gi.r)(ii.kind, ii.lastClock, Ui.sensorClock);
```

#### 682. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7272` → after: `L7279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7279) · [Before (L7272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7272)

```diff
-             this.sink(fV, null !== (lV = iV) && void 0 !== lV ? lV : kV, `hid${VV.openedOrder}`)
+             this.sink(mi, null !== (Wi = Ri) && void 0 !== Wi ? Wi : ei, `hid${ii.openedOrder}`)
```

#### 683. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7276` → after: `L7283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7283) · [Before (L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7276)

```diff
-         const FV = VV => 1e6 * TV.l[VV.kind] + VV.openedOrder;
+         const Ui = ii => 1e6 * gi.m[ii.kind] + ii.openedOrder;
```

#### 684. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7282` → after: `L7289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7289) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7282)

```diff
-     var pV = FV(116);
+     var ki = Ui(121);
```

#### 685. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7288` → after: `L7295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7295) · [Before (L7288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7288)

```diff
-         return "number" === typeof GV ? GV : "number" === typeof window.orientation ? window.orientation : 0
+         return "number" === typeof ui ? ui : "number" === typeof window.orientation ? window.orientation : 0
```

#### 686. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7353-L7354` → after: `L7360-L7361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7360-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7360-L7361) · [Before (L7353-L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7353-L7354)

```diff
-         WU: 0,
-         PU: 0
+         Ry: 0,
+         Wy: 0
```

#### 687. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7363` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7370) · [Before (L7363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7363)

```diff
-           const GV = VV.gyroAiming && KV.f.hasConnectedPad();
+           const ui = ii.gyroAiming && li.e.hasConnectedPad();
```

#### 688. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7375` → after: `L7382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7382) · [Before (L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7375)

```diff
-           iV.i.wX(CV, this.getStatus())
+           Ri.h.dS(Ei, this.getStatus())
```

#### 689. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7379` → after: `L7386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7386) · [Before (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7379)

```diff
-             return "undefined" !== typeof navigator && window.isSecureContext && null !== (VV = navigator.hid) && void 0 !== VV ? VV : null
+             return "undefined" !== typeof navigator && window.isSecureContext && null !== (ii = navigator.hid) && void 0 !== ii ? ii : null
```

#### 690. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7388` → after: `L7395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7395) · [Before (L7388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7388)

```diff
-         }), this.publishStatus) : null, iV.i.subscribe(IV.g, this.syncWithSettings), KV.f.onConnectedPadsChanged((() => {
+         }), this.publishStatus) : null, Ri.h.subscribe(Ii.f, this.syncWithSettings), li.e.onConnectedPadsChanged((() => {
```

#### 691. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7402-L7404` → after: `L7409-L7411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7409-L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7409-L7411) · [Before (L7402-L7404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7402-L7404)

```diff
-           controllers: null !== (VV = null === (GV = this.hid) || void 0 === GV ? void 0 : GV.getConnectedKinds()) && void 0 !== VV ? VV : [],
-           phoneMotion: null !== (FV = null === (kV = this.phone) || void 0 === kV ? void 0 : kV.getState()) && void 0 !== FV ? FV : "off",
-           padConnected: KV.f.hasConnectedPad()
+           controllers: null !== (ii = null === (ui = this.hid) || void 0 === ui ? void 0 : ui.getConnectedKinds()) && void 0 !== ii ? ii : [],
+           phoneMotion: null !== (Ui = null === (ei = this.phone) || void 0 === ei ? void 0 : ei.getState()) && void 0 !== Ui ? Ui : "off",
+           padConnected: li.e.hasConnectedPad()
```

#### 692. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7433` → after: `L7440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7440) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7433)

```diff
-           return "always" === GV || FV("aiming" === GV ? kV : iV)
+           return "always" === ui || Ui("aiming" === ui ? ei : Ri)
```

#### 693. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7436-L7437` → after: `L7443-L7444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7443-L7444) · [Before (L7436-L7437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7436-L7437)

```diff
-           isHeld: VV => yV.d.isButtonHeld(VV),
-           useButton: (0, fV.i)("use"),
+           isHeld: ii => Gi.e.isButtonHeld(ii),
+           useButton: (0, mi.j)("use"),
```

#### 694. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7440-L7441` → after: `L7447-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7447-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7447-L7448) · [Before (L7440-L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7440-L7441)

```diff
-           WU: -VV.yawDeg * GV * XV,
-           PU: -VV.pitchDeg * GV * XV
+           Ry: -ii.yawDeg * ui * Si,
+           Wy: -ii.pitchDeg * ui * Si
```

#### 695. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7463` → after: `L7470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7470) · [Before (L7463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7463)

```diff
-         return (0, lV.d)(CV, GV), (0, kV.useEffect)((() => {
+         return (0, Wi.h)(Ei, ui), (0, ei.useEffect)((() => {
```

#### 696. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7468` → after: `L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7475) · [Before (L7468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7468)

```diff
-   13002: (VV, GV, FV) => {
+   13383: (ii, ui, Ui) => {
```

#### 697. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7471-L7472` → after: `L7478-L7480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7478-L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7478-L7480) · [Before (L7471-L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7471-L7472)

```diff
-       f: () => yV,
-       h: () => kV,
+       c: () => Gi,
+       e: () => ei,
+       g: () => li,
```

#### 698. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7477-L7478` → after: `L7483-L7484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7483-L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7483-L7484) · [Before (L7477-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7477-L7478)

```diff
-       o: () => eV,
-       s: () => qV,
+       q: () => Yi,
+       r: () => Qi,
```

#### 699. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7480` → after: `L7486-L7487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7486-L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7486-L7487) · [Before (L7480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7480)

```diff
-       v: () => wV
+       x: () => ti,
+       y: () => di
```

#### 700. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7530` → after: `L7537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7537) · [Before (L7530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7530)

```diff
-         return null !== (FV = null === (kV = fV.find((FV => FV.vendorId === VV && FV.productId === GV))) || void 0 === kV ? void 0 : kV.kind) && void 0 !== FV ? FV : null
+         return null !== (Ui = null === (ei = mi.find((Ui => Ui.vendorId === ii && Ui.productId === ui))) || void 0 === ei ? void 0 : ei.kind) && void 0 !== Ui ? Ui : null
```

#### 701. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7613` → after: `L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7620) · [Before (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7613)

```diff
-   12293: (VV, GV, FV) => {
+   12628: (ii, ui, Ui) => {
```

#### 702. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7615-L7616` → after: `L7622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7622) · [Before (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7615-L7616)

```diff
-       c: () => EV,
-       f: () => PV,
+       d: () => yi,
```

#### 703. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7618-L7627` → after: `L7624-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7624-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7624-L7634) · [Before (L7618-L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7618-L7627)

```diff
-       j: () => LV.k,
-       m: () => ZV,
-       q: () => rV,
-       s: () => qV,
-       u: () => WV,
-       v: () => LV.u,
-       x: () => LV.x,
-       z: () => HV,
-       D: () => LV.D,
-       F: () => DV
+       j: () => ti,
+       l: () => Di.l,
+       n: () => oi,
+       o: () => ci,
+       p: () => Ti,
+       t: () => Fi,
+       w: () => Di.s,
+       x: () => Di.v,
+       A: () => Mi,
+       E: () => Di.A,
+       G: () => Hi
```

#### 704. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7629-L7643` → after: `L7636-L7650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7636-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7636-L7650) · [Before (L7629-L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7629-L7643)

```diff
-     var kV = FV(76),
-       iV = FV(21),
-       lV = FV(27),
-       fV = FV(1966),
-       KV = FV(1690),
-       yV = FV(12265),
-       IV = FV(12301),
-       dV = FV(12229),
-       XV = FV(12218),
-       MV = FV(12306),
-       LV = FV(1909),
-       jV = FV(12225),
-       RV = FV(12752),
-       eV = FV(6828),
-       gV = FV(813);
+     var ei = Ui(80),
+       Ri = Ui(22),
+       Wi = Ui(31),
+       mi = Ui(1928),
+       li = Ui(1598),
+       Gi = Ui(12595),
+       Ii = Ui(12635),
+       vi = Ui(12571),
+       Si = Ui(12553),
+       Pi = Ui(12643),
+       Di = Ui(1859),
+       Zi = Ui(12562),
+       Xi = Ui(13106),
+       Qi = Ui(7112),
+       zi = Ui(785);
```

#### 705. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7654` → after: `L7661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7661) · [Before (L7654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7654)

```diff
-     const wV = VV => VV.values.flatMap(((VV, GV) => VV >= jV.Q ? [String(GV)] : [])).join(",") || "none",
+     const di = ii => ii.values.flatMap(((ii, ui) => ii >= Zi.V ? [String(ui)] : [])).join(",") || "none",
```

#### 706. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7656` → after: `L7663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7663) · [Before (L7656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7656)

```diff
-         const fV = (0, LV.e)(),
+         const mi = (0, Di.g)(),
```

#### 707. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7660` → after: `L7667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7667) · [Before (L7660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7660)

```diff
-         Promise.all([Promise.resolve().then((() => FV(5778))), Promise.resolve().then((() => FV(1699))), Promise.resolve().then((() => FV(862)))]).then((FV => {
+         Promise.all([Promise.resolve().then((() => Ui(6083))), Promise.resolve().then((() => Ui(1612))), Promise.resolve().then((() => Ui(829)))]).then((Ui => {
```

#### 708. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7676` → after: `L7683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7683) · [Before (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7676)

```diff
-           pad_mapping: null !== (yV = null === FV || void 0 === FV ? void 0 : FV.mapping) && void 0 !== yV ? yV : "unread",
+           pad_mapping: null !== (Gi = null === Ui || void 0 === Ui ? void 0 : Ui.mapping) && void 0 !== Gi ? Gi : "unread",
```

#### 709. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7687` → after: `L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7694) · [Before (L7687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7687)

```diff
-     const tV = VV => !VV.repeat && !(0, RV.b)(VV.key),
+     const ti = ii => !ii.repeat && !(0, Xi.e)(ii.key),
```

#### 710. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7701` → after: `L7708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7708) · [Before (L7701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7701)

```diff
-             const iV = VV >= (this.buttonsDown[kV] ? jV.U : jV.Q);
+             const Ri = ii >= (this.buttonsDown[ei] ? Zi.Z : Zi.V);
```

#### 711. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7706` → after: `L7713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7713) · [Before (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7706)

```diff
-             Math.hypot(VV.x, VV.y) < (iV ? jV.U : .3) ? this.stickAnchors[kV] = null : (!iV || Math.hypot(VV.x - iV.x, VV.y - iV.y) >= .3) && (this.stickAnchors[kV] = {
+             Math.hypot(ii.x, ii.y) < (Ri ? Zi.Z : .3) ? this.stickAnchors[ei] = null : (!Ri || Math.hypot(ii.x - Ri.x, ii.y - Ri.y) >= .3) && (this.stickAnchors[ei] = {
```

#### 712. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7725-L7727` → after: `L7732-L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7732-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7732-L7734) · [Before (L7725-L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7725-L7727)

```diff
-       pV = (aV = () => XV.f.getActiveGamepad(), new YV({
-         touchOnly: "touchOnly" === (0, gV.b)(),
-         setMayHide: LV.w,
+       ki = (ji = () => Si.e.getActiveGamepad(), new Yi({
+         touchOnly: "touchOnly" === (0, zi.d)(),
+         setMayHide: Di.t,
```

#### 713. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7746` → after: `L7753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7753) · [Before (L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7746)

```diff
-         if (pV.observe(VV, GV, cV.isStickOffRest()), uV && cV.wasOnlyMoveOn() && !(0, LV.k)()) return !1;
+         if (ki.observe(ii, ui, ri.isStickOffRest()), Ki && ri.wasOnlyMoveOn() && !(0, Di.l)()) return !1;
```

#### 714. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7748` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7755) · [Before (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7748)

```diff
-         const FV = !(0, LV.k)();
+         const Ui = !(0, Di.l)();
```

#### 715. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7751` → after: `L7758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7758) · [Before (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7751)

```diff
-         } : null), UV = !1, (0, LV.u)("gamepad"), TV(!0), (0, MV.o)((0, yV.l)()), FV
+         } : null), fi = !1, (0, Di.s)("gamepad"), gi(!0), (0, Pi.k)((0, Gi.l)()), Ui
```

#### 716. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7753` → after: `L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7760) · [Before (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7753)

```diff
-       ZV = VV => !(0, LV.k)() || VV === BV,
+       oi = ii => !(0, Di.l)() || ii === ni,
```

#### 717. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7758-L7759` → after: `L7765-L7766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7765-L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7765-L7766) · [Before (L7758-L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7758-L7759)

```diff
-         const VV = iV.e.get("activeInputDevice"),
-           GV = "gamepad" === VV ? XV.f.getActivePad() : null;
+         const ii = Ri.c.get("activeInputDevice"),
+           ui = "gamepad" === ii ? Si.e.getActivePad() : null;
```

#### 718. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7762-L7763` → after: `L7769-L7770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7769-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7769-L7770) · [Before (L7762-L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7762-L7763)

```diff
-           inGame: (0, KV.z)(),
-           padMovesMouse: null !== GV && (0, dV.f)(GV.id)
+           inGame: (0, li.E)(),
+           padMovesMouse: null !== ui && (0, vi.e)(ui.id)
```

#### 719. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7773` → after: `L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7780) · [Before (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7773)

```diff
-         const VV = new eV.e,
+         const ii = new Qi.d,
```

#### 720. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7775` → after: `L7782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7782) · [Before (L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7775)

```diff
-             VV.reset(), uV = !1, (0, LV.u)(GV)
+             ii.reset(), Ki = !1, (0, Di.s)(ui)
```

#### 721. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7780` → after: `L7787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7787) · [Before (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7780)

```diff
-                 if ((0, LV.q)(VV), !tV(VV)) return;
+                 if ((0, Di.p)(ii), !ti(ii)) return;
```

#### 722. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7806` → after: `L7813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7813) · [Before (L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7806)

```diff
-             if (UV = !0, TV(!1), "keyboardMouse" === iV.e.get("activeInputDevice")) return;
+             if (fi = !0, gi(!1), "keyboardMouse" === Ri.c.get("activeInputDevice")) return;
```

#### 723. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7819` → after: `L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7826) · [Before (L7819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7819)

```diff
-                 inGame: KV.inGame && (0, IV.g)(),
+                 inGame: li.inGame && (0, Ii.c)(),
```

#### 724. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7832-L7834` → after: `L7839-L7841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7839-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7839-L7841) · [Before (L7832-L7834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7832-L7834)

```diff
-         const XV = lV.i.subscribe("appManagerUpdated|activeInputDevice", yV);
-         return yV(iV.e.get("activeInputDevice")), () => {
-           window.removeEventListener("keydown", FV, dV), window.removeEventListener("pointerdown", FV, dV), window.removeEventListener("wheel", FV, dV), window.removeEventListener("touchstart", kV, dV), window.removeEventListener("pointermove", KV, dV), window.removeEventListener … [truncated]
+         const Si = Wi.h.subscribe("appManagerUpdated|activeInputDevice", Gi);
+         return Gi(Ri.c.get("activeInputDevice")), () => {
+           window.removeEventListener("keydown", Ui, vi), window.removeEventListener("pointerdown", Ui, vi), window.removeEventListener("wheel", Ui, vi), window.removeEventListener("touchstart", ei, vi), window.removeEventListener("pointermove", li, vi), window.removeEventListener … [truncated]
```

#### 725. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7839` → after: `L7846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7846) · [Before (L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7839)

```diff
-         return (0, fV.d)(yV.d, (() => {
+         return (0, mi.h)(Gi.b, (() => {
```

#### 726. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7841` → after: `L7848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7848) · [Before (L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7841)

```diff
-         })), (0, fV.d)(XV.d, (() => {
+         })), (0, mi.h)(Si.b, (() => {
```

#### 727. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7846` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7853) · [Before (L7846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7846)

```diff
-   12268: (VV, GV, FV) => {
+   12600: (ii, ui, Ui) => {
```

#### 728. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7848-L7849` → after: `L7855-L7856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7855-L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7855-L7856) · [Before (L7848-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7848-L7849)

```diff
-       c: () => kV,
-       g: () => iV
+       d: () => ei,
+       f: () => Ri
```

#### 729. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7854` → after: `L7861-L7960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7861-L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7861-L7960) · [Before (L7854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7854)

```diff
-   12301: (VV, GV, FV) => {
+   13130: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Ri,
+       e: () => ei
+     });
+     const ei = "controllerOpenKeyboard",
+       Ri = "controllerKeyboardVisible"
+   },
+   13265: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => zi,
+       e: () => Oi,
+       i: () => si,
+       l: () => di,
+       m: () => ti,
+       n: () => Ti
+ ... (84 more added lines; see GitHub link above)
```

#### 730. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7858-L7859` → after: `L7964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7964) · [Before (L7858-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7858-L7859)

```diff
-       k: () => yV,
-       o: () => KV
+       j: () => Ri
```

#### 731. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7861-L7863` → after: `L7966-L7997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7966-L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7966-L7997) · [Before (L7861-L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7861-L7863)

```diff
-     var kV = FV(21),
-       iV = FV(2208),
-       lV = FV(2429);
+     const ei = ["quickChat:gg", "quickChat:hi", "quickChat:thanks", "quickChat:gl", "quickChat:brb", "quickChat:yes", "quickChat:no", "quickChat:help"];
+     const Ri = new class {
+         constructor() {
+           this.lastSendMs = -1 / 0
+         }
+         claim(ii) {
+           return !(ii - this.lastSendMs < 2e3) && (this.lastSendMs = ii, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
+         }
+       },
+       Wi = (ii, ui, Ui) => {
+         if (!ii.startsWith("/")) return [];
+         const ei = [];
+         for (let Ri = ui.length - 1; Ri >= 0 && ei.length < Ui; Ri--) {
+ ... (16 more added lines; see GitHub link above)
```

#### 732. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7865` → after: `L7999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L7999) · [Before (L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7865)

```diff
-       KV = (VV, GV) => (fV.has(VV) && console.warn(`Gameplay blocker "${VV}" registered twice; the newer one replaces it.`), fV.set(VV, GV), () => {
+       li = (ii, ui) => (mi.has(ii) && console.warn(`Gameplay blocker "${ii}" registered twice; the newer one replaces it.`), mi.set(ii, ui), () => {
```

#### 733. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7868` → after: `L8002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8002) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7868)

```diff
-       yV = () => (0, lV.e)(document.activeElement),
+       Gi = () => (0, Wi.f)(document.activeElement),
```

#### 734. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7877` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8011) · [Before (L7877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7877)

```diff
-         return "inGame" === kV.e.get("gameState") && (!(0, iV.n)() && (!yV() && null === IV(VV)))
+         return "inGame" === ei.c.get("gameState") && (!(0, Ri.q)() && (!Gi() && null === Ii(ii)))
```

#### 735. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7880` → after: `L8014-L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8014-L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8014-L8036) · [Before (L7880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7880)

```diff
-   12225: (VV, GV, FV) => {
+   13363: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => Gi
+     });
+     var ei = Ui(22),
+       Ri = Ui(3043),
+       Wi = Ui(1803),
+       mi = Ui(1859),
+       li = Ui(6975);
+     const Gi = async () => {
+       if ((0, mi.l)()) {
+         if (!0 !== await Wi.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             tone: "destructive"
+ ... (7 more added lines; see GitHub link above)
```

#### 736. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7886-L7888` → after: `L8039-L8042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8039-L8042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8039-L8042) · [Before (L7886-L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7886-L7888)

```diff
-       H: () => oV,
-       K: () => gV,
-       M: () => eV,
+       G: () => Si,
+       I: () => di,
+       J: () => ni,
+       N: () => si,
```

#### 737. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7891` → after: `L8045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8045) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7891)

```diff
-       U: () => LV,
+       R: () => Ii,
```

#### 738. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7893-L7900` → after: `L8047-L8051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8047-L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8047-L8051) · [Before (L7893-L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7893-L7900)

```diff
-       X: () => kV,
-       Y: () => tV,
-       ab: () => mV,
-       b: () => DV,
-       c: () => aV,
-       d: () => dV,
-       eb: () => OV,
-       h: () => yV,
+       Z: () => Di,
+       bb: () => Ri,
+       e: () => Hi,
+       fb: () => ei,
+       hb: () => ti,
```

#### 739. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7905` → after: `L8059-L8061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8059-L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8059-L8061) · [Before (L7905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7905)

```diff
-       x: () => lV
+       w: () => qi,
+       x: () => Yi,
+       z: () => Ti
```

#### 740. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7948` → after: `L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8104) · [Before (L7948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7948)

```diff
-           return "linear" === GV ? FV : FV * FV
+           return "linear" === ui ? Ui : Ui * Ui
```

#### 741. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7992` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8148) · [Before (L7992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L7992)

```diff
-         return VV ? this.held ? !!(this.timing && GV >= this.nextFireMs) && (this.nextFireMs = GV + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = GV + (null !== (FV = null === (kV = this.timing) || void 0 === kV ? void 0 : kV.in … [truncated]
+         return ii ? this.held ? !!(this.timing && ui >= this.nextFireMs) && (this.nextFireMs = ui + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = ui + (null !== (Ui = null === (ei = this.timing) || void 0 === ei ? void 0 : ei.in … [truncated]
```

#### 742. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8012` → after: `L8168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8168) · [Before (L8012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8012)

```diff
-         return VV !== this.direction && (this.timer.reset(), this.direction = VV), this.timer.update(null !== VV, GV) ? VV : null
+         return ii !== this.direction && (this.timer.reset(), this.direction = ii), this.timer.update(null !== ii, ui) ? ii : null
```

#### 743. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8019` → after: `L8175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8175) · [Before (L8019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8019)

```diff
-   12794: (VV, GV, FV) => {
+   13158: (ii, ui, Ui) => {
```

#### 744. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8021-L8022` → after: `L8177-L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8177-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8177-L8178) · [Before (L8021-L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8021-L8022)

```diff
-       d: () => iV,
-       h: () => lV
+       c: () => Ri,
+       g: () => Wi
```

#### 745. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8030` → after: `L8186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8186) · [Before (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8030)

```diff
-   12758: (VV, GV, FV) => {
+   13110: (ii, ui, Ui) => {
```

#### 746. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8032-L8033` → after: `L8188-L8189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8188-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8188-L8189) · [Before (L8032-L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8032-L8033)

```diff
-       b: () => fV,
-       c: () => lV
+       d: () => mi,
+       h: () => Wi
```

#### 747. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8035-L8038` → after: `L8191-L8194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8191-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8191-L8194) · [Before (L8035-L8038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8035-L8038)

```diff
-     var kV = FV(12265),
-       iV = FV(12225);
-     const lV = VV => (0, iV.$)(VV, (0, kV.i)().buttonRepeat),
-       fV = VV => new iV.c((() => lV(VV)))
+     var ei = Ui(12595),
+       Ri = Ui(12562);
+     const Wi = ii => (0, Ri.kb)(ii, (0, ei.i)().buttonRepeat),
+       mi = ii => new Ri.i((() => Wi(ii)))
```

#### 748. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8040` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8196) · [Before (L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8040)

```diff
-   12281: (VV, GV, FV) => {
+   12614: (ii, ui, Ui) => {
```

#### 749. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8043-L8044` → after: `L8199-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8199-L8200) · [Before (L8043-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8043-L8044)

```diff
-       i: () => lV,
-       l: () => KV
+       f: () => Wi,
+       j: () => li
```

#### 750. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8046-L8048` → after: `L8202-L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8202-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8202-L8204) · [Before (L8046-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8046-L8048)

```diff
-     var kV = FV(27),
-       iV = FV(12265);
-     const lV = (VV, GV) => "OpenShop" === VV ? "shop" === GV : "OpenLobbyLeaderboard" !== VV || "leaderboard" === GV;
+     var ei = Ui(31),
+       Ri = Ui(12595);
+     const Wi = (ii, ui) => "OpenShop" === ii ? "shop" === ui : "OpenLobbyLeaderboard" !== ii || "leaderboard" === ui;
```

#### 751. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8051` → after: `L8207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8207) · [Before (L8051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8051)

```diff
-         VV !== fV && (fV = VV, kV.i.wX(iV.d, (0, iV.i)()))
+         ii !== mi && (mi = ii, ei.h.dS(Ri.b, (0, Ri.i)()))
```

#### 752. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8055` → after: `L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8211) · [Before (L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8055)

```diff
-   12272: (VV, GV, FV) => {
+   12605: (ii, ui, Ui) => {
```

#### 753. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8058-L8062` → after: `L8214-L8217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8214-L8217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8214-L8217) · [Before (L8058-L8062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8058-L8062)

```diff
-       Ab: () => JV,
-       Cb: () => AV,
-       E: () => KV,
-       H: () => OV,
-       I: () => MV,
+       B: () => li,
+       C: () => Oi,
+       F: () => Pi,
+       G: () => Di,
```

#### 754. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8065-L8074` → after: `L8220-L8233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8220-L8233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8220-L8233) · [Before (L8065-L8074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8065-L8074)

```diff
-       Q: () => oV,
-       S: () => IV,
-       W: () => gV,
-       _: () => cV,
-       b: () => UV,
-       cb: () => wV,
-       d: () => EV,
-       g: () => pV,
-       gb: () => RV,
-       j: () => fV,
+       N: () => Ii,
+       R: () => zi,
+       T: () => ri,
+       V: () => di,
+       Z: () => Xi,
+       ab: () => Qi,
+       bb: () => Zi,
+       c: () => fi,
+       eb: () => Yi,
+       f: () => yi,
+       h: () => ki,
+       ib: () => Vi,
+       jb: () => Wi,
+       k: () => mi,
```

#### 755. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8076` → after: `L8235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8235) · [Before (L8076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8076)

```diff
-       l: () => TV,
+       m: () => gi,
```

#### 756. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8078-L8085` → after: `L8237-L8241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8237-L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8237-L8241) · [Before (L8078-L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8078-L8085)

```diff
-       p: () => qV,
-       qb: () => YV,
-       r: () => DV,
-       rb: () => mV,
-       t: () => CV,
-       ub: () => lV,
-       wb: () => tV,
-       x: () => dV
+       o: () => Ti,
+       pb: () => qi,
+       s: () => Hi,
+       v: () => Ei,
+       z: () => vi
```

#### 757. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8087-L8088` → after: `L8243-L8244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8243-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8243-L8244) · [Before (L8087-L8088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8087-L8088)

```diff
-     var kV = FV(12258),
-       iV = FV(12225);
+     var ei = Ui(12591),
+       Ri = Ui(12562);
```

#### 758. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8120` → after: `L8276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8276) · [Before (L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8120)

```diff
-       XV = VV => `${Math.round(VV)}%`,
+       Si = ii => `${Math.round(ii)}%`,
```

#### 759. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8122` → after: `L8278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8278) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8122)

```diff
-       LV = VV => `${VV.toFixed(1)}\xd7`,
+       Di = ii => `${ii.toFixed(1)}\xd7`,
```

#### 760. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8302` → after: `L8458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8458) · [Before (L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8302)

```diff
-       mV = kV.e.map((VV => {
+       Vi = ei.f.map((ii => {
```

#### 761. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8316` → after: `L8472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8472) · [Before (L8316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8316)

```diff
-       DV = iV.X.filter((VV => "Home" !== VV)),
+       Hi = Ri.fb.filter((ii => "Home" !== ii)),
```

#### 762. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8327` → after: `L8483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8483) · [Before (L8327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8327)

```diff
-         const kV = GV - (null !== (FV = this.startMs) && void 0 !== FV ? FV : GV) >= 250;
+         const ei = ui - (null !== (Ui = this.startMs) && void 0 !== Ui ? Ui : ui) >= 250;
```

#### 763. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8380` → after: `L8536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8536) · [Before (L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8380)

```diff
-   12823: (VV, GV, FV) => {
+   13188: (ii, ui, Ui) => {
```

#### 764. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8382-L8387` → after: `L8538-L8543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8538-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8538-L8543) · [Before (L8382-L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8382-L8387)

```diff
-       e: () => LV,
-       h: () => MV,
-       i: () => iV.l,
-       k: () => iV.o,
-       n: () => iV.r,
-       r: () => iV.v
+       b: () => Di,
+       d: () => Pi,
+       g: () => Ri.i,
+       k: () => Ri.j,
+       n: () => Ri.n,
+       p: () => Ri.q
```

#### 765. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8389-L8390` → after: `L8545-L8546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8545-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8545-L8546) · [Before (L8389-L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8389-L8390)

```diff
-     var kV = FV(3180),
-       iV = FV(1664);
+     var ei = Ui(3182),
+       Ri = Ui(1569);
```

#### 766. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8405` → after: `L8561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8561) · [Before (L8405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8405)

```diff
-             const FV = (null !== (kV = VV[lV]) && void 0 !== kV ? kV : 0) - (null !== (iV = GV[lV]) && void 0 !== iV ? iV : 0);
+             const Ui = (null !== (ei = ii[Wi]) && void 0 !== ei ? ei : 0) - (null !== (Ri = ui[Wi]) && void 0 !== Ri ? Ri : 0);
```

#### 767. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8418` → after: `L8574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8574) · [Before (L8418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8418)

```diff
-         return null !== (FV = fV(VV.root, GV.root)) && void 0 !== FV ? FV : VV.order > GV.order
+         return null !== (Ui = mi(ii.root, ui.root)) && void 0 !== Ui ? Ui : ii.order > ui.order
```

#### 768. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8427-L8428` → after: `L8583-L8584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8583-L8584) · [Before (L8427-L8428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8427-L8428)

```diff
-           FV = "number" === typeof GV ? GV : null;
-         if (null !== FV && FV === dV && XV === (0, iV.d)()) return IV;
+           Ui = "number" === typeof ui ? ui : null;
+         if (null !== Ui && Ui === vi && Si === (0, Ri.b)()) return Ii;
```

#### 769. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8431-L8432` → after: `L8587-L8588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8587-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8587-L8588) · [Before (L8431-L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8431-L8432)

```diff
-           MV = [...document.querySelectorAll("[data-pad-covers]")].filter(kV.p);
-         for (const IV of (0, iV.h)()) {
+           Pi = [...document.querySelectorAll("[data-pad-covers]")].filter(ei.m);
+         for (const Ii of (0, Ri.f)()) {
```

#### 770. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8434` → after: `L8590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8590) · [Before (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8434)

```diff
-             GV = !!VV && (0, kV.p)(VV) && !yV(VV, MV);
+             ui = !!ii && (0, ei.m)(ii) && !Gi(ii, Pi);
```

#### 771. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8443-L8444` → after: `L8599-L8600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8599-L8600) · [Before (L8443-L8444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8443-L8444)

```diff
-         IV = lV, dV = FV, XV = (0, iV.d)();
-         for (const kV of fV)(0, iV.j)(kV);
+         Ii = Wi, vi = Ui, Si = (0, Ri.b)();
+         for (const ei of mi)(0, Ri.h)(ei);
```

#### 772. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8452` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8608) · [Before (L8452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8452)

```diff
-   12833: (VV, GV, FV) => {
+   13199: (ii, ui, Ui) => {
```

#### 773. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8454-L8455` → after: `L8610-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8610-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8610-L8611) · [Before (L8454-L8455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8454-L8455)

```diff
-       b: () => lV,
-       c: () => iV
+       c: () => Wi,
+       e: () => Ri
```

#### 774. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8457` → after: `L8613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8613) · [Before (L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8457)

```diff
-     var kV = FV(27);
+     var ei = Ui(31);
```

#### 775. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8463` → after: `L8619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8619) · [Before (L8463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8463)

```diff
-           "Air" === KV && kV.i.wX(iV)
+           "Air" === li && ei.h.dS(Ri)
```

#### 776. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8468` → after: `L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8624) · [Before (L8468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8468)

```diff
-   12816: (VV, GV, FV) => {
+   13405: (ii, ui, Ui) => {
```

#### 777. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8470` → after: `L8626-L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8626-L8627) · [Before (L8470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8470)

```diff
-       e: () => iV
+       d: () => li,
+       h: () => Gi
```

#### 778. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8472` → after: `L8629-L8708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8629-L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8629-L8708) · [Before (L8472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8472)

```diff
-     var kV = FV(1625);
+     var ei = Ui(22),
+       Ri = Ui(1771),
+       Wi = Ui(121);
+     const mi = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+ ... (64 more added lines; see GitHub link above)
```

#### 779. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8487` → after: `L8723-L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8723-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8723-L8769) · [Before (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8487)

```diff
-   12318: (VV, GV, FV) => {
+   13329: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       d: () => Wi,
+       f: () => Ri
+     });
+     let ei = null;
+ 
+     function Ri() {
+       ei = performance.now()
+     }
+ 
+     function Wi() {
+       return ei
+     }
+   },
+   13250: (ii, ui, Ui) => {
+ ... (31 more added lines; see GitHub link above)
```

#### 780. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8490` → after: `L8772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8772) · [Before (L8490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8490)

```diff
-   12322: (VV, GV, FV) => {
+   12664: (ii, ui, Ui) => {
```

#### 781. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8493` → after: `L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8775) · [Before (L8493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8493)

```diff
-   12328: (VV, GV, FV) => {
+   12669: (ii, ui, Ui) => {
```

#### 782. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8496` → after: `L8778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8778) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8496)

```diff
-   12334: (VV, GV, FV) => {
+   12677: (ii, ui, Ui) => {
```

#### 783. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8499` → after: `L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8781) · [Before (L8499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8499)

```diff
-   12342: (VV, GV, FV) => {
+   12683: (ii, ui, Ui) => {
```

#### 784. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8502` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8784) · [Before (L8502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8502)

```diff
-   12344: (VV, GV, FV) => {
+   12687: (ii, ui, Ui) => {
```

#### 785. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8505` → after: `L8787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8787) · [Before (L8505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8505)

```diff
-   12351: (VV, GV, FV) => {
+   12689: (ii, ui, Ui) => {
```

#### 786. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8508` → after: `L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8790) · [Before (L8508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8508)

```diff
-   12354: (VV, GV, FV) => {
+   12697: (ii, ui, Ui) => {
```

#### 787. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8511` → after: `L8793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8793) · [Before (L8511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8511)

```diff
-   12363: (VV, GV, FV) => {
+   12705: (ii, ui, Ui) => {
```

#### 788. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8514` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8796) · [Before (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8514)

```diff
-   12367: (VV, GV, FV) => {
+   12714: (ii, ui, Ui) => {
```

#### 789. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8517` → after: `L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8799) · [Before (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8517)

```diff
-   12372: (VV, GV, FV) => {
+   12718: (ii, ui, Ui) => {
```

#### 790. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8520` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8802) · [Before (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8520)

```diff
-   12381: (VV, GV, FV) => {
+   12723: (ii, ui, Ui) => {
```

#### 791. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8523` → after: `L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8805) · [Before (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8523)

```diff
-   12388: (VV, GV, FV) => {
+   12725: (ii, ui, Ui) => {
```

#### 792. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8526` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8808) · [Before (L8526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8526)

```diff
-   12391: (VV, GV, FV) => {
+   12729: (ii, ui, Ui) => {
```

#### 793. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8529` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8811) · [Before (L8529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8529)

```diff
-   12396: (VV, GV, FV) => {
+   12732: (ii, ui, Ui) => {
```

#### 794. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8532` → after: `L8814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8814) · [Before (L8532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8532)

```diff
-   12400: (VV, GV, FV) => {
+   12735: (ii, ui, Ui) => {
```

#### 795. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8535` → after: `L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8817) · [Before (L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8535)

```diff
-   12408: (VV, GV, FV) => {
+   12743: (ii, ui, Ui) => {
```

#### 796. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8538` → after: `L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8820) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8538)

```diff
-   12417: (VV, GV, FV) => {
+   12747: (ii, ui, Ui) => {
```

#### 797. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8541` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8823) · [Before (L8541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8541)

```diff
-   12423: (VV, GV, FV) => {
+   12752: (ii, ui, Ui) => {
```

#### 798. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8544` → after: `L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8826) · [Before (L8544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8544)

```diff
-   12427: (VV, GV, FV) => {
+   12759: (ii, ui, Ui) => {
```

#### 799. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8547` → after: `L8829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8829) · [Before (L8547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8547)

```diff
-   12432: (VV, GV, FV) => {
+   12766: (ii, ui, Ui) => {
```

#### 800. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8550` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8832) · [Before (L8550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8550)

```diff
-   12438: (VV, GV, FV) => {
+   12773: (ii, ui, Ui) => {
```

#### 801. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8553` → after: `L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8835) · [Before (L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8553)

```diff
-   12446: (VV, GV, FV) => {
+   12780: (ii, ui, Ui) => {
```

#### 802. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8556` → after: `L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8838) · [Before (L8556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8556)

```diff
-   12455: (VV, GV, FV) => {
+   12787: (ii, ui, Ui) => {
```

#### 803. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8559` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8841) · [Before (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8559)

```diff
-   12460: (VV, GV, FV) => {
+   12789: (ii, ui, Ui) => {
```

#### 804. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8562` → after: `L8844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8844) · [Before (L8562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8562)

```diff
-   12463: (VV, GV, FV) => {
+   12793: (ii, ui, Ui) => {
```

#### 805. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8565` → after: `L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8847) · [Before (L8565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8565)

```diff
-   12467: (VV, GV, FV) => {
+   12797: (ii, ui, Ui) => {
```

#### 806. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8568` → after: `L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8850) · [Before (L8568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8568)

```diff
-   12472: (VV, GV, FV) => {
+   12805: (ii, ui, Ui) => {
```

#### 807. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8571` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8853) · [Before (L8571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8571)

```diff
-   12481: (VV, GV, FV) => {
+   12813: (ii, ui, Ui) => {
```

#### 808. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8574` → after: `L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8856) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8574)

```diff
-   12484: (VV, GV, FV) => {
+   12818: (ii, ui, Ui) => {
```

#### 809. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8577` → after: `L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8859) · [Before (L8577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8577)

```diff
-   12486: (VV, GV, FV) => {
+   12826: (ii, ui, Ui) => {
```

#### 810. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8580` → after: `L8862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8862) · [Before (L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8580)

```diff
-   12492: (VV, GV, FV) => {
+   12832: (ii, ui, Ui) => {
```

#### 811. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8583` → after: `L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8865) · [Before (L8583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8583)

```diff
-   12494: (VV, GV, FV) => {
+   12834: (ii, ui, Ui) => {
```

#### 812. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8586` → after: `L8868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8868) · [Before (L8586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8586)

```diff
-   12498: (VV, GV, FV) => {
+   12836: (ii, ui, Ui) => {
```

#### 813. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8589` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8871) · [Before (L8589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8589)

```diff
-   12501: (VV, GV, FV) => {
+   12845: (ii, ui, Ui) => {
```

#### 814. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8592` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8874) · [Before (L8592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8592)

```diff
-   12504: (VV, GV, FV) => {
+   12852: (ii, ui, Ui) => {
```

#### 815. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8595` → after: `L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8877) · [Before (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8595)

```diff
-   12512: (VV, GV, FV) => {
+   12858: (ii, ui, Ui) => {
```

#### 816. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8598` → after: `L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8880) · [Before (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8598)

```diff
-   12517: (VV, GV, FV) => {
+   12864: (ii, ui, Ui) => {
```

#### 817. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8601` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8883) · [Before (L8601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8601)

```diff
-   12522: (VV, GV, FV) => {
+   12871: (ii, ui, Ui) => {
```

#### 818. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8604` → after: `L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8886) · [Before (L8604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8604)

```diff
-   12527: (VV, GV, FV) => {
+   12880: (ii, ui, Ui) => {
```

#### 819. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8607` → after: `L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8889) · [Before (L8607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8607)

```diff
-   12533: (VV, GV, FV) => {
+   12884: (ii, ui, Ui) => {
```

#### 820. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8610` → after: `L8892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8892) · [Before (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8610)

```diff
-   12536: (VV, GV, FV) => {
+   12886: (ii, ui, Ui) => {
```

#### 821. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8613` → after: `L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8895) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8613)

```diff
-   12539: (VV, GV, FV) => {
+   12891: (ii, ui, Ui) => {
```

#### 822. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8616` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8898) · [Before (L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8616)

```diff
-   12547: (VV, GV, FV) => {
+   12895: (ii, ui, Ui) => {
```

#### 823. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8619` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8901) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8619)

```diff
-   12556: (VV, GV, FV) => {
+   12899: (ii, ui, Ui) => {
```

#### 824. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8622` → after: `L8904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8904) · [Before (L8622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8622)

```diff
-   12562: (VV, GV, FV) => {
+   12901: (ii, ui, Ui) => {
```

#### 825. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8625` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8907) · [Before (L8625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8625)

```diff
-   12567: (VV, GV, FV) => {
+   12910: (ii, ui, Ui) => {
```

#### 826. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8628` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8910) · [Before (L8628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8628)

```diff
-   12574: (VV, GV, FV) => {
+   12913: (ii, ui, Ui) => {
```

#### 827. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8631` → after: `L8913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8913) · [Before (L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8631)

```diff
-   12583: (VV, GV, FV) => {
+   12918: (ii, ui, Ui) => {
```

#### 828. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8634` → after: `L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8916) · [Before (L8634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8634)

```diff
-   12588: (VV, GV, FV) => {
+   12927: (ii, ui, Ui) => {
```

#### 829. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8637` → after: `L8919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8919) · [Before (L8637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8637)

```diff
-   12596: (VV, GV, FV) => {
+   12935: (ii, ui, Ui) => {
```

#### 830. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8640` → after: `L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8922) · [Before (L8640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8640)

```diff
-   12604: (VV, GV, FV) => {
+   12943: (ii, ui, Ui) => {
```

#### 831. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8643` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8925) · [Before (L8643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8643)

```diff
-   12610: (VV, GV, FV) => {
+   12948: (ii, ui, Ui) => {
```

#### 832. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8646` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8928) · [Before (L8646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8646)

```diff
-   12612: (VV, GV, FV) => {
+   12957: (ii, ui, Ui) => {
```

#### 833. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8649` → after: `L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8931) · [Before (L8649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8649)

```diff
-   12620: (VV, GV, FV) => {
+   12963: (ii, ui, Ui) => {
```

#### 834. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8652` → after: `L8934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8934) · [Before (L8652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8652)

```diff
-   12623: (VV, GV, FV) => {
+   12966: (ii, ui, Ui) => {
```

#### 835. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8655` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8937) · [Before (L8655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8655)

```diff
-   12630: (VV, GV, FV) => {
+   12974: (ii, ui, Ui) => {
```

#### 836. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8658` → after: `L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8940) · [Before (L8658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8658)

```diff
-   12634: (VV, GV, FV) => {
+   12979: (ii, ui, Ui) => {
```

#### 837. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8661` → after: `L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8943) · [Before (L8661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8661)

```diff
-   12641: (VV, GV, FV) => {
+   12988: (ii, ui, Ui) => {
```

#### 838. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8664` → after: `L8946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8946) · [Before (L8664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8664)

```diff
-   12650: (VV, GV, FV) => {
+   12997: (ii, ui, Ui) => {
```

#### 839. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8667` → after: `L8949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8949) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8667)

```diff
-   12659: (VV, GV, FV) => {
+   13005: (ii, ui, Ui) => {
```

#### 840. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8670` → after: `L8952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8952) · [Before (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8670)

```diff
-   12664: (VV, GV, FV) => {
+   13013: (ii, ui, Ui) => {
```

#### 841. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8673` → after: `L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8955) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8673)

```diff
-   12673: (VV, GV, FV) => {
+   13018: (ii, ui, Ui) => {
```

#### 842. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8676` → after: `L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8958) · [Before (L8676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8676)

```diff
-   12677: (VV, GV, FV) => {
+   13023: (ii, ui, Ui) => {
```

#### 843. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8679` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8961) · [Before (L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8679)

```diff
-   12684: (VV, GV, FV) => {
+   13027: (ii, ui, Ui) => {
```

#### 844. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8682` → after: `L8964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8964) · [Before (L8682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8682)

```diff
-   12692: (VV, GV, FV) => {
+   13036: (ii, ui, Ui) => {
```

#### 845. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8685` → after: `L8967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8967) · [Before (L8685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8685)

```diff
-   12701: (VV, GV, FV) => {
+   13045: (ii, ui, Ui) => {
```

#### 846. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8688` → after: `L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8970) · [Before (L8688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8688)

```diff
-   12709: (VV, GV, FV) => {
+   13052: (ii, ui, Ui) => {
```

#### 847. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8691` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8973) · [Before (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8691)

```diff
-   12714: (VV, GV, FV) => {
+   13057: (ii, ui, Ui) => {
```

#### 848. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8694` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8976) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8694)

```diff
-   12719: (VV, GV, FV) => {
+   13062: (ii, ui, Ui) => {
```

#### 849. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8697` → after: `L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8979) · [Before (L8697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8697)

```diff
-   12721: (VV, GV, FV) => {
+   13071: (ii, ui, Ui) => {
```

#### 850. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8700` → after: `L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8982) · [Before (L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8700)

```diff
-   12730: (VV, GV, FV) => {
+   13074: (ii, ui, Ui) => {
```

#### 851. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8703` → after: `L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8985) · [Before (L8703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8703)

```diff
-   12734: (VV, GV, FV) => {
+   13082: (ii, ui, Ui) => {
```

#### 852. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8706` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8988) · [Before (L8706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8706)

```diff
-   12738: (VV, GV, FV) => {
+   13089: (ii, ui, Ui) => {
```

#### 853. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8709` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8991) · [Before (L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8709)

```diff
-   12745: (VV, GV, FV) => {
+   13095: (ii, ui, Ui) => {
```

#### 854. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8712` → after: `L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/controller.js#L8994) · [Before (L8712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/controller.js#L8712)

```diff
-   12750: (VV, GV, FV) => {
+   13099: (ii, ui, Ui) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (21 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00)

#### 1. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4)

```diff
-   10476: (VV, GV, FV) => {
+   10739: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L9-L11` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L10) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L11)

```diff
-     var kV = FV(2517),
-       iV = FV(116),
-       lV = FV(862),
+     var ei = Ui(2456),
+       Ri = Ui(121),
```

#### 3. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L13-L15` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L12-L15) · [Before (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L13-L15)

```diff
-       KV = FV(10484),
-       yV = FV(1098),
-       IV = FV(10489);
+       mi = Ui(806),
+       li = Ui(10748),
+       Gi = Ui(1070),
+       Ii = Ui(10753);
```

#### 4. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L17)

```diff
-     const XV = (0, KV.e)().then((VV => {
+     const Si = (0, li.b)().then((ii => {
```

#### 5. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L22-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L25) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L25)

```diff
-       const VV = (0, fV.B)(),
-         GV = null !== VV && void 0 !== VV ? VV : (0, fV.q)(),
-         FV = (0, fV.m)();
-       return [GV ? `webgl ${GV.vendor} / ${GV.renderer} (${VV?"the renderer's context":"a probe"})` : "webgl ?", FV ? `webgpu adapter ${FV.vendor||"?"}/${FV.architecture||"?"}` : "webgpu adapter ?"].join("; ")
+       const ii = (0, mi.t)(),
+         ui = null !== ii && void 0 !== ii ? ii : (0, mi.k)(),
+         Ui = (0, mi.j)();
+       return [ui ? `webgl ${ui.vendor} / ${ui.renderer} (${ii?"the renderer's context":"a probe"})` : "webgl ?", Ui ? `webgpu adapter ${Ui.vendor||"?"}/${Ui.architecture||"?"}` : "webgpu adapter ?"].join("; ")
```

#### 6. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32)

```diff
-         RV = (0, IV.e)({
+         Xi = (0, Ii.k)({
```

#### 7. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36)

```diff
-           appIosVersion: yV.k,
+           appIosVersion: Gi.p,
```

#### 8. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L39-L40)

```diff
-         eV = (0, kV.q)(navigator.platform, navigator.maxTouchPoints, lV.siteUsed, (0, iV.getWebGpuSupported)());
-       return [`os ${jV} ${RV}; user agent's ${null!==(VV=LV.os.name)&&void 0!==VV?VV:"?"} ${null!==(GV=LV.os.version)&&void 0!==GV?GV:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,iV.getPlatformType)()}`, `browser ${null!==(FV=LV.browser.nam … [truncated]
+         Qi = (0, ei.s)(navigator.platform, navigator.maxTouchPoints, Wi.siteUsed, (0, Ri.getWebGpuSupported)());
+       return [`os ${Zi} ${Xi}; user agent's ${null!==(ii=Di.os.name)&&void 0!==ii?ii:"?"} ${null!==(ui=Di.os.version)&&void 0!==ui?ui:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Ri.getPlatformType)()}`, `browser ${null!==(Ui=Di.browser.nam … [truncated]
```

#### 9. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43)

```diff
-   10489: (VV, GV, FV) => {
+   10753: (ii, ui, Ui) => {
```

#### 10. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L48-L49` → after: `L46-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L46-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L48-L49)

```diff
-       i: () => fV,
-       l: () => yV
+       g: () => Si,
+       k: () => li,
+       l: () => mi,
+       n: () => Gi
```

#### 11. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51)

```diff
-     var kV = FV(1087);
+     var ei = Ui(1058);
```

#### 12. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L68)

```diff
-         const GV = (0, kV.i)(VV.userAgent);
+         const ui = (0, ei.c)(ii.userAgent);
```

#### 13. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92)

```diff
-           why: `the user agent says ${lV}, frozen from iOS 26`
+           why: `the user agent says ${Wi}, frozen from iOS 26`
```

#### 14. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L111-L113` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113)

```diff
-       if ("none" === GV.source) return GV.why ? `? (${GV.why})` : "?";
-       const FV = "client_hints" === GV.source && "windows" === VV.os ? `${yV(GV.version)}, ` : "";
-       return `${GV.version} (${FV}${lV[GV.source]})`
+       if ("none" === ui.source) return ui.why ? `? (${ui.why})` : "?";
+       const Ui = "client_hints" === ui.source && "windows" === ii.os ? `${Gi(ui.version)}, ` : "";
+       return `${ui.version} (${Ui}${Wi[ui.source]})`
```

#### 15. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123)

```diff
-       return (null !== (GV = VV.fullVersionList) && void 0 !== GV ? GV : []).filter((VV => {
+       return (null !== (ui = ii.fullVersionList) && void 0 !== ui ? ui : []).filter((ii => {
```

#### 16. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140)

```diff
-         }))) && void 0 !== GV ? GV : FV[0];
-       return null !== kV && void 0 !== kV ? kV : null
+         }))) && void 0 !== ui ? ui : Ui[0];
+       return null !== ei && void 0 !== ei ? ei : null
```

#### 17. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149)

```diff
-         return `${GV} ${FV}`
+         return `${ui} ${Ui}`
```

#### 18. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151)

```diff
-       return `${VV.platform} ${VV.platformVersion||"?"}, ${GV.join(", ")||"?"}, ${VV.architecture||"?"} ${VV.bitness||"?"}-bit, model ${VV.model||"?"}, mobile ${VV.mobile}`
+       return `${ii.platform} ${ii.platformVersion||"?"}, ${ui.join(", ")||"?"}, ${ii.architecture||"?"} ${ii.bitness||"?"}-bit, model ${ii.model||"?"}, mobile ${ii.mobile}`
```

#### 19. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154)

```diff
-   10484: (VV, GV, FV) => {
+   10748: (ii, ui, Ui) => {
```

#### 20. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L156)

```diff
-       e: () => iV
+       b: () => Ri
```

#### 21. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166)

```diff
-           return `failed (${String(VV)})`
+           return `failed (${String(ii)})`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (4652 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064)

#### 1. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4)

```diff
-   33316: (VV, GV, FV) => {
+   33528: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L6-L137` → after: `L6-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L6-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6-L137) · [Before (L6-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6-L137)

```diff
-       "./Player_Atlas.png": 32166,
-       "./astro_set_1_attachable.png": 32173,
-       "./astro_set_2_attachable.png": 32180,
-       "./astro_set_3_attachable.png": 32188,
-       "./astro_set_4_attachable.png": 32196,
-       "./beaver_lumberjack.png": 32198,
-       "./bee_set_1_attachable.png": 32204,
-       "./bee_set_2_attachable.png": 32206,
-       "./bee_set_3_attachable_blue.png": 32213,
-       "./bee_set_3_attachable_green.png": 32217,
-       "./bee_set_3_attachable_red.png": 32223,
-       "./bee_set_4_attachable.png": 32225,
-       "./bubbles_attachables.png": 32229,
-       "./bubbles_leg.png": 32231,
-       "./bubbles_tail.png": 32235,
-       "./capeTextures/cape_cow_cream.png": 32241,
- ... (116 more removed lines; see GitHub link above)
+       "./Player_Atlas.png": 32432,
+       "./astro_set_1_attachable.png": 32435,
+       "./astro_set_2_attachable.png": 32444,
+       "./astro_set_3_attachable.png": 32453,
+       "./astro_set_4_attachable.png": 32461,
+       "./beaver_lumberjack.png": 32467,
+       "./bee_set_1_attachable.png": 32474,
+       "./bee_set_2_attachable.png": 32483,
+       "./bee_set_3_attachable_blue.png": 32489,
+       "./bee_set_3_attachable_green.png": 32498,
+       "./bee_set_3_attachable_red.png": 32506,
+       "./bee_set_4_attachable.png": 32510,
+       "./bubbles_attachables.png": 32514,
+       "./bubbles_leg.png": 32520,
+       "./bubbles_tail.png": 32526,
+       "./capeTextures/cape_cow_cream.png": 32535,
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L154)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 33316
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 33528
```

#### 4. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L156)

```diff
-   37907: (VV, GV, FV) => {
+   37974: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L158-L289` → after: `L158-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L158-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L158-L289) · [Before (L158-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L158-L289)

```diff
-       "./67/67_Model.glb": 37910,
-       "./67/67_Reconstructed.glb": 37914,
-       "./Armour Collector/Armour Collector_Model.glb": 37923,
-       "./Armour Collector/Armour Collector_Reconstructed.glb": 37926,
-       "./Bear/Bear_Model.glb": 37928,
-       "./Bobino Musculino/Bobino Musculino_Model.glb": 37936,
-       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 37945,
-       "./Camel/Camel_Model.glb": 37952,
-       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 37954,
-       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 37959,
-       "./Cave Golem/Cave Golem_Model.glb": 37963,
-       "./Cow/Cow_Model.glb": 37969,
-       "./Crone/Crone_Model.glb": 37974,
-       "./Deer/Deer_Model.glb": 37982,
-       "./Desert Fennec/Desert Fennec_Model.glb": 37989,
-       "./Diamond Guardian/Diamond Guardian_Model.glb": 37994,
- ... (116 more removed lines; see GitHub link above)
+       "./67/67_Model.glb": 37976,
+       "./67/67_Reconstructed.glb": 37985,
+       "./Armour Collector/Armour Collector_Model.glb": 37988,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 37994,
+       "./Bear/Bear_Model.glb": 37996,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 38e3,
+       "./Bobino Musculino/Bobino Musculino_Reconstructed.glb": 38004,
+       "./Camel/Camel_Model.glb": 38011,
+       "./Capitano Explovissimo/Capitano Explovissimo_Model.glb": 38019,
+       "./Capitano Explovissimo/Capitano Explovissimo_Reconstructed.glb": 38022,
+       "./Cave Golem/Cave Golem_Model.glb": 38028,
+       "./Cow/Cow_Model.glb": 38030,
+       "./Crone/Crone_Model.glb": 38033,
+       "./Deer/Deer_Model.glb": 38036,
+       "./Desert Fennec/Desert Fennec_Model.glb": 38039,
+       "./Diamond Guardian/Diamond Guardian_Model.glb": 38044,
+ ... (116 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L291-L328` → after: `L291-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L291-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L291-L328) · [Before (L291-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L291-L328)

```diff
-       "./Player/rabbit_aristocrat_attachable.glb": 38672,
-       "./Player/rin_attachables.glb": 38674,
-       "./Player/skis_attachable.glb": 38676,
-       "./Player/smuglyn_attachable.glb": 38685,
-       "./Player/snorkleson_attachables.glb": 38691,
-       "./Player/spring_set_1_attachable.glb": 38693,
-       "./Player/spring_set_2_attachable.glb": 38696,
-       "./Player/spring_set_3_attachable.glb": 38705,
-       "./Player/spring_set_4_attachable.glb": 38712,
-       "./Player/sunVsMoon_attachable.glb": 38714,
-       "./Player/tentacle_boy.glb": 38723,
-       "./Player/tentacle_guy_attachable.glb": 38732,
-       "./Player/tentacle_guy_fisherman_attachable.glb": 38736,
-       "./Player/trader_cowl_black.glb": 38744,
-       "./Player/trader_cowl_blue.glb": 38749,
-       "./Player/ugly_sweater_attachable.glb": 38753,
- ... (22 more removed lines; see GitHub link above)
+       "./Player/rabbit_aristocrat_attachable.glb": 38673,
+       "./Player/rin_attachables.glb": 38677,
+       "./Player/skis_attachable.glb": 38684,
+       "./Player/smuglyn_attachable.glb": 38689,
+       "./Player/snorkleson_attachables.glb": 38693,
+       "./Player/spring_set_1_attachable.glb": 38701,
+       "./Player/spring_set_2_attachable.glb": 38703,
+       "./Player/spring_set_3_attachable.glb": 38710,
+       "./Player/spring_set_4_attachable.glb": 38719,
+       "./Player/sunVsMoon_attachable.glb": 38723,
+       "./Player/tentacle_boy.glb": 38731,
+       "./Player/tentacle_guy_attachable.glb": 38740,
+       "./Player/tentacle_guy_fisherman_attachable.glb": 38746,
+       "./Player/trader_cowl_black.glb": 38749,
+       "./Player/trader_cowl_blue.glb": 38756,
+       "./Player/ugly_sweater_attachable.glb": 38762,
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L345)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 37907
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 37974
```

#### 8. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L347` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L347) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L347)

```diff
-   31408: (VV, GV, FV) => {
+   31726: (ii, ui, Ui) => {
```

#### 9. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L349-L687` → after: `L349-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L349-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L349-L687) · [Before (L349-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L349-L687)

```diff
-       "./67/67_Atlas.png": 31414,
-       "./67/variations/0_67_default.png": 31421,
-       "./Armour Collector/Armour Collector_Atlas.png": 31427,
-       "./Armour Collector/variations/0_armour collector_default.png": 31430,
-       "./Bear/BearSaddle_Atlas.png": 31437,
-       "./Bear/Bear_Atlas.png": 31444,
-       "./Bear/variations/0_bear_default.png": 31450,
-       "./Bobino Musculino/Bobino Musculino_Atlas.png": 31458,
-       "./Bobino Musculino/variations/0_bobino musculino_default.png": 31465,
-       "./Camel/CamelSaddle_Atlas.png": 31467,
-       "./Camel/Camel_Armour.png": 31476,
-       "./Camel/Camel_Atlas.png": 31482,
-       "./Camel/variations/0_camel_default.png": 31490,
-       "./Camel/variations/1_camel_brown.png": 31499,
-       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 31505,
-       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 31510,
- ... (323 more removed lines; see GitHub link above)
+       "./67/67_Atlas.png": 31728,
+       "./67/variations/0_67_default.png": 31736,
+       "./Armour Collector/Armour Collector_Atlas.png": 31738,
+       "./Armour Collector/variations/0_armour collector_default.png": 31745,
+       "./Bear/BearSaddle_Atlas.png": 31747,
+       "./Bear/Bear_Atlas.png": 31751,
+       "./Bear/variations/0_bear_default.png": 31757,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 31766,
+       "./Bobino Musculino/variations/0_bobino musculino_default.png": 31772,
+       "./Camel/CamelSaddle_Atlas.png": 31778,
+       "./Camel/Camel_Armour.png": 31780,
+       "./Camel/Camel_Atlas.png": 31782,
+       "./Camel/variations/0_camel_default.png": 31791,
+       "./Camel/variations/1_camel_brown.png": 31799,
+       "./Capitano Explovissimo/Capitano Explovissimo_Atlas.png": 31807,
+       "./Capitano Explovissimo/variations/0_capitano explovissimo_default.png": 31814,
+ ... (323 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L704` → after: `L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L704) · [Before (L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L704)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 31408
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 31726
```

#### 11. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L706` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L706) · [Before (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L706)

```diff
-   33324: (VV, GV, FV) => {
+   33536: (ii, ui, Ui) => {
```

#### 12. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L708-L1537` → after: `L708-L1537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L708-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L708-L1537) · [Before (L708-L1537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L708-L1537)

```diff
-       "./2_block.glb": 33329,
-       "./67.glb": 33334,
-       "./Artisan Bench.glb": 33343,
-       "./Aspen Door Hinge Right.glb": 33352,
-       "./Aspen Door.glb": 33356,
-       "./Aspen Item Pedestal.glb": 33364,
-       "./Aspen Ladder.glb": 33370,
-       "./Aspen Trapdoor.glb": 33373,
-       "./Black Banner.glb": 33377,
-       "./Black Bed.glb": 33380,
-       "./Black Directional Arrow.glb": 33389,
-       "./Black Strongbed.glb": 33391,
-       "./Blue Banner.glb": 33398,
-       "./Blue Bed.glb": 33402,
-       "./Blue Directional Arrow.glb": 33409,
-       "./Blue Present.glb": 33411,
- ... (814 more removed lines; see GitHub link above)
+       "./2_block.glb": 33544,
+       "./67.glb": 33549,
+       "./Artisan Bench.glb": 33551,
+       "./Aspen Door Hinge Right.glb": 33558,
+       "./Aspen Door.glb": 33560,
+       "./Aspen Item Pedestal.glb": 33563,
+       "./Aspen Ladder.glb": 33565,
+       "./Aspen Trapdoor.glb": 33572,
+       "./Black Banner.glb": 33580,
+       "./Black Bed.glb": 33587,
+       "./Black Directional Arrow.glb": 33589,
+       "./Black Strongbed.glb": 33595,
+       "./Blue Banner.glb": 33602,
+       "./Blue Bed.glb": 33608,
+       "./Blue Directional Arrow.glb": 33611,
+       "./Blue Present.glb": 33619,
+ ... (814 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1554` → after: `L1554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1554) · [Before (L1554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1554)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 33324
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 33536
```

#### 14. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1556` → after: `L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1556) · [Before (L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1556)

```diff
-   13538: (VV, GV, FV) => {
+   13828: (ii, ui, Ui) => {
```

#### 15. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L1558-L3001` → after: `L1558-L3001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L1558-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1558-L3001) · [Before (L1558-L3001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L1558-L3001)

```diff
-       "./allium.png": 13544,
-       "./alloy_kiln_back.png": 13546,
-       "./alloy_kiln_front.png": 13549,
-       "./alloy_kiln_side.png": 13553,
-       "./alloy_kiln_side_running0.png": 13555,
-       "./alloy_kiln_side_running1.png": 13560,
-       "./alloy_kiln_side_running2.png": 13565,
-       "./alloy_kiln_side_running3.png": 13573,
-       "./alloy_kiln_top.png": 13577,
-       "./andesite_brick.png": 13583,
-       "./apple_block_bottom.png": 13591,
-       "./apple_block_side.png": 13600,
-       "./apple_block_top.png": 13609,
-       "./armour_lucky_block.png": 13615,
-       "./armour_lucky_block_rare.png": 13621,
-       "./armour_lucky_block_super.png": 13623,
- ... (1428 more removed lines; see GitHub link above)
+       "./allium.png": 13834,
+       "./alloy_kiln_back.png": 13843,
+       "./alloy_kiln_front.png": 13849,
+       "./alloy_kiln_side.png": 13853,
+       "./alloy_kiln_side_running0.png": 13858,
+       "./alloy_kiln_side_running1.png": 13861,
+       "./alloy_kiln_side_running2.png": 13863,
+       "./alloy_kiln_side_running3.png": 13871,
+       "./alloy_kiln_top.png": 13876,
+       "./andesite_brick.png": 13884,
+       "./apple_block_bottom.png": 13886,
+       "./apple_block_side.png": 13892,
+       "./apple_block_top.png": 13895,
+       "./armour_lucky_block.png": 13902,
+       "./armour_lucky_block_rare.png": 13907,
+       "./armour_lucky_block_super.png": 13910,
+ ... (1428 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3018` → after: `L3018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3018) · [Before (L3018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3018)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 13538
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 13828
```

#### 17. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3020` → after: `L3020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3020) · [Before (L3020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3020)

```diff
-   30959: (VV, GV, FV) => {
+   31256: (ii, ui, Ui) => {
```

#### 18. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3022-L3117` → after: `L3022-L3117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3022-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3022-L3117) · [Before (L3022-L3117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3022-L3117)

```diff
-       "./Air Walk.png": 30961,
-       "./Antlers Bonus.png": 30968,
-       "./Arrow Damage Enchantment.png": 30970,
-       "./Arrow Speed Enchantment.png": 30976,
-       "./Attack Speed Enchantment.png": 30982,
-       "./Blindness.png": 30986,
-       "./Boating.png": 30995,
-       "./Bounciness.png": 30997,
-       "./Brain Rot.png": 31003,
-       "./Break Speed Enchantment.png": 31005,
-       "./Bunny Hop.png": 31008,
-       "./Critical Damage Enchantment.png": 31012,
-       "./Cross.png": 31021,
-       "./Damage Enchantment.png": 31023,
-       "./Damage Reduction.png": 31027,
-       "./Damage.png": 31035,
- ... (80 more removed lines; see GitHub link above)
+       "./Air Walk.png": 31263,
+       "./Antlers Bonus.png": 31266,
+       "./Arrow Damage Enchantment.png": 31268,
+       "./Arrow Speed Enchantment.png": 31275,
+       "./Attack Speed Enchantment.png": 31277,
+       "./Blindness.png": 31281,
+       "./Boating.png": 31286,
+       "./Bounciness.png": 31292,
+       "./Brain Rot.png": 31296,
+       "./Break Speed Enchantment.png": 31303,
+       "./Bunny Hop.png": 31310,
+       "./Critical Damage Enchantment.png": 31314,
+       "./Cross.png": 31317,
+       "./Damage Enchantment.png": 31320,
+       "./Damage Reduction.png": 31326,
+       "./Damage.png": 31334,
+ ... (80 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3134` → after: `L3134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3134) · [Before (L3134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3134)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 30959
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 31256
```

#### 20. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3136` → after: `L3136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3136) · [Before (L3136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3136)

```diff
-   21149: (VV, GV, FV) => {
+   21585: (ii, ui, Ui) => {
```

#### 21. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L3138-L4910` → after: `L3138-L4910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R3138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L3138-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3138-L4910) · [Before (L3138-L4910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L3138-L4910)

```diff
-       "./67.png": 21155,
-       "./67_projectile_base.png": 21157,
-       "./67_projectile_boosted.png": 21165,
-       "./AK-47.png": 21167,
-       "./AWP.png": 21170,
-       "./Block-19.png": 21179,
-       "./DMR.png": 21187,
-       "./Deagle.png": 21195,
-       "./Double-barreled.png": 21203,
-       "./FMR.png": 21209,
-       "./GPMG.png": 21217,
-       "./M16.png": 21223,
-       "./M1911.png": 21228,
-       "./MP40.png": 21232,
-       "./Mini Izu.png": 21234,
-       "./Minigun.png": 21243,
- ... (1757 more removed lines; see GitHub link above)
+       "./67.png": 21592,
+       "./67_projectile_base.png": 21597,
+       "./67_projectile_boosted.png": 21599,
+       "./AK-47.png": 21603,
+       "./AWP.png": 21611,
+       "./Block-19.png": 21618,
+       "./DMR.png": 21626,
+       "./Deagle.png": 21630,
+       "./Double-barreled.png": 21637,
+       "./FMR.png": 21643,
+       "./GPMG.png": 21648,
+       "./M16.png": 21656,
+       "./M1911.png": 21661,
+       "./MP40.png": 21663,
+       "./Mini Izu.png": 21672,
+       "./Minigun.png": 21681,
+ ... (1757 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4927` → after: `L4927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4927) · [Before (L4927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4927)

```diff
-     }, iV.resolve = lV, VV.exports = iV, iV.id = 21149
+     }, Ri.resolve = Wi, ii.exports = Ri, Ri.id = 21585
```

#### 23. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4929` → after: `L4929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4929) · [Before (L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4929)

```diff
-   13530: (VV, GV, FV) => {
+   13824: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4931` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4931) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4931)

```diff
-       blockMetadata: () => fV.l,
+       blockMetadata: () => mi.n,
```

#### 25. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4935` → after: `L4935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4935) · [Before (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4935)

```diff
-       textureNameToIndex: () => fV.z
+       textureNameToIndex: () => mi.A
```

#### 26. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4937-L4941` → after: `L4937-L4941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4937-L4941) · [Before (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4937-L4941)

```diff
-     var kV = FV(6167),
-       iV = FV(38858),
-       lV = FV(1572),
-       fV = FV(9799),
-       KV = FV(463);
+     var ei = Ui(6473),
+       Ri = Ui(38881),
+       Wi = Ui(1478),
+       mi = Ui(10003),
+       li = Ui(451);
```

#### 27. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4943-L4944` → after: `L4943-L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4943-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4943-L4944) · [Before (L4943-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4943-L4944)

```diff
-       block: VV => FV(13538)(`./${VV}.png`),
-       item: VV => FV(21149)(`./${VV}.png`)
+       block: ii => Ui(13828)(`./${ii}.png`),
+       item: ii => Ui(21585)(`./${ii}.png`)
```

#### 28. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4950` → after: `L4950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4950) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4950)

```diff
-         if (GV === kV.f.BLOCK) iV = {
+         if (ui === ei.h.BLOCK) Ri = {
```

#### 29. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4954` → after: `L4954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4954) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4954)

```diff
-         else if (GV === kV.f.ITEM) iV = {
+         else if (ui === ei.h.ITEM) Ri = {
```

#### 30. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4958` → after: `L4958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4958) · [Before (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4958)

```diff
-         else if (GV === kV.f.ICON) iV = {
+         else if (ui === ei.h.ICON) Ri = {
```

#### 31. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4960` → after: `L4960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4960) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4960)

```diff
-           url: FV(30959)(`./${VV}.png`)
+           url: Ui(31256)(`./${ii}.png`)
```

#### 32. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4962` → after: `L4962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4962) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4962)

```diff
-         else if (GV === kV.f.LIFEFORM_ATLAS) {
+         else if (ui === ei.h.LIFEFORM_ATLAS) {
```

#### 33. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4964` → after: `L4964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4964) · [Before (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4964)

```diff
-           for (const FV of KV.m)
+           for (const Ui of li.l)
```

#### 34. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4970` → after: `L4970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4970) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4970)

```diff
-             url: FV(31408)(`./${GV}/${VV}.png`)
+             url: Ui(31726)(`./${ui}/${ii}.png`)
```

#### 35. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4972` → after: `L4972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4972) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4972)

```diff
-         } else GV === kV.f.PLAYER_ASSET && (iV = {
+         } else ui === ei.h.PLAYER_ASSET && (Ri = {
```

#### 36. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4974` → after: `L4974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4974) · [Before (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4974)

```diff
-           url: FV(33316)(`./${VV}.png`)
+           url: Ui(33528)(`./${ii}.png`)
```

#### 37. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4977` → after: `L4977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4977) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4977)

```diff
-         throw new Error(`Default texture for ${VV} not found`)
+         throw new Error(`Default texture for ${ii} not found`)
```

#### 38. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4985-L4986` → after: `L4985-L4986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4985-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4985-L4986) · [Before (L4985-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4985-L4986)

```diff
-         if (GV === kV.b.BLOCK) {
-           const GV = FV(33324)(`./${VV}.glb`);
+         if (ui === ei.e.BLOCK) {
+           const ui = Ui(33536)(`./${ii}.glb`);
```

#### 39. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4991` → after: `L4991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4991) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4991)

```diff
-         } else if (GV === kV.b.ITEM) iV = {
+         } else if (ui === ei.e.ITEM) Ri = {
```

#### 40. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4993` → after: `L4993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4993) · [Before (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4993)

```diff
-           url: `${lV.clientSideServerUrls.staticUrl}/models/${VV}.glb`
+           url: `${Wi.clientSideServerUrls.staticUrl}/models/${ii}.glb`
```

#### 41. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4995-L4996` → after: `L4995-L4996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4995-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4995-L4996) · [Before (L4995-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4995-L4996)

```diff
-         else if (GV === kV.b.LIFEFORM) {
-           const GV = FV(37907)(`./${VV}.glb`);
+         else if (ui === ei.e.LIFEFORM) {
+           const ui = Ui(37974)(`./${ii}.glb`);
```

#### 42. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5003` → after: `L5003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5003) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5003)

```diff
-         throw new Error(`Default model for ${VV} not found`)
+         throw new Error(`Default model for ${ii} not found`)
```

#### 43. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5009` → after: `L5009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5009) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5009)

```diff
-       return iV.j[VV]
+       return Ri.i[ii]
```

#### 44. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5012` → after: `L5012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5012) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5012)

```diff
-   38858: (VV, GV, FV) => {
+   38881: (ii, ui, Ui) => {
```

#### 45. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5015-L5018` → after: `L5015-L5018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5015-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5015-L5018) · [Before (L5015-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5015-L5018)

```diff
-       f: () => KV,
-       g: () => fV,
-       i: () => iV,
-       j: () => kV
+       c: () => li,
+       d: () => mi,
+       e: () => Ri,
+       i: () => ei
```

#### 46. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5112` → after: `L5112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5112) · [Before (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5112)

```diff
-   9924: (VV, GV, FV) => {
+   10132: (ii, ui, Ui) => {
```

#### 47. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5114-L5115` → after: `L5114-L5115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5114-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5114-L5115) · [Before (L5114-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5114-L5115)

```diff
-       d: () => iV,
-       e: () => lV
+       e: () => Ri,
+       h: () => Wi
```

#### 48. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5117` → after: `L5117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5117) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5117)

```diff
-     var kV = FV(9845);
+     var ei = Ui(10042);
```

#### 49. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5119` → after: `L5119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5119) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5119)

```diff
-       lV = Object.freeze(new kV.g(iV, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 50. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5121` → after: `L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5121) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5121)

```diff
-   31414: VV => {
+   31728: ii => {
```

#### 51. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5124` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124)

```diff
-   37910: VV => {
+   37976: ii => {
```

#### 52. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5127` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127)

```diff
-   37914: VV => {
+   37985: ii => {
```

#### 53. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130)

```diff
-   31421: VV => {
+   31736: ii => {
```

#### 54. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5133` → after: `L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133)

```diff
-   31427: VV => {
+   31738: ii => {
```

#### 55. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5136` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136) · [Before (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136)

```diff
-   37923: VV => {
+   37988: ii => {
```

#### 56. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5139` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139) · [Before (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139)

```diff
-   37926: VV => {
+   37994: ii => {
```

#### 57. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142)

```diff
-   31430: VV => {
+   31745: ii => {
```

#### 58. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145)

```diff
-   31437: VV => {
+   31747: ii => {
```

#### 59. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148)

```diff
-   31444: VV => {
+   31751: ii => {
```

#### 60. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5151` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151)

```diff
-   37928: VV => {
+   37996: ii => {
```

#### 61. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154)

```diff
-   31450: VV => {
+   31757: ii => {
```

#### 62. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5157` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157)

```diff
-   31458: VV => {
+   31766: ii => {
```

#### 63. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5160` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160)

```diff
-   37936: VV => {
+   38e3: ii => {
```

#### 64. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5163` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163) · [Before (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163)

```diff
-   37945: VV => {
+   38004: ii => {
```

#### 65. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166)

```diff
-   31465: VV => {
+   31772: ii => {
```

#### 66. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5169` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169)

```diff
-   31467: VV => {
+   31778: ii => {
```

#### 67. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5172` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172)

```diff
-   31476: VV => {
+   31780: ii => {
```

#### 68. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175)

```diff
-   31482: VV => {
+   31782: ii => {
```

#### 69. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5178` → after: `L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178)

```diff
-   37952: VV => {
+   38011: ii => {
```

#### 70. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5181` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181)

```diff
-   31490: VV => {
+   31791: ii => {
```

#### 71. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5184` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184) · [Before (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184)

```diff
-   31499: VV => {
+   31799: ii => {
```

#### 72. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5187` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187)

```diff
-   31505: VV => {
+   31807: ii => {
```

#### 73. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190)

```diff
-   37954: VV => {
+   38019: ii => {
```

#### 74. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193)

```diff
-   37959: VV => {
+   38022: ii => {
```

#### 75. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5196` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196) · [Before (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196)

```diff
-   31510: VV => {
+   31814: ii => {
```

#### 76. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199)

```diff
-   31516: VV => {
+   31823: ii => {
```

#### 77. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5202` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202)

```diff
-   37963: VV => {
+   38028: ii => {
```

#### 78. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5205` → after: `L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205)

```diff
-   31522: VV => {
+   31830: ii => {
```

#### 79. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5208` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208) · [Before (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208)

```diff
-   31529: VV => {
+   31834: ii => {
```

#### 80. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5211` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211)

```diff
-   31536: VV => {
+   31836: ii => {
```

#### 81. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5214` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214)

```diff
-   31538: VV => {
+   31840: ii => {
```

#### 82. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5217` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217) · [Before (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217)

```diff
-   37969: VV => {
+   38030: ii => {
```

#### 83. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5220` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220) · [Before (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220)

```diff
-   31541: VV => {
+   31845: ii => {
```

#### 84. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223)

```diff
-   31547: VV => {
+   31854: ii => {
```

#### 85. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5226` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226)

```diff
-   31554: VV => {
+   31856: ii => {
```

#### 86. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229)

```diff
-   37974: VV => {
+   38033: ii => {
```

#### 87. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5232` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232)

```diff
-   31560: VV => {
+   31859: ii => {
```

#### 88. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5235` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235)

```diff
-   31568: VV => {
+   31868: ii => {
```

#### 89. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5238` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238)

```diff
-   31574: VV => {
+   31877: ii => {
```

#### 90. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5241` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241)

```diff
-   37982: VV => {
+   38036: ii => {
```

#### 91. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244)

```diff
-   31582: VV => {
+   31884: ii => {
```

#### 92. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247)

```diff
-   31586: VV => {
+   31891: ii => {
```

#### 93. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250)

```diff
-   37989: VV => {
+   38039: ii => {
```

#### 94. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253)

```diff
-   31595: VV => {
+   31894: ii => {
```

#### 95. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256)

```diff
-   31597: VV => {
+   31899: ii => {
```

#### 96. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259)

```diff
-   31604: VV => {
+   31904: ii => {
```

#### 97. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5262` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262)

```diff
-   31609: VV => {
+   31908: ii => {
```

#### 98. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265)

```diff
-   31618: VV => {
+   31912: ii => {
```

#### 99. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268)

```diff
-   31626: VV => {
+   31919: ii => {
```

#### 100. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271)

```diff
-   31630: VV => {
+   31921: ii => {
```

#### 101. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5274` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274) · [Before (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274)

```diff
-   31633: VV => {
+   31926: ii => {
```

#### 102. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5277` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277)

```diff
-   31638: VV => {
+   31929: ii => {
```

#### 103. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280)

```diff
-   37994: VV => {
+   38044: ii => {
```

#### 104. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5283` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283) · [Before (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283)

```diff
-   37996: VV => {
+   38047: ii => {
```

#### 105. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5286` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286)

```diff
-   31647: VV => {
+   31937: ii => {
```

#### 106. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289)

```diff
-   31652: VV => {
+   31939: ii => {
```

#### 107. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5292` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292)

```diff
-   31660: VV => {
+   31944: ii => {
```

#### 108. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5295` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295)

```diff
-   31663: VV => {
+   31952: ii => {
```

#### 109. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5298` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298)

```diff
-   31667: VV => {
+   31960: ii => {
```

#### 110. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5301` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301)

```diff
-   37999: VV => {
+   38051: ii => {
```

#### 111. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5304` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304) · [Before (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304)

```diff
-   31676: VV => {
+   31969: ii => {
```

#### 112. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307)

```diff
-   31685: VV => {
+   31971: ii => {
```

#### 113. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310)

```diff
-   38004: VV => {
+   38053: ii => {
```

#### 114. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5313` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313)

```diff
-   31693: VV => {
+   31980: ii => {
```

#### 115. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5316` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316)

```diff
-   31701: VV => {
+   31983: ii => {
```

#### 116. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5319` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319) · [Before (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319)

```diff
-   38011: VV => {
+   38060: ii => {
```

#### 117. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5322` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322)

```diff
-   31709: VV => {
+   31986: ii => {
```

#### 118. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5325` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325)

```diff
-   31717: VV => {
+   31991: ii => {
```

#### 119. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5328` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328)

```diff
-   38018: VV => {
+   38065: ii => {
```

#### 120. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5331` → after: `L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331)

```diff
-   31720: VV => {
+   32e3: ii => {
```

#### 121. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5334` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334)

```diff
-   31728: VV => {
+   32004: ii => {
```

#### 122. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5337` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337)

```diff
-   38023: VV => {
+   38071: ii => {
```

#### 123. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5340` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340)

```diff
-   31732: VV => {
+   32011: ii => {
```

#### 124. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343)

```diff
-   31734: VV => {
+   32016: ii => {
```

#### 125. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5346` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346)

```diff
-   31742: VV => {
+   32023: ii => {
```

#### 126. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349)

```diff
-   31747: VV => {
+   32031: ii => {
```

#### 127. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5352` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352)

```diff
-   31756: VV => {
+   32039: ii => {
```

#### 128. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5355` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355)

```diff
-   31760: VV => {
+   32047: ii => {
```

#### 129. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358)

```diff
-   31768: VV => {
+   32055: ii => {
```

#### 130. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361)

```diff
-   31773: VV => {
+   32058: ii => {
```

#### 131. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5364` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364)

```diff
-   31778: VV => {
+   32067: ii => {
```

#### 132. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367)

```diff
-   31786: VV => {
+   32071: ii => {
```

#### 133. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5370` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370)

```diff
-   31790: VV => {
+   32079: ii => {
```

#### 134. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373)

```diff
-   31797: VV => {
+   32086: ii => {
```

#### 135. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5376` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376)

```diff
-   38025: VV => {
+   38074: ii => {
```

#### 136. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5379` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379)

```diff
-   31802: VV => {
+   32095: ii => {
```

#### 137. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5382` → after: `L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382)

```diff
-   31810: VV => {
+   32102: ii => {
```

#### 138. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385)

```diff
-   31818: VV => {
+   32104: ii => {
```

#### 139. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5388` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388)

```diff
-   31820: VV => {
+   32109: ii => {
```

#### 140. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5391` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391) · [Before (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391)

```diff
-   31825: VV => {
+   32116: ii => {
```

#### 141. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5394` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394)

```diff
-   31828: VV => {
+   32125: ii => {
```

#### 142. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5397` → after: `L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397) · [Before (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397)

```diff
-   38029: VV => {
+   38082: ii => {
```

#### 143. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5400` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400)

```diff
-   31837: VV => {
+   32129: ii => {
```

#### 144. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403)

```diff
-   31844: VV => {
+   32131: ii => {
```

#### 145. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406)

```diff
-   31847: VV => {
+   32134: ii => {
```

#### 146. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5409` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409)

```diff
-   31854: VV => {
+   32142: ii => {
```

#### 147. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5412` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412)

```diff
-   31857: VV => {
+   32145: ii => {
```

#### 148. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415)

```diff
-   31862: VV => {
+   32149: ii => {
```

#### 149. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5418` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418)

```diff
-   31864: VV => {
+   32156: ii => {
```

#### 150. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5421` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421) · [Before (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421)

```diff
-   31870: VV => {
+   32161: ii => {
```

#### 151. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424)

```diff
-   31872: VV => {
+   32165: ii => {
```

#### 152. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427)

```diff
-   38036: VV => {
+   38090: ii => {
```

#### 153. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5430` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430)

```diff
-   38042: VV => {
+   38097: ii => {
```

#### 154. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5433` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433)

```diff
-   31881: VV => {
+   32168: ii => {
```

#### 155. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5436` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436)

```diff
-   31888: VV => {
+   32173: ii => {
```

#### 156. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439)

```diff
-   38044: VV => {
+   38100: ii => {
```

#### 157. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442)

```diff
-   38051: VV => {
+   38103: ii => {
```

#### 158. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5445` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445)

```diff
-   31892: VV => {
+   32179: ii => {
```

#### 159. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448)

```diff
-   31896: VV => {
+   32181: ii => {
```

#### 160. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451)

```diff
-   38060: VV => {
+   38105: ii => {
```

#### 161. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5454` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454)

```diff
-   38066: VV => {
+   38114: ii => {
```

#### 162. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457)

```diff
-   31900: VV => {
+   32186: ii => {
```

#### 163. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460)

```diff
-   31905: VV => {
+   32191: ii => {
```

#### 164. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463)

```diff
-   31913: VV => {
+   32196: ii => {
```

#### 165. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5466` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466)

```diff
-   31917: VV => {
+   32199: ii => {
```

#### 166. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5469` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469)

```diff
-   31919: VV => {
+   32201: ii => {
```

#### 167. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5472` → after: `L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472)

```diff
-   31923: VV => {
+   32205: ii => {
```

#### 168. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5475` → after: `L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475)

```diff
-   31927: VV => {
+   32207: ii => {
```

#### 169. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478)

```diff
-   31929: VV => {
+   32211: ii => {
```

#### 170. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5481` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481)

```diff
-   31933: VV => {
+   32217: ii => {
```

#### 171. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5484` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484)

```diff
-   38071: VV => {
+   38116: ii => {
```

#### 172. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487)

```diff
-   38075: VV => {
+   38122: ii => {
```

#### 173. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490)

```diff
-   31938: VV => {
+   32222: ii => {
```

#### 174. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493) · [Before (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493)

```diff
-   31942: VV => {
+   32227: ii => {
```

#### 175. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5496` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496) · [Before (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496)

```diff
-   31944: VV => {
+   32232: ii => {
```

#### 176. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499)

```diff
-   31946: VV => {
+   32235: ii => {
```

#### 177. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5502` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502)

```diff
-   31954: VV => {
+   32239: ii => {
```

#### 178. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505)

```diff
-   31961: VV => {
+   32246: ii => {
```

#### 179. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5508` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508)

```diff
-   38079: VV => {
+   38130: ii => {
```

#### 180. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511)

```diff
-   31970: VV => {
+   32250: ii => {
```

#### 181. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5514` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514)

```diff
-   31978: VV => {
+   32253: ii => {
```

#### 182. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517)

```diff
-   31987: VV => {
+   32256: ii => {
```

#### 183. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520)

```diff
-   38084: VV => {
+   38132: ii => {
```

#### 184. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523)

```diff
-   31989: VV => {
+   32258: ii => {
```

#### 185. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526)

```diff
-   31996: VV => {
+   32262: ii => {
```

#### 186. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529)

```diff
-   31998: VV => {
+   32264: ii => {
```

#### 187. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5532` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532)

```diff
-   32e3: VV => {
+   32268: ii => {
```

#### 188. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535)

```diff
-   32002: VV => {
+   32275: ii => {
```

#### 189. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538)

```diff
-   32010: VV => {
+   32284: ii => {
```

#### 190. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541)

```diff
-   32018: VV => {
+   32288: ii => {
```

#### 191. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544)

```diff
-   38092: VV => {
+   38134: ii => {
```

#### 192. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547)

```diff
-   32023: VV => {
+   32292: ii => {
```

#### 193. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550)

```diff
-   32032: VV => {
+   32296: ii => {
```

#### 194. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553)

```diff
-   32039: VV => {
+   32298: ii => {
```
