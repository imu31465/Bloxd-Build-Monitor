# Changed — Bundle Modifications Report (Part 096 / 134)

- **Updated at**: `2026-12-26T05:07 JST`
- **Part**: `96 / 134` (**460** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 095](part-095.md) · [Part 097 →](part-097.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/controller.js` (4rici8.5a649d89 → bh5xp.f7492d1c · continued)

- **File**: `bundles/bloxd.io/chunks/js/controller.js` (912 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2)

#### 653. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6726-L6728` → after: `L6630-L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6630-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6630-L6632) · [Before (L6726-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6726-L6728)

```diff
-             Qi = "standard" === Ui.mapping ? 0 : Wi.i,
-             zi = null === Ri.lastPollMs ? 0 : Math.min(Math.max(0, ii - Ri.lastPollMs), Wi.e);
-           Ri.lastPollMs = ii, Ri.leftInBandMs = Math.hypot(vi.x, vi.y) < Pi ? null === Ri.leftInBandMs ? 0 : Ri.leftInBandMs + zi : null, Ri.rightInBandMs = Math.hypot(Xi.x, Xi.y) < Pi ? null === Ri.rightInBandMs ? 0 : Ri.rightInBandMs + zi : null, !Ri.leftSettled && null !== Ri. … [truncated]
+             Wt = "standard" === Bt.mapping ? 0 : Nt.j,
+             ft = null === St.lastPollMs ? 0 : Math.min(Math.max(0, tt - St.lastPollMs), Nt.f);
+           St.lastPollMs = tt, St.leftInBandMs = Math.hypot(dt.x, dt.y) < nt ? null === St.leftInBandMs ? 0 : St.leftInBandMs + ft : null, St.rightInBandMs = Math.hypot(it.x, it.y) < nt ? null === St.rightInBandMs ? 0 : St.rightInBandMs + ft : null, !St.leftSettled && null !== St. … [truncated]
```

#### 654. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6730` → after: `L6634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6634) · [Before (L6730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6730)

```diff
-             si = (0, ei.x)(Yi, Ri.held),
+             Xt = (0, kt.v)(Kt, St.held),
```

#### 655. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6749` → after: `L6653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6653) · [Before (L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6749)

```diff
-         const Qi = null !== (Ui = null === (Ri = li) || void 0 === Ri ? void 0 : Ri.slot.held) && void 0 !== Ui ? Ui : [],
+         const Wt = null !== (Bt = null === (St = Lt) || void 0 === St ? void 0 : St.slot.held) && void 0 !== Bt ? Bt : [],
```

#### 656. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6763` → after: `L6667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6667) · [Before (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6763)

```diff
-           const mi = (0, ei.D)(ui);
+           const gt = (0, kt.C)(rt);
```

#### 657. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6770` → after: `L6674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6674) · [Before (L6770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6770)

```diff
-         return ui && (0, Ii.f)(ui) ? (0, vi.b)(ui) : ui
+         return rt && (0, Dt.c)(rt) ? (0, dt.b)(rt) : rt
```

#### 658. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6781` → after: `L6685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6685) · [Before (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6781)

```diff
-         if ((0, li.n)(ii.id)) return !1;
+         if ((0, Lt.h)(tt.id)) return !1;
```

#### 659. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6783` → after: `L6687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6687) · [Before (L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6783)

```diff
-         return (0, li.b)(ii, this.androidChromium) ? ui : (this.warnedNonStandardIds.has(ii.id) || (this.warnedNonStandardIds.add(ii.id), console.warn(`Controller "${ii.id}" has no standard button mapping, so it is ignored.`)), ui && (0, Gi.d)(ii), !1)
+         return (0, Lt.b)(tt, this.androidChromium) ? rt : (this.warnedNonStandardIds.has(tt.id) || (this.warnedNonStandardIds.add(tt.id), console.warn(`Controller "${tt.id}" has no standard button mapping, so it is ignored.`)), rt && (0, Yt.e)(tt), !1)
```

#### 660. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6789` → after: `L6693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6693) · [Before (L6789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6789)

```diff
-           family: (0, Ri.b)(ii.id, ii.vendorName)
+           family: (0, St.e)(tt.id, tt.vendorName)
```

#### 661. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6801` → after: `L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6705) · [Before (L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6801)

```diff
-         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.xS))
+         this.running && 0 === this.rafId && (this.lastTimestampMs = 0, this.rafId = requestAnimationFrame(this.kn))
```

#### 662. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6806` → after: `L6710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6710) · [Before (L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6806)

```diff
-   13115: (ii, ui, Ui) => {
+   12996: (tt, rt, Bt) => {
```

#### 663. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6808` → after: `L6712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6712) · [Before (L6808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6808)

```diff
-       e: () => ei
+       c: () => kt
```

#### 664. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6825` → after: `L6729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6729) · [Before (L6825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6825)

```diff
-   13227: (ii, ui, Ui) => {
+   13128: (tt, rt, Bt) => {
```

#### 665. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6827-L6828` → after: `L6731-L6732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6731-L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6731-L6732) · [Before (L6827-L6828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6827-L6828)

```diff
-       b: () => mi,
-       e: () => li
+       c: () => gt,
+       f: () => Lt
```

#### 666. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6830-L6831` → after: `L6734-L6735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6734-L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6734-L6735) · [Before (L6830-L6831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6830-L6831)

```diff
-     var ei = Ui(31),
-       Ri = Ui(13219);
+     var kt = Bt(19),
+       St = Bt(13117);
```

#### 667. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6835` → after: `L6739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6739) · [Before (L6835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6835)

```diff
-         ii !== Wi && (Wi = ii, ei.h.dS(Ri.k, Wi))
+         tt !== Nt && (Nt = tt, kt.g.Fx(St.e, Nt))
```

#### 668. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6838` → after: `L6742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6742) · [Before (L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6838)

```diff
-   13223: (ii, ui, Ui) => {
+   13125: (tt, rt, Bt) => {
```

#### 669. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6840` → after: `L6744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6744) · [Before (L6840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6840)

```diff
-       d: () => li,
+       b: () => Lt,
```

#### 670. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6843-L6844` → after: `L6747-L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6747-L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6747-L6748) · [Before (L6843-L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6843-L6844)

```diff
-     var ei = Ui(31),
-       Ri = Ui(13219);
+     var kt = Bt(19),
+       St = Bt(13117);
```

#### 671. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6852` → after: `L6756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6756) · [Before (L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6852)

```diff
-         }, ei.h.dS(Ri.m, Wi))
+         }, kt.g.Fx(St.h, Nt))
```

#### 672. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6855` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6759) · [Before (L6855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6855)

```diff
-   13235: (ii, ui, Ui) => {
+   13136: (tt, rt, Bt) => {
```

#### 673. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6857-L6858` → after: `L6761-L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6761-L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6761-L6762) · [Before (L6857-L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6857-L6858)

```diff
-       d: () => mi,
-       f: () => li
+       c: () => gt,
+       d: () => Lt
```

#### 674. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6860-L6861` → after: `L6764-L6765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6764-L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6764-L6765) · [Before (L6860-L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6860-L6861)

```diff
-     var ei = Ui(31),
-       Ri = Ui(13219);
+     var kt = Bt(19),
+       St = Bt(13117);
```

#### 675. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6865` → after: `L6769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6769) · [Before (L6865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6865)

```diff
-         ii !== Wi && (Wi = ii, ei.h.dS(Ri.o, Wi))
+         tt !== Nt && (Nt = tt, kt.g.Fx(St.k, Nt))
```

#### 676. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6868` → after: `L6772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6772) · [Before (L6868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6868)

```diff
-   13352: (ii, ui, Ui) => {
+   13257: (tt, rt, Bt) => {
```

#### 677. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6871` → after: `L6775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6775) · [Before (L6871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6871)

```diff
-       i: () => li
+       g: () => Lt
```

#### 678. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6873-L6874` → after: `L6777-L6778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6777-L6778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6777-L6778) · [Before (L6873-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6873-L6874)

```diff
-     var ei = Ui(31),
-       Ri = Ui(13219);
+     var kt = Bt(19),
+       St = Bt(13117);
```

#### 679. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6878` → after: `L6782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6782) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6878)

```diff
-         ii !== Wi && (Wi = ii, ei.h.dS(Ri.q, Wi))
+         tt !== Nt && (Nt = tt, kt.g.Fx(St.m, Nt))
```

#### 680. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6881` → after: `L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6785) · [Before (L6881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6881)

```diff
-   13164: (ii, ui, Ui) => {
+   13051: (tt, rt, Bt) => {
```

#### 681. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6883` → after: `L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6787) · [Before (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6883)

```diff
-       c: () => ei
+       e: () => kt
```

#### 682. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6900` → after: `L6804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6804) · [Before (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6900)

```diff
-   12643: (ii, ui, Ui) => {
+   12559: (tt, rt, Bt) => {
```

#### 683. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6903-L6904` → after: `L6807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6807) · [Before (L6903-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6903-L6904)

```diff
-       e: () => Pi,
-       h: () => li,
+       f: () => nt,
```

#### 684. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6906` → after: `L6809-L6810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6809-L6810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6809-L6810) · [Before (L6906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6906)

```diff
-       k: () => Yi
+       n: () => Zt,
+       r: () => Kt
```

#### 685. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6908-L6910` → after: `L6812-L6814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6812-L6814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6812-L6814) · [Before (L6908-L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6908-L6910)

```diff
-     var ei = Ui(45),
-       Ri = Ui(12600),
-       Wi = Ui(12562);
+     var kt = Bt(31),
+       St = Bt(12531),
+       Nt = Bt(12495);
```

#### 686. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6913` → after: `L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6817) · [Before (L6913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6913)

```diff
-           return Ui(12652)
+           return Bt(12566)
```

#### 687. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6940` → after: `L6844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6844) · [Before (L6940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6940)

```diff
-         return null !== (Ui = null === (ei = vi[Ii[ii]]) || void 0 === ei ? void 0 : ei[ui]) && void 0 !== Ui ? Ui : 1
+         return null !== (Bt = null === (kt = dt[Dt[tt]]) || void 0 === kt ? void 0 : kt[rt]) && void 0 !== Bt ? Bt : 1
```

#### 688. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6943` → after: `L6847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6847) · [Before (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6943)

```diff
-         const Ui = `./${Ii[ii]}/${ui}.svg`;
+         const Bt = `./${Dt[tt]}/${rt}.svg`;
```

#### 689. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6968` → after: `L6872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6872) · [Before (L6968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6968)

```diff
-         (0, Ri.f)(ii) && ii !== zi && (zi = ii, Xi(ii))
+         (0, St.c)(tt) && tt !== ft && (ft = tt, it(tt))
```

#### 690. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6971` → after: `L6875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6875) · [Before (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6971)

```diff
-   13374: (ii, ui, Ui) => {
+   13290: (tt, rt, Bt) => {
```

#### 691. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6973-L6974` → after: `L6877-L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6877-L6878) · [Before (L6973-L6974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6973-L6974)

```diff
-       b: () => ci,
-       c: () => oi
+       d: () => ut,
+       h: () => Jt
```

#### 692. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L6976-L6982` → after: `L6880-L6886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6880-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6880-L6886) · [Before (L6976-L6982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L6976-L6982)

```diff
-     var ei = Ui(80),
-       Ri = Ui(31),
-       Wi = Ui(1928),
-       mi = Ui(12587),
-       li = Ui(12553),
-       Gi = Ui(12619),
-       Ii = Ui(12595);
+     var kt = Bt(69),
+       St = Bt(19),
+       Nt = Bt(1895),
+       gt = Bt(12521),
+       Lt = Bt(12490),
+       Yt = Bt(12548),
+       Dt = Bt(12525);
```

#### 693. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7007` → after: `L6911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R6911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L6911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L6911) · [Before (L7007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7007)

```diff
-         return 0 === ui ? vi : Di(ii, 1 / ui)
+         return 0 === rt ? dt : Ut(tt, 1 / rt)
```

#### 694. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7162-L7163` → after: `L7066-L7067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7066-L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7066-L7067) · [Before (L7162-L7163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7162-L7163)

```diff
-         mi = null !== (Ui = ii.beta) && void 0 !== Ui ? Ui : 0,
-         li = null !== (ei = ii.gamma) && void 0 !== ei ? ei : 0;
+         gt = null !== (Bt = tt.beta) && void 0 !== Bt ? Bt : 0,
+         Lt = null !== (kt = tt.gamma) && void 0 !== kt ? kt : 0;
```

#### 695. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7167` → after: `L7071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7071) · [Before (L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7167)

```diff
-         z: null !== (Ri = ii.alpha) && void 0 !== Ri ? Ri : 0
+         z: null !== (St = tt.alpha) && void 0 !== St ? St : 0
```

#### 696. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7170` → after: `L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7074) · [Before (L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7170)

```diff
-     var gi = Ui(13383);
+     var jt = Bt(13298);
```

#### 697. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7198` → after: `L7102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7102) · [Before (L7198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7198)

```diff
-           filters: gi.g
+           filters: jt.l
```

#### 698. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7207` → after: `L7111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7111) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7207)

```diff
-         return (await this.hid.getDevices()).some((ii => null !== (0, gi.c)(ii.vendorId, ii.productId)))
+         return (await this.hid.getDevices()).some((tt => null !== (0, jt.e)(tt.vendorId, tt.productId)))
```

#### 699. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7216` → after: `L7120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7120) · [Before (L7216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7216)

```diff
-         const ui = (0, gi.c)(ii.vendorId, ii.productId);
+         const rt = (0, jt.e)(tt.vendorId, tt.productId);
```

#### 700. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7244` → after: `L7148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7148) · [Before (L7244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7244)

```diff
-           console.warn(`Could not turn on motion for ${ui}`, Ri), this.controllers.get(ii) === ei && (this.forget(ei), this.onControllersChanged())
+           console.warn(`Could not turn on motion for ${rt}`, St), this.controllers.get(tt) === kt && (this.forget(kt), this.onControllersChanged())
```

#### 701. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7252-L7254` → after: `L7156-L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7156-L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7156-L7158) · [Before (L7252-L7254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7252-L7254)

```diff
-         if ((0, gi.e)(Ui))
-           for (const ei of gi.u[Ui]) await ui.receiveFeatureReport(ei).catch((ii => {
-             console.debug(`Motion controller feature report ${ei} unavailable`, ii)
+         if ((0, jt.i)(Bt))
+           for (const kt of jt.A[Bt]) await rt.receiveFeatureReport(kt).catch((tt => {
+             console.debug(`Motion controller feature report ${kt} unavailable`, tt)
```

#### 702. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7262` → after: `L7166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7166) · [Before (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7262)

```diff
-               of gi.x) await ui.sendReport(gi.y, (0, gi.b)(this.switchPacketCounter++, ii, Ui)), await new Promise((ii => {
+               of jt.D) await rt.sendReport(jt.G, (0, jt.d)(this.switchPacketCounter++, tt, Bt)), await new Promise((tt => {
```

#### 703. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7267` → after: `L7171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7171) · [Before (L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7267)

```diff
-         const Ui = (0, gi.q)(ii.kind, ui.reportId, ui.data, ii.device.productId);
+         const Bt = (0, jt.s)(tt.kind, rt.reportId, rt.data, tt.device.productId);
```

#### 704. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7272-L7273` → after: `L7176-L7177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7176-L7177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7176-L7177) · [Before (L7272-L7273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7272-L7273)

```diff
-         if (null !== Ri && ei > 0 && (Ri = Math.max(.001, Math.min(.017, ei / Ui.readings.length))), null === Ri && null !== Ui.sensorClock && (0, gi.e)(ii.kind)) {
-           const ui = (0, gi.r)(ii.kind, ii.lastClock, Ui.sensorClock);
+         if (null !== St && kt > 0 && (St = Math.max(.001, Math.min(.017, kt / Bt.readings.length))), null === St && null !== Bt.sensorClock && (0, jt.i)(tt.kind)) {
+           const rt = (0, jt.w)(tt.kind, tt.lastClock, Bt.sensorClock);
```

#### 705. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7279` → after: `L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7183) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7279)

```diff
-             this.sink(mi, null !== (Wi = Ri) && void 0 !== Wi ? Wi : ei, `hid${ii.openedOrder}`)
+             this.sink(gt, null !== (Nt = St) && void 0 !== Nt ? Nt : kt, `hid${tt.openedOrder}`)
```

#### 706. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7283` → after: `L7187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7187) · [Before (L7283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7283)

```diff
-         const Ui = ii => 1e6 * gi.m[ii.kind] + ii.openedOrder;
+         const Bt = tt => 1e6 * jt.p[tt.kind] + tt.openedOrder;
```

#### 707. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7289` → after: `L7193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7193) · [Before (L7289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7289)

```diff
-     var ki = Ui(121);
+     var ct = Bt(112);
```

#### 708. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7295` → after: `L7199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7199) · [Before (L7295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7295)

```diff
-         return "number" === typeof ui ? ui : "number" === typeof window.orientation ? window.orientation : 0
+         return "number" === typeof rt ? rt : "number" === typeof window.orientation ? window.orientation : 0
```

#### 709. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7360-L7361` → after: `L7264-L7265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7264-L7265) · [Before (L7360-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7360-L7361)

```diff
-         Ry: 0,
-         Wy: 0
+         pC: 0,
+         uC: 0
```

#### 710. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7370` → after: `L7274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7274) · [Before (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7370)

```diff
-           const ui = ii.gyroAiming && li.e.hasConnectedPad();
+           const rt = tt.gyroAiming && Lt.g.hasConnectedPad();
```

#### 711. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7382` → after: `L7286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7286) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7382)

```diff
-           Ri.h.dS(Ei, this.getStatus())
+           St.g.Fx(pt, this.getStatus())
```

#### 712. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7386` → after: `L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7290) · [Before (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7386)

```diff
-             return "undefined" !== typeof navigator && window.isSecureContext && null !== (ii = navigator.hid) && void 0 !== ii ? ii : null
+             return "undefined" !== typeof navigator && window.isSecureContext && null !== (tt = navigator.hid) && void 0 !== tt ? tt : null
```

#### 713. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7395-L7397` → after: `L7299-L7301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7299-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7299-L7301) · [Before (L7395-L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7395-L7397)

```diff
-         }), this.publishStatus) : null, Ri.h.subscribe(Ii.f, this.syncWithSettings), li.e.onConnectedPadsChanged((() => {
-           this.syncWithSettings((0, Ii.i)()), this.publishStatus()
-         })), this.syncWithSettings((0, Ii.i)())
+         }), this.publishStatus) : null, St.g.subscribe(Dt.d, this.syncWithSettings), Lt.g.onConnectedPadsChanged((() => {
+           this.syncWithSettings((0, Dt.e)()), this.publishStatus()
+         })), this.syncWithSettings((0, Dt.e)())
```

#### 714. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7409-L7411` → after: `L7313-L7315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7313-L7315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7313-L7315) · [Before (L7409-L7411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7409-L7411)

```diff
-           controllers: null !== (ii = null === (ui = this.hid) || void 0 === ui ? void 0 : ui.getConnectedKinds()) && void 0 !== ii ? ii : [],
-           phoneMotion: null !== (Ui = null === (ei = this.phone) || void 0 === ei ? void 0 : ei.getState()) && void 0 !== Ui ? Ui : "off",
-           padConnected: li.e.hasConnectedPad()
+           controllers: null !== (tt = null === (rt = this.hid) || void 0 === rt ? void 0 : rt.getConnectedKinds()) && void 0 !== tt ? tt : [],
+           phoneMotion: null !== (Bt = null === (kt = this.phone) || void 0 === kt ? void 0 : kt.getState()) && void 0 !== Bt ? Bt : "off",
+           padConnected: Lt.g.hasConnectedPad()
```

#### 715. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7432` → after: `L7336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7336) · [Before (L7432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7432)

```diff
-         const Ui = (0, Ii.i)();
+         const Bt = (0, Dt.e)();
```

#### 716. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7440` → after: `L7344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7344) · [Before (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7440)

```diff
-           return "always" === ui || Ui("aiming" === ui ? ei : Ri)
+           return "always" === rt || Bt("aiming" === rt ? kt : St)
```

#### 717. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7443-L7444` → after: `L7347-L7348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7347-L7348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7347-L7348) · [Before (L7443-L7444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7443-L7444)

```diff
-           isHeld: ii => Gi.e.isButtonHeld(ii),
-           useButton: (0, mi.j)("use"),
+           isHeld: tt => Yt.c.isButtonHeld(tt),
+           useButton: (0, gt.g)("use"),
```

#### 718. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7447-L7448` → after: `L7351-L7352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7351-L7352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7351-L7352) · [Before (L7447-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7447-L7448)

```diff
-           Ry: -ii.yawDeg * ui * Si,
-           Wy: -ii.pitchDeg * ui * Si
+           pC: -tt.yawDeg * rt * xt,
+           uC: -tt.pitchDeg * rt * xt
```

#### 719. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7470` → after: `L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7374) · [Before (L7470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7470)

```diff
-         return (0, Wi.h)(Ei, ui), (0, ei.useEffect)((() => {
+         return (0, Nt.e)(pt, rt), (0, kt.useEffect)((() => {
```

#### 720. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7475` → after: `L7379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7379) · [Before (L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7475)

```diff
-   13383: (ii, ui, Ui) => {
+   13298: (tt, rt, Bt) => {
```

#### 721. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7477-L7478` → after: `L7381-L7384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7381-L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7381-L7384) · [Before (L7477-L7478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7477-L7478)

```diff
-       b: () => Oi,
-       c: () => Gi,
+       A: () => ht,
+       D: () => wt,
+       G: () => Zt,
+       d: () => Qt,
```

#### 722. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7482-L7487` → after: `L7387-L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7387-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7387-L7391) · [Before (L7482-L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7482-L7487)

```diff
-       m: () => vi,
-       q: () => Yi,
-       r: () => Qi,
-       u: () => Ti,
-       x: () => ti,
-       y: () => di
+       l: () => Lt,
+       n: () => Dt,
+       p: () => dt,
+       s: () => Kt,
+       w: () => Wt
```

#### 723. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7537` → after: `L7441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7441) · [Before (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7537)

```diff
-         return null !== (Ui = null === (ei = mi.find((Ui => Ui.vendorId === ii && Ui.productId === ui))) || void 0 === ei ? void 0 : ei.kind) && void 0 !== Ui ? Ui : null
+         return null !== (Bt = null === (kt = gt.find((Bt => Bt.vendorId === tt && Bt.productId === rt))) || void 0 === kt ? void 0 : kt.kind) && void 0 !== Bt ? Bt : null
```

#### 724. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7620` → after: `L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7524) · [Before (L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7620)

```diff
-   12628: (ii, ui, Ui) => {
+   12552: (tt, rt, Bt) => {
```

#### 725. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7622-L7623` → after: `L7526-L7527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7526-L7527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7526-L7527) · [Before (L7622-L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7622-L7623)

```diff
-       d: () => yi,
-       g: () => Ai,
+       e: () => Vt,
+       f: () => lt,
```

#### 726. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7625-L7626` → after: `L7529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7529) · [Before (L7625-L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7625-L7626)

```diff
-       l: () => Di.l,
-       n: () => oi,
+       n: () => Ut.j,
```

#### 727. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7628-L7634` → after: `L7531-L7538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7531-L7538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7531-L7538) · [Before (L7628-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7628-L7634)

```diff
-       p: () => Ti,
-       t: () => Fi,
-       w: () => Di.s,
-       x: () => Di.v,
-       A: () => Mi,
-       E: () => Di.A,
-       G: () => Hi
+       r: () => ut,
+       v: () => ht,
+       w: () => At,
+       A: () => Ut.u,
+       E: () => Ut.x,
+       H: () => ot,
+       L: () => Ut.F,
+       P: () => Ft
```

#### 728. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7636-L7650` → after: `L7540-L7554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7540-L7554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7540-L7554) · [Before (L7636-L7650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7636-L7650)

```diff
-     var ei = Ui(80),
-       Ri = Ui(22),
-       Wi = Ui(31),
-       mi = Ui(1928),
-       li = Ui(1598),
-       Gi = Ui(12595),
-       Ii = Ui(12635),
-       vi = Ui(12571),
-       Si = Ui(12553),
-       Pi = Ui(12643),
-       Di = Ui(1859),
-       Zi = Ui(12562),
-       Xi = Ui(13106),
-       Qi = Ui(7112),
-       zi = Ui(785);
+     var kt = Bt(69),
+       St = Bt(13),
+       Nt = Bt(19),
+       gt = Bt(1895),
+       Lt = Bt(1582),
+       Yt = Bt(12525),
+       Dt = Bt(12557),
+       dt = Bt(12499),
+       xt = Bt(12490),
+       nt = Bt(12559),
+       Ut = Bt(1825),
+       Mt = Bt(12495),
+       it = Bt(12987),
+       Wt = Bt(6930),
+       ft = Bt(811);
```

#### 729. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7661` → after: `L7565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7565) · [Before (L7661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7661)

```diff
-     const di = ii => ii.values.flatMap(((ii, ui) => ii >= Zi.V ? [String(ui)] : [])).join(",") || "none",
+     const Zt = tt => tt.values.flatMap(((tt, rt) => tt >= Mt.Y ? [String(rt)] : [])).join(",") || "none",
```

#### 730. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7663` → after: `L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7567) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7663)

```diff
-         const mi = (0, Di.g)(),
+         const gt = (0, Ut.f)(),
```

#### 731. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7667` → after: `L7571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7571) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7667)

```diff
-         Promise.all([Promise.resolve().then((() => Ui(6083))), Promise.resolve().then((() => Ui(1612))), Promise.resolve().then((() => Ui(829)))]).then((Ui => {
+         Promise.all([Promise.resolve().then((() => Bt(5939))), Promise.resolve().then((() => Bt(1595))), Promise.resolve().then((() => Bt(855)))]).then((Bt => {
```

#### 732. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7683` → after: `L7587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7587) · [Before (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7683)

```diff
-           pad_mapping: null !== (Gi = null === Ui || void 0 === Ui ? void 0 : Ui.mapping) && void 0 !== Gi ? Gi : "unread",
+           pad_mapping: null !== (Yt = null === Bt || void 0 === Bt ? void 0 : Bt.mapping) && void 0 !== Yt ? Yt : "unread",
```

#### 733. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7694` → after: `L7598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7598) · [Before (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7694)

```diff
-     const ti = ii => !ii.repeat && !(0, Xi.e)(ii.key),
+     const wt = tt => !tt.repeat && !(0, it.d)(tt.key),
```

#### 734. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7708` → after: `L7612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7612) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7708)

```diff
-             const Ri = ii >= (this.buttonsDown[ei] ? Zi.Z : Zi.V);
+             const St = tt >= (this.buttonsDown[kt] ? Mt._ : Mt.Y);
```

#### 735. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7713` → after: `L7617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7617) · [Before (L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7713)

```diff
-             Math.hypot(ii.x, ii.y) < (Ri ? Zi.Z : .3) ? this.stickAnchors[ei] = null : (!Ri || Math.hypot(ii.x - Ri.x, ii.y - Ri.y) >= .3) && (this.stickAnchors[ei] = {
+             Math.hypot(tt.x, tt.y) < (St ? Mt._ : .3) ? this.stickAnchors[kt] = null : (!St || Math.hypot(tt.x - St.x, tt.y - St.y) >= .3) && (this.stickAnchors[kt] = {
```

#### 736. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7732-L7734` → after: `L7636-L7638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7636-L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7636-L7638) · [Before (L7732-L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7732-L7734)

```diff
-       ki = (ji = () => Si.e.getActiveGamepad(), new Yi({
-         touchOnly: "touchOnly" === (0, zi.d)(),
-         setMayHide: Di.t,
+       ct = (bt = () => xt.g.getActiveGamepad(), new Kt({
+         touchOnly: "touchOnly" === (0, ft.b)(),
+         setMayHide: Ut.w,
```

#### 737. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7753` → after: `L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7657) · [Before (L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7753)

```diff
-         if (ki.observe(ii, ui, ri.isStickOffRest()), Ki && ri.wasOnlyMoveOn() && !(0, Di.l)()) return !1;
+         if (ct.observe(tt, rt, Pt.isStickOffRest()), Tt && Pt.wasOnlyMoveOn() && !(0, Ut.j)()) return !1;
```

#### 738. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7755` → after: `L7659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7659) · [Before (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7755)

```diff
-         const Ui = !(0, Di.l)();
+         const Bt = !(0, Ut.j)();
```

#### 739. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7758` → after: `L7662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7662) · [Before (L7758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7758)

```diff
-         } : null), fi = !1, (0, Di.s)("gamepad"), gi(!0), (0, Pi.k)((0, Gi.l)()), Ui
+         } : null), st = !1, (0, Ut.u)("gamepad"), jt(!0), (0, nt.r)((0, Yt.h)()), Bt
```

#### 740. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7760` → after: `L7664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7664) · [Before (L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7760)

```diff
-       oi = ii => !(0, Di.l)() || ii === ni,
+       Jt = tt => !(0, Ut.j)() || tt === mt,
```

#### 741. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7765-L7766` → after: `L7669-L7670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7669-L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7669-L7670) · [Before (L7765-L7766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7765-L7766)

```diff
-         const ii = Ri.c.get("activeInputDevice"),
-           ui = "gamepad" === ii ? Si.e.getActivePad() : null;
+         const tt = St.e.get("activeInputDevice"),
+           rt = "gamepad" === tt ? xt.g.getActivePad() : null;
```

#### 742. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7769-L7770` → after: `L7673-L7674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7673-L7674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7673-L7674) · [Before (L7769-L7770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7769-L7770)

```diff
-           inGame: (0, li.E)(),
-           padMovesMouse: null !== ui && (0, vi.e)(ui.id)
+           inGame: (0, Lt.D)(),
+           padMovesMouse: null !== rt && (0, dt.h)(rt.id)
```

#### 743. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7780` → after: `L7684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7684) · [Before (L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7780)

```diff
-         const ii = new Qi.d,
+         const tt = new Wt.b,
```

#### 744. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7782` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7686) · [Before (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7782)

```diff
-             ii.reset(), Ki = !1, (0, Di.s)(ui)
+             tt.reset(), Tt = !1, (0, Ut.u)(rt)
```

#### 745. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7787` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7691) · [Before (L7787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7787)

```diff
-                 if ((0, Di.p)(ii), !ti(ii)) return;
+                 if ((0, Ut.q)(tt), !wt(tt)) return;
```

#### 746. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7813` → after: `L7717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7717) · [Before (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7813)

```diff
-             if (fi = !0, gi(!1), "keyboardMouse" === Ri.c.get("activeInputDevice")) return;
+             if (st = !0, jt(!1), "keyboardMouse" === St.e.get("activeInputDevice")) return;
```

#### 747. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7826` → after: `L7730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7730) · [Before (L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7826)

```diff
-                 inGame: li.inGame && (0, Ii.c)(),
+                 inGame: Lt.inGame && (0, Dt.g)(),
```

#### 748. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7839-L7841` → after: `L7743-L7745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7743-L7745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7743-L7745) · [Before (L7839-L7841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7839-L7841)

```diff
-         const Si = Wi.h.subscribe("appManagerUpdated|activeInputDevice", Gi);
-         return Gi(Ri.c.get("activeInputDevice")), () => {
-           window.removeEventListener("keydown", Ui, vi), window.removeEventListener("pointerdown", Ui, vi), window.removeEventListener("wheel", Ui, vi), window.removeEventListener("touchstart", ei, vi), window.removeEventListener("pointermove", li, vi), window.removeEventListener … [truncated]
+         const xt = Nt.g.subscribe("appManagerUpdated|activeInputDevice", Yt);
+         return Yt(St.e.get("activeInputDevice")), () => {
+           window.removeEventListener("keydown", Bt, dt), window.removeEventListener("pointerdown", Bt, dt), window.removeEventListener("wheel", Bt, dt), window.removeEventListener("touchstart", kt, dt), window.removeEventListener("pointermove", Lt, dt), window.removeEventListener … [truncated]
```

#### 749. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7845-L7849` → after: `L7749-L7753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7749-L7753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7749-L7753) · [Before (L7845-L7849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7845-L7849)

```diff
-         const [ii, ui] = (0, ei.useState)(Gi.l);
-         return (0, mi.h)(Gi.b, (() => {
-           ui((0, Gi.l)())
-         })), (0, mi.h)(Si.b, (() => {
-           ui((0, Gi.l)())
+         const [tt, rt] = (0, kt.useState)(Yt.h);
+         return (0, gt.e)(Yt.b, (() => {
+           rt((0, Yt.h)())
+         })), (0, gt.e)(xt.c, (() => {
+           rt((0, Yt.h)())
```

#### 750. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7853` → after: `L7757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7757) · [Before (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7853)

```diff
-   12600: (ii, ui, Ui) => {
+   12531: (tt, rt, Bt) => {
```

#### 751. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7855-L7856` → after: `L7759-L7760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7759-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7759-L7760) · [Before (L7855-L7856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7855-L7856)

```diff
-       d: () => ei,
-       f: () => Ri
+       b: () => kt,
+       c: () => St
```

#### 752. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7861` → after: `L7765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7765) · [Before (L7861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7861)

```diff
-   13130: (ii, ui, Ui) => {
+   13010: (tt, rt, Bt) => {
```

#### 753. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7869` → after: `L7773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7773) · [Before (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7869)

```diff
-   13265: (ii, ui, Ui) => {
+   13164: (tt, rt, Bt) => {
```

#### 754. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7874-L7876` → after: `L7779-L7780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7779-L7780) · [Before (L7874-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7874-L7876)

```diff
-       l: () => di,
-       m: () => ti,
-       n: () => Ti
+       j: () => wt,
+       l: () => ht
```

#### 755. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7878-L7881` → after: `L7782-L7786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7782-L7786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7782-L7786) · [Before (L7878-L7881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7878-L7881)

```diff
-     var ei = Ui(171),
-       Ri = Ui(80),
-       Wi = Ui(1928),
-       mi = Ui(1470),
+     var kt = Bt(155),
+       St = Bt(69),
+       Nt = Bt(1895),
+       gt = Bt(1452),
+       Lt = Bt(19),
```

#### 756. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7883-L7884` → after: `L7788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7788) · [Before (L7883-L7884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7883-L7884)

```diff
-       Gi = Ui(45),
-       Ii = Ui(13258);
+       Dt = Bt(13155);
```

#### 757. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7899` → after: `L7803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7803) · [Before (L7899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7899)

```diff
-         const ui = ii.trim().slice(0, ei.Pc).trim();
+         const rt = tt.trim().slice(0, kt.Dc).trim();
```

#### 758. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7907` → after: `L7811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7811) · [Before (L7907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7907)

```diff
-           const ii = Ii.g.find((ii => Pi[ii] === Ui[0])),
+           const tt = Dt.f.find((tt => nt[tt] === Bt[0])),
```

#### 759. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7918` → after: `L7822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7822) · [Before (L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7918)

```diff
-       ii.key !== Gi.i.userKeyToStorageKey(vi) && null !== ii.key || (Qi(), li.h.dS(Si, Xi))
+       tt.key !== Yt.i.userKeyToStorageKey(dt) && null !== tt.key || (Wt(), Lt.g.Fx(xt, it))
```

#### 760. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7923` → after: `L7827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7827) · [Before (L7923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7923)

```diff
-         const ui = (ii => Ii.g.flatMap((ui => {
+         const rt = (tt => Dt.f.flatMap((rt => {
```

#### 761. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7929` → after: `L7833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7833) · [Before (L7929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7929)

```diff
-         0 === ui.length ? Gi.i.removeItem(vi) : Gi.i.setItem(vi, ui), li.h.dS(Si, ii)
+         0 === rt.length ? Yt.i.removeItem(dt) : Yt.i.setItem(dt, rt), Lt.g.Fx(xt, tt)
```

#### 762. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7949` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7853) · [Before (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7949)

```diff
-       ti = () => (0, Wi.i)(Si, Xi),
+       wt = () => (0, Nt.g)(xt, it),
```

#### 763. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7953-L7954` → after: `L7857-L7858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7857-L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7857-L7858) · [Before (L7953-L7954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7953-L7954)

```diff
-         } = (0, mi.H)(), ui = ti();
-         return (0, Ri.useMemo)((() => Ii.g.map((Ui => {
+         } = (0, gt.B)(), rt = wt();
+         return (0, St.useMemo)((() => Dt.f.map((Bt => {
```

#### 764. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7956` → after: `L7860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7860) · [Before (L7956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7956)

```diff
-           return null !== (ei = ui[Ui]) && void 0 !== ei ? ei : ii(Ui)
+           return null !== (kt = rt[Bt]) && void 0 !== kt ? kt : tt(Bt)
```

#### 765. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7960` → after: `L7864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7864) · [Before (L7960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7960)

```diff
-   13258: (ii, ui, Ui) => {
+   13155: (tt, rt, Bt) => {
```

#### 766. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7962-L7964` → after: `L7866-L7868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7866-L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7866-L7868) · [Before (L7962-L7964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7962-L7964)

```diff
-       c: () => Wi,
-       g: () => ei,
-       j: () => Ri
+       e: () => Nt,
+       f: () => kt,
+       h: () => St
```

#### 767. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7988` → after: `L7892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7892) · [Before (L7988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7988)

```diff
-   12635: (ii, ui, Ui) => {
+   12557: (tt, rt, Bt) => {
```

#### 768. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7992-L7993` → after: `L7895-L7897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7895-L7897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7895-L7897) · [Before (L7992-L7993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7992-L7993)

```diff
-       f: () => Gi,
-       j: () => li
+       g: () => dt,
+       k: () => Yt,
+       o: () => Lt
```

#### 769. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7995-L7997` → after: `L7899-L7901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7899-L7901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7899-L7901) · [Before (L7995-L7997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7995-L7997)

```diff
-     var ei = Ui(22),
-       Ri = Ui(2190),
-       Wi = Ui(7205);
+     var kt = Bt(13),
+       St = Bt(2127),
+       Nt = Bt(7030);
```

#### 770. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L7999` → after: `L7903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7903) · [Before (L7999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L7999)

```diff
-       li = (ii, ui) => (mi.has(ii) && console.warn(`Gameplay blocker "${ii}" registered twice; the newer one replaces it.`), mi.set(ii, ui), () => {
+       Lt = (tt, rt) => (gt.has(tt) && console.warn(`Gameplay blocker "${tt}" registered twice; the newer one replaces it.`), gt.set(tt, rt), () => {
```

#### 771. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8011` → after: `L7915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7915) · [Before (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8011)

```diff
-         return "inGame" === ei.c.get("gameState") && (!(0, Ri.q)() && (!Gi() && null === Ii(ii)))
+         return "inGame" === kt.e.get("gameState") && (!(0, St.s)() && (!Yt() && null === Dt(tt)))
```

#### 772. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8014` → after: `L7918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7918) · [Before (L8014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8014)

```diff
-   13363: (ii, ui, Ui) => {
+   13272: (tt, rt, Bt) => {
```

#### 773. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8016` → after: `L7920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7920) · [Before (L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8016)

```diff
-       b: () => Gi
+       d: () => Yt
```

#### 774. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8018-L8022` → after: `L7922-L7926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7922-L7926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7922-L7926) · [Before (L8018-L8022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8018-L8022)

```diff
-     var ei = Ui(22),
-       Ri = Ui(3043),
-       Wi = Ui(1803),
-       mi = Ui(1859),
-       li = Ui(6975);
+     var kt = Bt(13),
+       St = Bt(2991),
+       Nt = Bt(1781),
+       gt = Bt(1825),
+       Lt = Bt(6799);
```

#### 775. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8024` → after: `L7928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7928) · [Before (L8024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8024)

```diff
-       if ((0, mi.l)()) {
+       if ((0, gt.j)()) {
```

#### 776. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8030` → after: `L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7934) · [Before (L8030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8030)

```diff
-           }).getResult() || "inGame" !== ei.c.get("gameState")) return
+           }).getResult() || "inGame" !== kt.e.get("gameState")) return
```

#### 777. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8032-L8033` → after: `L7936-L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7936-L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7936-L7937) · [Before (L8032-L8033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8032-L8033)

```diff
-       const ii = await (0, li.b)();
-       "stay" !== ii && "inGame" === ei.c.get("gameState") && ("save" === ii && (0, li.g)(), (0, Ri.e)())
+       const tt = await (0, Lt.d)();
+       "stay" !== tt && "inGame" === kt.e.get("gameState") && ("save" === tt && (0, Lt.i)(), (0, St.h)())
```

#### 778. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8036` → after: `L7940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7940) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8036)

```diff
-   12562: (ii, ui, Ui) => {
+   12495: (tt, rt, Bt) => {
```

#### 779. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8040-L8041` → after: `L7945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7945) · [Before (L8040-L8041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8040-L8041)

```diff
-       I: () => di,
-       J: () => ni,
+       K: () => mt,
```

#### 780. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8046-L8049` → after: `L7948-L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7948-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7948-L7953) · [Before (L8046-L8049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8046-L8049)

```diff
-       V: () => Pi,
-       Z: () => Di,
-       bb: () => Ri,
-       e: () => Hi,
+       T: () => Wt,
+       W: () => Dt,
+       Y: () => nt,
+       _: () => Ut,
+       cb: () => St,
+       d: () => Ft,
```

#### 781. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8051-L8055` → after: `L7955-L7959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7955-L7959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7955-L7959) · [Before (L8051-L8055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8051-L8055)

```diff
-       hb: () => ti,
-       i: () => ji,
-       kb: () => ki,
-       m: () => vi,
-       nb: () => Vi,
+       g: () => bt,
+       jb: () => wt,
+       k: () => dt,
+       lb: () => ct,
+       n: () => Yt,
```

#### 782. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8057` → after: `L7961-L7962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7961-L7962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7961-L7962) · [Before (L8057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8057)

```diff
-       q: () => Gi,
+       qb: () => Qt,
+       r: () => Lt,
```

#### 783. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8059-L8061` → after: `L7964-L7965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R7964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L7964-L7965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L7964-L7965) · [Before (L8059-L8061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8059-L8061)

```diff
-       w: () => qi,
-       x: () => Yi,
-       z: () => Ti
+       v: () => Kt,
+       y: () => ht
```

#### 784. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8104` → after: `L8008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8008) · [Before (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8104)

```diff
-           return "linear" === ui ? Ui : Ui * Ui
+           return "linear" === rt ? Bt : Bt * Bt
```

#### 785. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8148` → after: `L8052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8052) · [Before (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8148)

```diff
-         return ii ? this.held ? !!(this.timing && ui >= this.nextFireMs) && (this.nextFireMs = ui + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = ui + (null !== (Ui = null === (ei = this.timing) || void 0 === ei ? void 0 : ei.in … [truncated]
+         return tt ? this.held ? !!(this.timing && rt >= this.nextFireMs) && (this.nextFireMs = rt + this.timing.intervalMs, !0) : (this.held = !0, this.timing = this.readTiming(), this.nextFireMs = rt + (null !== (Bt = null === (kt = this.timing) || void 0 === kt ? void 0 : kt.in … [truncated]
```

#### 786. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8168` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8072) · [Before (L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8168)

```diff
-         return ii !== this.direction && (this.timer.reset(), this.direction = ii), this.timer.update(null !== ii, ui) ? ii : null
+         return tt !== this.direction && (this.timer.reset(), this.direction = tt), this.timer.update(null !== tt, rt) ? tt : null
```

#### 787. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8175` → after: `L8079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8079) · [Before (L8175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8175)

```diff
-   13158: (ii, ui, Ui) => {
+   13042: (tt, rt, Bt) => {
```

#### 788. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8177-L8178` → after: `L8081-L8082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8081-L8082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8081-L8082) · [Before (L8177-L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8177-L8178)

```diff
-       c: () => Ri,
-       g: () => Wi
+       e: () => St,
+       i: () => Nt
```

#### 789. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8186` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8090) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8186)

```diff
-   13110: (ii, ui, Ui) => {
+   12990: (tt, rt, Bt) => {
```

#### 790. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8188-L8189` → after: `L8092-L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8092-L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8092-L8093) · [Before (L8188-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8188-L8189)

```diff
-       d: () => mi,
-       h: () => Wi
+       b: () => gt,
+       f: () => Nt
```

#### 791. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8191-L8194` → after: `L8095-L8098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8095-L8098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8095-L8098) · [Before (L8191-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8191-L8194)

```diff
-     var ei = Ui(12595),
-       Ri = Ui(12562);
-     const Wi = ii => (0, Ri.kb)(ii, (0, ei.i)().buttonRepeat),
-       mi = ii => new Ri.i((() => Wi(ii)))
+     var kt = Bt(12525),
+       St = Bt(12495);
+     const Nt = tt => (0, St.lb)(tt, (0, kt.e)().buttonRepeat),
+       gt = tt => new St.g((() => Nt(tt)))
```

#### 792. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8196` → after: `L8100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8100) · [Before (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8196)

```diff
-   12614: (ii, ui, Ui) => {
+   12540: (tt, rt, Bt) => {
```

#### 793. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8200` → after: `L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8104) · [Before (L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8200)

```diff
-       j: () => li
+       h: () => Lt
```

#### 794. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8202-L8204` → after: `L8106-L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8106-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8106-L8108) · [Before (L8202-L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8202-L8204)

```diff
-     var ei = Ui(31),
-       Ri = Ui(12595);
-     const Wi = (ii, ui) => "OpenShop" === ii ? "shop" === ui : "OpenLobbyLeaderboard" !== ii || "leaderboard" === ui;
+     var kt = Bt(19),
+       St = Bt(12525);
+     const Nt = (tt, rt) => "OpenShop" === tt ? "shop" === rt : "OpenLobbyLeaderboard" !== tt || "leaderboard" === rt;
```

#### 795. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8207` → after: `L8111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8111) · [Before (L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8207)

```diff
-         ii !== mi && (mi = ii, ei.h.dS(Ri.b, (0, Ri.i)()))
+         tt !== gt && (gt = tt, kt.g.Fx(St.b, (0, St.e)()))
```

#### 796. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8209` → after: `L8113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8113) · [Before (L8209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8209)

```diff
-       Gi = () => ((ii, ui) => "shop" === ii && ui ? "shop" : "leaderboard")((0, Ri.i)().leaderboardButton, mi)
+       Yt = () => ((tt, rt) => "shop" === tt && rt ? "shop" : "leaderboard")((0, St.e)().leaderboardButton, gt)
```

#### 797. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8211` → after: `L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8115) · [Before (L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8211)

```diff
-   12605: (ii, ui, Ui) => {
+   12537: (tt, rt, Bt) => {
```

#### 798. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8214-L8215` → after: `L8118-L8120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8118-L8120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8118-L8120) · [Before (L8214-L8215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8214-L8215)

```diff
-       B: () => li,
-       C: () => Oi,
+       Bb: () => Ct,
+       D: () => Yt,
+       Eb: () => Ot,
```

#### 799. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8220` → after: `L8124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8124) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8220)

```diff
-       N: () => Ii,
+       P: () => Ut,
```

#### 800. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8223-L8226` → after: `L8127-L8128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8127-L8128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8127-L8128) · [Before (L8223-L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8223-L8226)

```diff
-       V: () => di,
-       Z: () => Xi,
-       ab: () => Qi,
-       bb: () => Zi,
+       X: () => Dt,
+       _: () => ft,
```

#### 801. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8229-L8230` → after: `L8132-L8133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8132-L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8132-L8133) · [Before (L8229-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8229-L8230)

```diff
-       f: () => yi,
-       h: () => ki,
+       g: () => Vt,
+       i: () => ct,
```

#### 802. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8232-L8234` → after: `L8135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8135) · [Before (L8232-L8234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8232-L8234)

```diff
-       jb: () => Wi,
-       k: () => mi,
-       kb: () => ti,
+       lb: () => Wt,
```

#### 803. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8236` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8137) · [Before (L8236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8236)

```diff
-       nb: () => Ni,
+       mb: () => Mt,
```

#### 804. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8238` → after: `L8139-L8140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8139-L8140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8139-L8140) · [Before (L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8238)

```diff
-       pb: () => qi,
+       qb: () => Kt,
+       rb: () => yt,
```

#### 805. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8241` → after: `L8144-L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8144-L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8144-L8145) · [Before (L8241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8241)

```diff
-       z: () => vi
+       x: () => pt,
+       yb: () => wt
```

#### 806. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8243-L8244` → after: `L8147-L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8147-L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8147-L8148) · [Before (L8243-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8243-L8244)

```diff
-     var ei = Ui(12591),
-       Ri = Ui(12562);
+     var kt = Bt(12523),
+       St = Bt(12495);
```

#### 807. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8276` → after: `L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8180) · [Before (L8276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8276)

```diff
-       Si = ii => `${Math.round(ii)}%`,
+       xt = tt => `${Math.round(tt)}%`,
```

#### 808. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8278` → after: `L8182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8182) · [Before (L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8278)

```diff
-       Di = ii => `${ii.toFixed(1)}\xd7`,
+       Ut = tt => `${tt.toFixed(1)}\xd7`,
```

#### 809. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8483` → after: `L8387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8387) · [Before (L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8483)

```diff
-         const ei = ui - (null !== (Ui = this.startMs) && void 0 !== Ui ? Ui : ui) >= 250;
+         const kt = rt - (null !== (Bt = this.startMs) && void 0 !== Bt ? Bt : rt) >= 250;
```

#### 810. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8536` → after: `L8440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8440) · [Before (L8536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8536)

```diff
-   13188: (ii, ui, Ui) => {
+   13079: (tt, rt, Bt) => {
```

#### 811. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8538` → after: `L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8442) · [Before (L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8538)

```diff
-       b: () => Di,
+       c: () => Ut,
```

#### 812. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8540-L8543` → after: `L8444-L8447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8444-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8444-L8447) · [Before (L8540-L8543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8540-L8543)

```diff
-       g: () => Ri.i,
-       k: () => Ri.j,
-       n: () => Ri.n,
-       p: () => Ri.q
+       f: () => St.n,
+       h: () => St.r,
+       i: () => St.v,
+       m: () => St.z
```

#### 813. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8545-L8546` → after: `L8449-L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8449-L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8449-L8450) · [Before (L8545-L8546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8545-L8546)

```diff
-     var ei = Ui(3182),
-       Ri = Ui(1569);
+     var kt = Bt(3129),
+       St = Bt(1559);
```

#### 814. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8561` → after: `L8465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8465) · [Before (L8561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8561)

```diff
-             const Ui = (null !== (ei = ii[Wi]) && void 0 !== ei ? ei : 0) - (null !== (Ri = ui[Wi]) && void 0 !== Ri ? Ri : 0);
+             const Bt = (null !== (kt = tt[Nt]) && void 0 !== kt ? kt : 0) - (null !== (St = rt[Nt]) && void 0 !== St ? St : 0);
```

#### 815. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8574` → after: `L8478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8478) · [Before (L8574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8574)

```diff
-         return null !== (Ui = mi(ii.root, ui.root)) && void 0 !== Ui ? Ui : ii.order > ui.order
+         return null !== (Bt = gt(tt.root, rt.root)) && void 0 !== Bt ? Bt : tt.order > rt.order
```

#### 816. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8583-L8584` → after: `L8487-L8488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8487-L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8487-L8488) · [Before (L8583-L8584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8583-L8584)

```diff
-           Ui = "number" === typeof ui ? ui : null;
-         if (null !== Ui && Ui === vi && Si === (0, Ri.b)()) return Ii;
+           Bt = "number" === typeof rt ? rt : null;
+         if (null !== Bt && Bt === dt && xt === (0, St.d)()) return Dt;
```

#### 817. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8587-L8588` → after: `L8491-L8492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8491-L8492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8491-L8492) · [Before (L8587-L8588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8587-L8588)

```diff
-           Pi = [...document.querySelectorAll("[data-pad-covers]")].filter(ei.m);
-         for (const Ii of (0, Ri.f)()) {
+           nt = [...document.querySelectorAll("[data-pad-covers]")].filter(kt.t);
+         for (const Dt of (0, St.g)()) {
```

#### 818. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8590` → after: `L8494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8494) · [Before (L8590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8590)

```diff
-             ui = !!ii && (0, ei.m)(ii) && !Gi(ii, Pi);
+             rt = !!tt && (0, kt.t)(tt) && !Yt(tt, nt);
```

#### 819. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8599-L8600` → after: `L8503-L8504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8503-L8504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8503-L8504) · [Before (L8599-L8600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8599-L8600)

```diff
-         Ii = Wi, vi = Ui, Si = (0, Ri.b)();
-         for (const ei of mi)(0, Ri.h)(ei);
+         Dt = Nt, dt = Bt, xt = (0, St.d)();
+         for (const kt of gt)(0, St.k)(kt);
```

#### 820. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8608` → after: `L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8512) · [Before (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8608)

```diff
-   13199: (ii, ui, Ui) => {
+   13091: (tt, rt, Bt) => {
```

#### 821. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8610` → after: `L8514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8514) · [Before (L8610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8610)

```diff
-       c: () => Wi,
+       d: () => Nt,
```

#### 822. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8613` → after: `L8517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8517) · [Before (L8613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8613)

```diff
-     var ei = Ui(31);
+     var kt = Bt(19);
```

#### 823. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8619` → after: `L8523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8523) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8619)

```diff
-           "Air" === li && ei.h.dS(Ri)
+           "Air" === Lt && kt.g.Fx(St)
```

#### 824. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8624` → after: `L8528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8528) · [Before (L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8624)

```diff
-   13405: (ii, ui, Ui) => {
+   13329: (tt, rt, Bt) => {
```

#### 825. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8626-L8627` → after: `L8530-L8531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8530-L8531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8530-L8531) · [Before (L8626-L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8626-L8627)

```diff
-       d: () => li,
-       h: () => Gi
+       e: () => Lt,
+       f: () => Yt
```

#### 826. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8629-L8631` → after: `L8533-L8535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8533-L8535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8533-L8535) · [Before (L8629-L8631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8629-L8631)

```diff
-     var ei = Ui(22),
-       Ri = Ui(1771),
-       Wi = Ui(121);
+     var kt = Bt(13),
+       St = Bt(1759),
+       Nt = Bt(112);
```

#### 827. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8691` → after: `L8595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8595) · [Before (L8691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8691)

```diff
-           Ri = null !== ui && void 0 !== ui ? ui : ei.pattern;
+           St = null !== rt && void 0 !== rt ? rt : kt.pattern;
```

#### 828. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8694` → after: `L8598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8598) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8694)

```diff
-         Wi - this.lastAnyAt < 40 && ei.priority < this.playingPriority || Wi - (null !== (Ui = this.lastAt.get(ii)) && void 0 !== Ui ? Ui : -1 / 0) < ei.minGapMs || Wi < this.playingUntil && ei.priority < this.playingPriority || (this.lastAt.set(ii, Wi), this.lastAnyAt = Wi, this … [truncated]
+         Nt - this.lastAnyAt < 40 && kt.priority < this.playingPriority || Nt - (null !== (Bt = this.lastAt.get(tt)) && void 0 !== Bt ? Bt : -1 / 0) < kt.minGapMs || Nt < this.playingUntil && kt.priority < this.playingPriority || (this.lastAt.set(tt, Nt), this.lastAnyAt = Nt, this … [truncated]
```

#### 829. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8701` → after: `L8605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8605) · [Before (L8701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8701)

```diff
-       enabled: () => li() && ei.c.get("isTouchScreen") && ei.c.get("clientEscMenuOptions").vibration && !(0, Ri.d)()
+       enabled: () => Lt() && kt.e.get("isTouchScreen") && kt.e.get("clientEscMenuOptions").vibration && !(0, St.e)()
```

#### 830. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8704` → after: `L8608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8608) · [Before (L8704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8704)

```diff
-   13180: (ii, ui, Ui) => {
+   13071: (tt, rt, Bt) => {
```

#### 831. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8708` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8612) · [Before (L8708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8708)

```diff
-     var ei = Ui(1529);
+     var kt = Bt(1512);
```

#### 832. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8723` → after: `L8627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8627) · [Before (L8723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8723)

```diff
-   13329: (ii, ui, Ui) => {
+   13226: (tt, rt, Bt) => {
```

#### 833. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8726` → after: `L8630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8630) · [Before (L8726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8726)

```diff
-       f: () => Ri
+       g: () => St
```

#### 834. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8738` → after: `L8642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8642) · [Before (L8738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8738)

```diff
-   13250: (ii, ui, Ui) => {
+   13146: (tt, rt, Bt) => {
```

#### 835. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8759` → after: `L8663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8663) · [Before (L8759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8759)

```diff
-       const Ri = null !== (ei = Ui.excludedPlayers) && void 0 !== ei ? ei : [ui];
+       const St = null !== (kt = Bt.excludedPlayers) && void 0 !== kt ? kt : [rt];
```

#### 836. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8763-L8766` → after: `L8667-L8670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8667-L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8667-L8670) · [Before (L8763-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8763-L8766)

```diff
-       c: () => Wi,
-       e: () => Ri,
-       h: () => mi,
-       i: () => ei
+       b: () => Nt,
+       f: () => St,
+       i: () => gt,
+       j: () => kt
```

#### 837. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8769` → after: `L8673-L8769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8673-L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8673-L8769) · [Before (L8769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8769)

```diff
-   12659: (ii, ui, Ui) => {
+   12566: (tt, rt, Bt) => {
+     var kt = {
+       "./nintendo/A.svg": 12568,
+       "./nintendo/B.svg": 12571,
+       "./nintendo/Down.svg": 12575,
+       "./nintendo/Home.svg": 12579,
+       "./nintendo/LB.svg": 12583,
+       "./nintendo/LS.svg": 12586,
+       "./nintendo/LT.svg": 12593,
+       "./nintendo/Left.svg": 12598,
+       "./nintendo/LeftStick.svg": 12606,
+       "./nintendo/Menu.svg": 12608,
+       "./nintendo/RB.svg": 12615,
+       "./nintendo/RS.svg": 12620,
+       "./nintendo/RT.svg": 12624,
+       "./nintendo/Right.svg": 12627,
+ ... (81 more added lines; see GitHub link above)
```

#### 838. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8772` → after: `L8772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8772) · [Before (L8772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8772)

```diff
-   12664: (ii, ui, Ui) => {
+   12571: (tt, rt, Bt) => {
```

#### 839. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8775` → after: `L8775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8775) · [Before (L8775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8775)

```diff
-   12669: (ii, ui, Ui) => {
+   12575: (tt, rt, Bt) => {
```

#### 840. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8778` → after: `L8778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8778) · [Before (L8778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8778)

```diff
-   12677: (ii, ui, Ui) => {
+   12579: (tt, rt, Bt) => {
```

#### 841. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8781` → after: `L8781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8781) · [Before (L8781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8781)

```diff
-   12683: (ii, ui, Ui) => {
+   12583: (tt, rt, Bt) => {
```

#### 842. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8784` → after: `L8784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8784) · [Before (L8784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8784)

```diff
-   12687: (ii, ui, Ui) => {
+   12586: (tt, rt, Bt) => {
```

#### 843. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8787` → after: `L8787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8787) · [Before (L8787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8787)

```diff
-   12689: (ii, ui, Ui) => {
+   12593: (tt, rt, Bt) => {
```

#### 844. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8790` → after: `L8790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8790) · [Before (L8790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8790)

```diff
-   12697: (ii, ui, Ui) => {
+   12598: (tt, rt, Bt) => {
```

#### 845. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8793` → after: `L8793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8793) · [Before (L8793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8793)

```diff
-   12705: (ii, ui, Ui) => {
+   12606: (tt, rt, Bt) => {
```

#### 846. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8796` → after: `L8796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8796) · [Before (L8796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8796)

```diff
-   12714: (ii, ui, Ui) => {
+   12608: (tt, rt, Bt) => {
```

#### 847. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8799` → after: `L8799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8799) · [Before (L8799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8799)

```diff
-   12718: (ii, ui, Ui) => {
+   12615: (tt, rt, Bt) => {
```

#### 848. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8802` → after: `L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8802) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8802)

```diff
-   12723: (ii, ui, Ui) => {
+   12620: (tt, rt, Bt) => {
```

#### 849. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8805` → after: `L8805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8805) · [Before (L8805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8805)

```diff
-   12725: (ii, ui, Ui) => {
+   12624: (tt, rt, Bt) => {
```

#### 850. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8808` → after: `L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8808) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8808)

```diff
-   12729: (ii, ui, Ui) => {
+   12627: (tt, rt, Bt) => {
```

#### 851. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8811` → after: `L8811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8811) · [Before (L8811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8811)

```diff
-   12732: (ii, ui, Ui) => {
+   12634: (tt, rt, Bt) => {
```

#### 852. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8814` → after: `L8814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8814) · [Before (L8814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8814)

```diff
-   12735: (ii, ui, Ui) => {
+   12640: (tt, rt, Bt) => {
```

#### 853. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8817` → after: `L8817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8817) · [Before (L8817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8817)

```diff
-   12743: (ii, ui, Ui) => {
+   12648: (tt, rt, Bt) => {
```

#### 854. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8820` → after: `L8820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8820) · [Before (L8820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8820)

```diff
-   12747: (ii, ui, Ui) => {
+   12655: (tt, rt, Bt) => {
```

#### 855. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8823` → after: `L8823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8823) · [Before (L8823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8823)

```diff
-   12752: (ii, ui, Ui) => {
+   12659: (tt, rt, Bt) => {
```

#### 856. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8826` → after: `L8826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8826) · [Before (L8826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8826)

```diff
-   12759: (ii, ui, Ui) => {
+   12662: (tt, rt, Bt) => {
```

#### 857. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8829` → after: `L8829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8829) · [Before (L8829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8829)

```diff
-   12766: (ii, ui, Ui) => {
+   12666: (tt, rt, Bt) => {
```

#### 858. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8832` → after: `L8832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8832) · [Before (L8832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8832)

```diff
-   12773: (ii, ui, Ui) => {
+   12675: (tt, rt, Bt) => {
```

#### 859. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8835` → after: `L8835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8835) · [Before (L8835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8835)

```diff
-   12780: (ii, ui, Ui) => {
+   12681: (tt, rt, Bt) => {
```

#### 860. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8838` → after: `L8838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8838) · [Before (L8838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8838)

```diff
-   12787: (ii, ui, Ui) => {
+   12684: (tt, rt, Bt) => {
```

#### 861. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8841` → after: `L8841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8841) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8841)

```diff
-   12789: (ii, ui, Ui) => {
+   12686: (tt, rt, Bt) => {
```

#### 862. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8844` → after: `L8844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8844) · [Before (L8844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8844)

```diff
-   12793: (ii, ui, Ui) => {
+   12690: (tt, rt, Bt) => {
```

#### 863. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8847` → after: `L8847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8847) · [Before (L8847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8847)

```diff
-   12797: (ii, ui, Ui) => {
+   12692: (tt, rt, Bt) => {
```

#### 864. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8850` → after: `L8850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8850) · [Before (L8850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8850)

```diff
-   12805: (ii, ui, Ui) => {
+   12700: (tt, rt, Bt) => {
```

#### 865. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8853` → after: `L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8853) · [Before (L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8853)

```diff
-   12813: (ii, ui, Ui) => {
+   12706: (tt, rt, Bt) => {
```

#### 866. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8856` → after: `L8856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8856) · [Before (L8856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8856)

```diff
-   12818: (ii, ui, Ui) => {
+   12715: (tt, rt, Bt) => {
```

#### 867. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8859` → after: `L8859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8859) · [Before (L8859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8859)

```diff
-   12826: (ii, ui, Ui) => {
+   12721: (tt, rt, Bt) => {
```

#### 868. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8862` → after: `L8862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8862) · [Before (L8862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8862)

```diff
-   12832: (ii, ui, Ui) => {
+   12726: (tt, rt, Bt) => {
```

#### 869. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8865` → after: `L8865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8865) · [Before (L8865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8865)

```diff
-   12834: (ii, ui, Ui) => {
+   12731: (tt, rt, Bt) => {
```

#### 870. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8868` → after: `L8868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8868) · [Before (L8868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8868)

```diff
-   12836: (ii, ui, Ui) => {
+   12739: (tt, rt, Bt) => {
```

#### 871. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8871` → after: `L8871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8871) · [Before (L8871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8871)

```diff
-   12845: (ii, ui, Ui) => {
+   12741: (tt, rt, Bt) => {
```

#### 872. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8874` → after: `L8874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8874) · [Before (L8874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8874)

```diff
-   12852: (ii, ui, Ui) => {
+   12748: (tt, rt, Bt) => {
```

#### 873. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8877` → after: `L8877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8877) · [Before (L8877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8877)

```diff
-   12858: (ii, ui, Ui) => {
+   12755: (tt, rt, Bt) => {
```

#### 874. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8880` → after: `L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8880) · [Before (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8880)

```diff
-   12864: (ii, ui, Ui) => {
+   12760: (tt, rt, Bt) => {
```

#### 875. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8883` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8883) · [Before (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8883)

```diff
-   12871: (ii, ui, Ui) => {
+   12766: (tt, rt, Bt) => {
```

#### 876. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8886` → after: `L8886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8886) · [Before (L8886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8886)

```diff
-   12880: (ii, ui, Ui) => {
+   12771: (tt, rt, Bt) => {
```

#### 877. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8889` → after: `L8889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8889) · [Before (L8889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8889)

```diff
-   12884: (ii, ui, Ui) => {
+   12773: (tt, rt, Bt) => {
```

#### 878. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8892` → after: `L8892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8892) · [Before (L8892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8892)

```diff
-   12886: (ii, ui, Ui) => {
+   12779: (tt, rt, Bt) => {
```

#### 879. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8895` → after: `L8895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8895) · [Before (L8895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8895)

```diff
-   12891: (ii, ui, Ui) => {
+   12788: (tt, rt, Bt) => {
```

#### 880. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8898` → after: `L8898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8898) · [Before (L8898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8898)

```diff
-   12895: (ii, ui, Ui) => {
+   12792: (tt, rt, Bt) => {
```

#### 881. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8901` → after: `L8901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8901) · [Before (L8901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8901)

```diff
-   12899: (ii, ui, Ui) => {
+   12797: (tt, rt, Bt) => {
```

#### 882. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8904` → after: `L8904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8904) · [Before (L8904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8904)

```diff
-   12901: (ii, ui, Ui) => {
+   12803: (tt, rt, Bt) => {
```

#### 883. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8907` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8907) · [Before (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8907)

```diff
-   12910: (ii, ui, Ui) => {
+   12808: (tt, rt, Bt) => {
```

#### 884. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8910` → after: `L8910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8910) · [Before (L8910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8910)

```diff
-   12913: (ii, ui, Ui) => {
+   12816: (tt, rt, Bt) => {
```

#### 885. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8913` → after: `L8913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8913) · [Before (L8913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8913)

```diff
-   12918: (ii, ui, Ui) => {
+   12824: (tt, rt, Bt) => {
```

#### 886. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8916` → after: `L8916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8916) · [Before (L8916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8916)

```diff
-   12927: (ii, ui, Ui) => {
+   12832: (tt, rt, Bt) => {
```

#### 887. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8919` → after: `L8919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8919) · [Before (L8919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8919)

```diff
-   12935: (ii, ui, Ui) => {
+   12839: (tt, rt, Bt) => {
```

#### 888. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8922` → after: `L8922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8922) · [Before (L8922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8922)

```diff
-   12943: (ii, ui, Ui) => {
+   12847: (tt, rt, Bt) => {
```

#### 889. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8925` → after: `L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8925) · [Before (L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8925)

```diff
-   12948: (ii, ui, Ui) => {
+   12852: (tt, rt, Bt) => {
```

#### 890. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8928` → after: `L8928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8928) · [Before (L8928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8928)

```diff
-   12957: (ii, ui, Ui) => {
+   12859: (tt, rt, Bt) => {
```

#### 891. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8931` → after: `L8931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8931) · [Before (L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8931)

```diff
-   12963: (ii, ui, Ui) => {
+   12868: (tt, rt, Bt) => {
```

#### 892. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8934` → after: `L8934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8934) · [Before (L8934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8934)

```diff
-   12966: (ii, ui, Ui) => {
+   12877: (tt, rt, Bt) => {
```

#### 893. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8937` → after: `L8937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8937) · [Before (L8937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8937)

```diff
-   12974: (ii, ui, Ui) => {
+   12879: (tt, rt, Bt) => {
```

#### 894. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8940` → after: `L8940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8940) · [Before (L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8940)

```diff
-   12979: (ii, ui, Ui) => {
+   12881: (tt, rt, Bt) => {
```

#### 895. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8943` → after: `L8943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8943) · [Before (L8943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8943)

```diff
-   12988: (ii, ui, Ui) => {
+   12885: (tt, rt, Bt) => {
```

#### 896. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8946` → after: `L8946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8946) · [Before (L8946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8946)

```diff
-   12997: (ii, ui, Ui) => {
+   12889: (tt, rt, Bt) => {
```

#### 897. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8949` → after: `L8949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8949) · [Before (L8949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8949)

```diff
-   13005: (ii, ui, Ui) => {
+   12894: (tt, rt, Bt) => {
```

#### 898. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8952` → after: `L8952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8952) · [Before (L8952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8952)

```diff
-   13013: (ii, ui, Ui) => {
+   12900: (tt, rt, Bt) => {
```

#### 899. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8955` → after: `L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8955) · [Before (L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8955)

```diff
-   13018: (ii, ui, Ui) => {
+   12903: (tt, rt, Bt) => {
```

#### 900. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8958` → after: `L8958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8958) · [Before (L8958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8958)

```diff
-   13023: (ii, ui, Ui) => {
+   12911: (tt, rt, Bt) => {
```

#### 901. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8961` → after: `L8961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8961) · [Before (L8961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8961)

```diff
-   13027: (ii, ui, Ui) => {
+   12916: (tt, rt, Bt) => {
```

#### 902. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8964` → after: `L8964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8964) · [Before (L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8964)

```diff
-   13036: (ii, ui, Ui) => {
+   12922: (tt, rt, Bt) => {
```

#### 903. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8967` → after: `L8967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8967) · [Before (L8967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8967)

```diff
-   13045: (ii, ui, Ui) => {
+   12931: (tt, rt, Bt) => {
```

#### 904. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8970` → after: `L8970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8970) · [Before (L8970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8970)

```diff
-   13052: (ii, ui, Ui) => {
+   12938: (tt, rt, Bt) => {
```

#### 905. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8973` → after: `L8973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8973) · [Before (L8973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8973)

```diff
-   13057: (ii, ui, Ui) => {
+   12945: (tt, rt, Bt) => {
```

#### 906. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8976` → after: `L8976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8976) · [Before (L8976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8976)

```diff
-   13062: (ii, ui, Ui) => {
+   12948: (tt, rt, Bt) => {
```

#### 907. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8979` → after: `L8979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8979) · [Before (L8979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8979)

```diff
-   13071: (ii, ui, Ui) => {
+   12953: (tt, rt, Bt) => {
```

#### 908. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8982` → after: `L8982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8982) · [Before (L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8982)

```diff
-   13074: (ii, ui, Ui) => {
+   12956: (tt, rt, Bt) => {
```

#### 909. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8985` → after: `L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8985) · [Before (L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8985)

```diff
-   13082: (ii, ui, Ui) => {
+   12963: (tt, rt, Bt) => {
```

#### 910. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8988` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8988) · [Before (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8988)

```diff
-   13089: (ii, ui, Ui) => {
+   12970: (tt, rt, Bt) => {
```

#### 911. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8991` → after: `L8991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8991) · [Before (L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8991)

```diff
-   13095: (ii, ui, Ui) => {
+   12978: (tt, rt, Bt) => {
```

#### 912. `bundles/bloxd.io/chunks/js/controller.js` (Changed code · before: `L8994` → after: `L8994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2R8994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-d9a30fbbd80bb96ac8789dacd5b26b9c2a48e362897f5730faa77a51efae3ae2) · [After (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/controller.js#L8994) · [Before (L8994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/controller.js#L8994)

```diff
-   13099: (ii, ui, Ui) => {
+   12985: (tt, rt, Bt) => {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00)

#### 1. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L4)

```diff
-   10739: (ii, ui, Ui) => {
+   10725: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L9-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L15) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L9-L15)

```diff
-     var ei = Ui(2456),
-       Ri = Ui(121),
-       Wi = Ui(829),
-       mi = Ui(806),
-       li = Ui(10748),
-       Gi = Ui(1070),
-       Ii = Ui(10753);
+     var kt = Bt(2421),
+       St = Bt(112),
+       Nt = Bt(855),
+       gt = Bt(824),
+       Lt = Bt(10731),
+       Yt = Bt(1049),
+       Dt = Bt(10735);
```

#### 3. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L17` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L17) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L17)

```diff
-     const Si = (0, li.b)().then((ii => {
+     const xt = (0, Lt.d)().then((tt => {
```

#### 4. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L22-L25` → after: `L22-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L25) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L22-L25)

```diff
-       const ii = (0, mi.t)(),
-         ui = null !== ii && void 0 !== ii ? ii : (0, mi.k)(),
-         Ui = (0, mi.j)();
-       return [ui ? `webgl ${ui.vendor} / ${ui.renderer} (${ii?"the renderer's context":"a probe"})` : "webgl ?", Ui ? `webgpu adapter ${Ui.vendor||"?"}/${Ui.architecture||"?"}` : "webgpu adapter ?"].join("; ")
+       const tt = (0, gt.A)(),
+         rt = null !== tt && void 0 !== tt ? tt : (0, gt.s)(),
+         Bt = (0, gt.p)();
+       return [rt ? `webgl ${rt.vendor} / ${rt.renderer} (${tt?"the renderer's context":"a probe"})` : "webgl ?", Bt ? `webgpu adapter ${Bt.vendor||"?"}/${Bt.architecture||"?"}` : "webgpu adapter ?"].join("; ")
```

#### 5. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L32)

```diff
-         Xi = (0, Ii.k)({
+         it = (0, Dt.f)({
```

#### 6. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L36)

```diff
-           appIosVersion: Gi.p,
+           appIosVersion: Yt.o,
```

#### 7. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L39-L40)

```diff
-         Qi = (0, ei.s)(navigator.platform, navigator.maxTouchPoints, Wi.siteUsed, (0, Ri.getWebGpuSupported)());
-       return [`os ${Zi} ${Xi}; user agent's ${null!==(ii=Di.os.name)&&void 0!==ii?ii:"?"} ${null!==(ui=Di.os.version)&&void 0!==ui?ui:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,Ri.getPlatformType)()}`, `browser ${null!==(Ui=Di.browser.nam … [truncated]
+         Wt = (0, kt.n)(navigator.platform, navigator.maxTouchPoints, Nt.siteUsed, (0, St.getWebGpuSupported)());
+       return [`os ${Mt} ${it}; user agent's ${null!==(tt=Ut.os.name)&&void 0!==tt?tt:"?"} ${null!==(rt=Ut.os.version)&&void 0!==rt?rt:"?"}, platform ${navigator.platform}, touch points ${navigator.maxTouchPoints}, ${(0,St.getPlatformType)()}`, `browser ${null!==(Bt=Ut.browser.nam … [truncated]
```

#### 8. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L43)

```diff
-   10753: (ii, ui, Ui) => {
+   10735: (tt, rt, Bt) => {
```

#### 9. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L46-L49` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L47-L49) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L46-L49)

```diff
-       g: () => Si,
-       k: () => li,
-       l: () => mi,
-       n: () => Gi
+       f: () => Lt,
+       h: () => gt,
+       l: () => Yt
```

#### 10. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L51)

```diff
-     var ei = Ui(1058);
+     var kt = Bt(1037);
```

#### 11. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L68` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L68) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L68)

```diff
-         const ui = (0, ei.c)(ii.userAgent);
+         const rt = (0, kt.i)(tt.userAgent);
```

#### 12. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L92)

```diff
-           why: `the user agent says ${Wi}, frozen from iOS 26`
+           why: `the user agent says ${Nt}, frozen from iOS 26`
```

#### 13. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L111-L113` → after: `L111-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113) · [Before (L111-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L111-L113)

```diff
-       if ("none" === ui.source) return ui.why ? `? (${ui.why})` : "?";
-       const Ui = "client_hints" === ui.source && "windows" === ii.os ? `${Gi(ui.version)}, ` : "";
-       return `${ui.version} (${Ui}${Wi[ui.source]})`
+       if ("none" === rt.source) return rt.why ? `? (${rt.why})` : "?";
+       const Bt = "client_hints" === rt.source && "windows" === tt.os ? `${Yt(rt.version)}, ` : "";
+       return `${rt.version} (${Bt}${Nt[rt.source]})`
```

#### 14. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L123` → after: `L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L123)

```diff
-       return (null !== (ui = ii.fullVersionList) && void 0 !== ui ? ui : []).filter((ii => {
+       return (null !== (rt = tt.fullVersionList) && void 0 !== rt ? rt : []).filter((tt => {
```

#### 15. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L139-L140` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140) · [Before (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L139-L140)

```diff
-         }))) && void 0 !== ui ? ui : Ui[0];
-       return null !== ei && void 0 !== ei ? ei : null
+         }))) && void 0 !== rt ? rt : Bt[0];
+       return null !== kt && void 0 !== kt ? kt : null
```

#### 16. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L149` → after: `L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L149)

```diff
-         return `${ui} ${Ui}`
+         return `${rt} ${Bt}`
```

#### 17. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L151)

```diff
-       return `${ii.platform} ${ii.platformVersion||"?"}, ${ui.join(", ")||"?"}, ${ii.architecture||"?"} ${ii.bitness||"?"}-bit, model ${ii.model||"?"}, mobile ${ii.mobile}`
+       return `${tt.platform} ${tt.platformVersion||"?"}, ${rt.join(", ")||"?"}, ${tt.architecture||"?"} ${tt.bitness||"?"}-bit, model ${tt.model||"?"}, mobile ${tt.mobile}`
```

#### 18. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L154)

```diff
-   10748: (ii, ui, Ui) => {
+   10731: (tt, rt, Bt) => {
```

#### 19. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L156)

```diff
-       b: () => Ri
+       d: () => St
```

#### 20. `bundles/bloxd.io/chunks/js/debugDeviceHeader.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-be2e5ebdd1175a4133666d3be8f85cbc8926dd97f2c0780d5a18ee847301ec00) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/debugDeviceHeader.js#L166)

```diff
-           return `failed (${String(ii)})`
+           return `failed (${String(tt)})`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (4rici8.5a649d89 → bh5xp.f7492d1c)

- **File**: `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (4624 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064)

#### 1. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4-L4929` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4) · [Before (L4-L4929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4-L4929)

```diff
-   33528: (ii, ui, Ui) => {
-     var ei = {
-       "./Player_Atlas.png": 32432,
-       "./astro_set_1_attachable.png": 32435,
-       "./astro_set_2_attachable.png": 32444,
-       "./astro_set_3_attachable.png": 32453,
-       "./astro_set_4_attachable.png": 32461,
-       "./beaver_lumberjack.png": 32467,
-       "./bee_set_1_attachable.png": 32474,
-       "./bee_set_2_attachable.png": 32483,
-       "./bee_set_3_attachable_blue.png": 32489,
-       "./bee_set_3_attachable_green.png": 32498,
-       "./bee_set_3_attachable_red.png": 32506,
-       "./bee_set_4_attachable.png": 32510,
-       "./bubbles_attachables.png": 32514,
-       "./bubbles_leg.png": 32520,
- ... (4910 more removed lines; see GitHub link above)
+   13690: (tt, rt, Bt) => {
```

#### 2. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4931` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L6) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4931)

```diff
-       blockMetadata: () => mi.n,
+       blockMetadata: () => gt.k,
```

#### 3. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4935` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L10) · [Before (L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4935)

```diff
-       textureNameToIndex: () => mi.A
+       textureNameToIndex: () => gt.u
```

#### 4. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4937-L4941` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L12-L16) · [Before (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4937-L4941)

```diff
-     var ei = Ui(6473),
-       Ri = Ui(38881),
-       Wi = Ui(1478),
-       mi = Ui(10003),
-       li = Ui(451);
+     var kt = Bt(6317),
+       St = Bt(38941),
+       Nt = Bt(1465),
+       gt = Bt(9997),
+       Lt = Bt(463);
```

#### 5. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4943-L4944` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L18-L19) · [Before (L4943-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4943-L4944)

```diff
-       block: ii => Ui(13828)(`./${ii}.png`),
-       item: ii => Ui(21585)(`./${ii}.png`)
+       block: tt => Bt(13697)(`./${tt}.png`),
+       item: tt => Bt(21400)(`./${tt}.png`)
```

#### 6. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4950` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L25) · [Before (L4950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4950)

```diff
-         if (ui === ei.h.BLOCK) Ri = {
+         if (rt === kt.f.BLOCK) St = {
```

#### 7. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4954` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L29) · [Before (L4954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4954)

```diff
-         else if (ui === ei.h.ITEM) Ri = {
+         else if (rt === kt.f.ITEM) St = {
```

#### 8. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4958` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L33) · [Before (L4958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4958)

```diff
-         else if (ui === ei.h.ICON) Ri = {
+         else if (rt === kt.f.ICON) St = {
```

#### 9. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4960` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L35) · [Before (L4960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4960)

```diff
-           url: Ui(31256)(`./${ii}.png`)
+           url: Bt(31016)(`./${tt}.png`)
```

#### 10. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4962` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L37) · [Before (L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4962)

```diff
-         else if (ui === ei.h.LIFEFORM_ATLAS) {
+         else if (rt === kt.f.LIFEFORM_ATLAS) {
```

#### 11. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4964` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L39) · [Before (L4964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4964)

```diff
-           for (const Ui of li.l)
+           for (const Bt of Lt.g)
```

#### 12. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4970` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L45) · [Before (L4970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4970)

```diff
-             url: Ui(31726)(`./${ui}/${ii}.png`)
+             url: Bt(31570)(`./${rt}/${tt}.png`)
```

#### 13. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4972` → after: `L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L47) · [Before (L4972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4972)

```diff
-         } else ui === ei.h.PLAYER_ASSET && (Ri = {
+         } else rt === kt.f.PLAYER_ASSET && (St = {
```

#### 14. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4974` → after: `L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L49) · [Before (L4974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4974)

```diff
-           url: Ui(33528)(`./${ii}.png`)
+           url: Bt(33348)(`./${tt}.png`)
```

#### 15. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4977` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L52) · [Before (L4977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4977)

```diff
-         throw new Error(`Default texture for ${ii} not found`)
+         throw new Error(`Default texture for ${tt} not found`)
```

#### 16. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4985-L4986` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L60-L61) · [Before (L4985-L4986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4985-L4986)

```diff
-         if (ui === ei.e.BLOCK) {
-           const ui = Ui(33536)(`./${ii}.glb`);
+         if (rt === kt.d.BLOCK) {
+           const rt = Bt(33351)(`./${tt}.glb`);
```

#### 17. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4991` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L66) · [Before (L4991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4991)

```diff
-         } else if (ui === ei.e.ITEM) Ri = {
+         } else if (rt === kt.d.ITEM) St = {
```

#### 18. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4993` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L68) · [Before (L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4993)

```diff
-           url: `${Wi.clientSideServerUrls.staticUrl}/models/${ii}.glb`
+           url: `${Nt.clientSideServerUrls.staticUrl}/models/${tt}.glb`
```

#### 19. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L4995-L4996` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L70-L71) · [Before (L4995-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L4995-L4996)

```diff
-         else if (ui === ei.e.LIFEFORM) {
-           const ui = Ui(37974)(`./${ii}.glb`);
+         else if (rt === kt.d.LIFEFORM) {
+           const rt = Bt(37999)(`./${tt}.glb`);
```

#### 20. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5003` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L78) · [Before (L5003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5003)

```diff
-         throw new Error(`Default model for ${ii} not found`)
+         throw new Error(`Default model for ${tt} not found`)
```

#### 21. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5009` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L84) · [Before (L5009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5009)

```diff
-       return Ri.i[ii]
+       return St.l[tt]
```

#### 22. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5012` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L87) · [Before (L5012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5012)

```diff
-   38881: (ii, ui, Ui) => {
+   38941: (tt, rt, Bt) => {
```

#### 23. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5015-L5018` → after: `L90-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L90-L93) · [Before (L5015-L5018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5015-L5018)

```diff
-       c: () => li,
-       d: () => mi,
-       e: () => Ri,
-       i: () => ei
+       f: () => Lt,
+       h: () => gt,
+       k: () => St,
+       l: () => kt
```

#### 24. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5112` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L187) · [Before (L5112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5112)

```diff
-   10132: (ii, ui, Ui) => {
+   10115: (tt, rt, Bt) => {
```

#### 25. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5114-L5115` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L189-L190) · [Before (L5114-L5115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5114-L5115)

```diff
-       e: () => Ri,
-       h: () => Wi
+       c: () => St,
+       e: () => Nt
```

#### 26. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5117` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L192) · [Before (L5117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5117)

```diff
-     var ei = Ui(10042);
+     var kt = Bt(10033);
```

#### 27. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5119` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L194) · [Before (L5119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5119)

```diff
-       Wi = Object.freeze(new ei.f(Ri, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
+       Nt = Object.freeze(new kt.d(St, 0, "", null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null, null))
```

#### 28. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5121` → after: `L196-L5121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L196-L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L196-L5121) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5121)

```diff
-   31728: ii => {
+   33348: (tt, rt, Bt) => {
+     var kt = {
+       "./Player_Atlas.png": 32291,
+       "./astro_set_1_attachable.png": 32295,
+       "./astro_set_2_attachable.png": 32302,
+       "./astro_set_3_attachable.png": 32307,
+       "./astro_set_4_attachable.png": 32310,
+       "./beaver_lumberjack.png": 32319,
+       "./bee_set_1_attachable.png": 32328,
+       "./bee_set_2_attachable.png": 32333,
+       "./bee_set_3_attachable_blue.png": 32339,
+       "./bee_set_3_attachable_green.png": 32344,
+       "./bee_set_3_attachable_red.png": 32347,
+       "./bee_set_4_attachable.png": 32356,
+       "./bubbles_attachables.png": 32359,
+       "./bubbles_leg.png": 32367,
+ ... (4910 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5124` → after: `L5124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124) · [Before (L5124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5124)

```diff
-   37976: ii => {
+   38002: tt => {
```

#### 30. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5127` → after: `L5127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127) · [Before (L5127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5127)

```diff
-   37985: ii => {
+   38010: tt => {
```

#### 31. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5130` → after: `L5130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130) · [Before (L5130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5130)

```diff
-   31736: ii => {
+   31584: tt => {
```

#### 32. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5133` → after: `L5133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133) · [Before (L5133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5133)

```diff
-   31738: ii => {
+   31587: tt => {
```

#### 33. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5136` → after: `L5136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136) · [Before (L5136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5136)

```diff
-   37988: ii => {
+   38018: tt => {
```

#### 34. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5139` → after: `L5139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139) · [Before (L5139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5139)

```diff
-   37994: ii => {
+   38025: tt => {
```

#### 35. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5142` → after: `L5142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5142)

```diff
-   31745: ii => {
+   31592: tt => {
```

#### 36. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5145` → after: `L5145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145) · [Before (L5145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5145)

```diff
-   31747: ii => {
+   31597: tt => {
```

#### 37. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5148` → after: `L5148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148) · [Before (L5148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5148)

```diff
-   31751: ii => {
+   31601: tt => {
```

#### 38. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5151` → after: `L5151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151) · [Before (L5151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5151)

```diff
-   37996: ii => {
+   38027: tt => {
```

#### 39. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5154` → after: `L5154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154) · [Before (L5154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5154)

```diff
-   31757: ii => {
+   31606: tt => {
```

#### 40. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5157` → after: `L5157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157) · [Before (L5157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5157)

```diff
-   31766: ii => {
+   31614: tt => {
```

#### 41. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5160` → after: `L5160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160) · [Before (L5160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5160)

```diff
-   38e3: ii => {
+   38036: tt => {
```

#### 42. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5163` → after: `L5163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163) · [Before (L5163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5163)

```diff
-   38004: ii => {
+   38038: tt => {
```

#### 43. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5166` → after: `L5166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166) · [Before (L5166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5166)

```diff
-   31772: ii => {
+   31617: tt => {
```

#### 44. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5169` → after: `L5169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169) · [Before (L5169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5169)

```diff
-   31778: ii => {
+   31625: tt => {
```

#### 45. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5172` → after: `L5172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172) · [Before (L5172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5172)

```diff
-   31780: ii => {
+   31628: tt => {
```

#### 46. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5175` → after: `L5175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175) · [Before (L5175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5175)

```diff
-   31782: ii => {
+   31631: tt => {
```

#### 47. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5178` → after: `L5178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178) · [Before (L5178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5178)

```diff
-   38011: ii => {
+   38047: tt => {
```

#### 48. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5181` → after: `L5181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181) · [Before (L5181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5181)

```diff
-   31791: ii => {
+   31635: tt => {
```

#### 49. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5184` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184) · [Before (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5184)

```diff
-   31799: ii => {
+   31637: tt => {
```

#### 50. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5187` → after: `L5187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187) · [Before (L5187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5187)

```diff
-   31807: ii => {
+   31639: tt => {
```

#### 51. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5190` → after: `L5190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190) · [Before (L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5190)

```diff
-   38019: ii => {
+   38049: tt => {
```

#### 52. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5193` → after: `L5193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193) · [Before (L5193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5193)

```diff
-   38022: ii => {
+   38058: tt => {
```

#### 53. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5196` → after: `L5196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196) · [Before (L5196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5196)

```diff
-   31814: ii => {
+   31645: tt => {
```

#### 54. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5199` → after: `L5199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199) · [Before (L5199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5199)

```diff
-   31823: ii => {
+   31648: tt => {
```

#### 55. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5202` → after: `L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202) · [Before (L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5202)

```diff
-   38028: ii => {
+   38063: tt => {
```

#### 56. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5205` → after: `L5205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205) · [Before (L5205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5205)

```diff
-   31830: ii => {
+   31654: tt => {
```

#### 57. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5208` → after: `L5208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208) · [Before (L5208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5208)

```diff
-   31834: ii => {
+   31656: tt => {
```

#### 58. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5211` → after: `L5211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211) · [Before (L5211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5211)

```diff
-   31836: ii => {
+   31658: tt => {
```

#### 59. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5214` → after: `L5214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214) · [Before (L5214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5214)

```diff
-   31840: ii => {
+   31667: tt => {
```

#### 60. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5217` → after: `L5217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217) · [Before (L5217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5217)

```diff
-   38030: ii => {
+   38072: tt => {
```

#### 61. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5220` → after: `L5220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220) · [Before (L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5220)

```diff
-   31845: ii => {
+   31675: tt => {
```

#### 62. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5223` → after: `L5223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223) · [Before (L5223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5223)

```diff
-   31854: ii => {
+   31683: tt => {
```

#### 63. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5226` → after: `L5226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226) · [Before (L5226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5226)

```diff
-   31856: ii => {
+   31689: tt => {
```

#### 64. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5229` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229) · [Before (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5229)

```diff
-   38033: ii => {
+   38080: tt => {
```

#### 65. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5232` → after: `L5232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232) · [Before (L5232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5232)

```diff
-   31859: ii => {
+   31693: tt => {
```

#### 66. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5235` → after: `L5235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235) · [Before (L5235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5235)

```diff
-   31868: ii => {
+   31701: tt => {
```

#### 67. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5238` → after: `L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238) · [Before (L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5238)

```diff
-   31877: ii => {
+   31704: tt => {
```

#### 68. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5241` → after: `L5241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241) · [Before (L5241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5241)

```diff
-   38036: ii => {
+   38089: tt => {
```

#### 69. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5244` → after: `L5244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244) · [Before (L5244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5244)

```diff
-   31884: ii => {
+   31713: tt => {
```

#### 70. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5247` → after: `L5247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247) · [Before (L5247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5247)

```diff
-   31891: ii => {
+   31721: tt => {
```

#### 71. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5250` → after: `L5250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250) · [Before (L5250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5250)

```diff
-   38039: ii => {
+   38096: tt => {
```

#### 72. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5253` → after: `L5253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5253)

```diff
-   31894: ii => {
+   31728: tt => {
```

#### 73. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5256` → after: `L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256) · [Before (L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5256)

```diff
-   31899: ii => {
+   31737: tt => {
```

#### 74. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5259` → after: `L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259) · [Before (L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5259)

```diff
-   31904: ii => {
+   31746: tt => {
```

#### 75. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5262` → after: `L5262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262) · [Before (L5262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5262)

```diff
-   31908: ii => {
+   31755: tt => {
```

#### 76. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5265` → after: `L5265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5265)

```diff
-   31912: ii => {
+   31758: tt => {
```

#### 77. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5268` → after: `L5268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268) · [Before (L5268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5268)

```diff
-   31919: ii => {
+   31760: tt => {
```

#### 78. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5271` → after: `L5271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271) · [Before (L5271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5271)

```diff
-   31921: ii => {
+   31767: tt => {
```

#### 79. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5274` → after: `L5274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274) · [Before (L5274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5274)

```diff
-   31926: ii => {
+   31774: tt => {
```

#### 80. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5277` → after: `L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277) · [Before (L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5277)

```diff
-   31929: ii => {
+   31781: tt => {
```

#### 81. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5280` → after: `L5280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280) · [Before (L5280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5280)

```diff
-   38044: ii => {
+   38098: tt => {
```

#### 82. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5283` → after: `L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283) · [Before (L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5283)

```diff
-   38047: ii => {
+   38104: tt => {
```

#### 83. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5286` → after: `L5286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286) · [Before (L5286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5286)

```diff
-   31937: ii => {
+   31787: tt => {
```

#### 84. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5289` → after: `L5289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289) · [Before (L5289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5289)

```diff
-   31939: ii => {
+   31795: tt => {
```

#### 85. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5292` → after: `L5292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292) · [Before (L5292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5292)

```diff
-   31944: ii => {
+   31802: tt => {
```

#### 86. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5295` → after: `L5295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295) · [Before (L5295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5295)

```diff
-   31952: ii => {
+   31805: tt => {
```

#### 87. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5298` → after: `L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298) · [Before (L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5298)

```diff
-   31960: ii => {
+   31807: tt => {
```

#### 88. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5301` → after: `L5301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301) · [Before (L5301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5301)

```diff
-   38051: ii => {
+   38106: tt => {
```

#### 89. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5304` → after: `L5304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304) · [Before (L5304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5304)

```diff
-   31969: ii => {
+   31814: tt => {
```

#### 90. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5307` → after: `L5307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307) · [Before (L5307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5307)

```diff
-   31971: ii => {
+   31821: tt => {
```

#### 91. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5310` → after: `L5310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310) · [Before (L5310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5310)

```diff
-   38053: ii => {
+   38111: tt => {
```

#### 92. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5313` → after: `L5313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313) · [Before (L5313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5313)

```diff
-   31980: ii => {
+   31824: tt => {
```

#### 93. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5316` → after: `L5316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316) · [Before (L5316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5316)

```diff
-   31983: ii => {
+   31828: tt => {
```

#### 94. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5319` → after: `L5319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319) · [Before (L5319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5319)

```diff
-   38060: ii => {
+   38118: tt => {
```

#### 95. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5322` → after: `L5322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5322)

```diff
-   31986: ii => {
+   31834: tt => {
```

#### 96. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5325` → after: `L5325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325) · [Before (L5325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5325)

```diff
-   31991: ii => {
+   31838: tt => {
```

#### 97. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5328` → after: `L5328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328) · [Before (L5328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5328)

```diff
-   38065: ii => {
+   38120: tt => {
```

#### 98. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5331` → after: `L5331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331) · [Before (L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5331)

```diff
-   32e3: ii => {
+   31843: tt => {
```

#### 99. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5334` → after: `L5334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5334)

```diff
-   32004: ii => {
+   31847: tt => {
```

#### 100. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5337` → after: `L5337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5337)

```diff
-   38071: ii => {
+   38122: tt => {
```

#### 101. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5340` → after: `L5340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340) · [Before (L5340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5340)

```diff
-   32011: ii => {
+   31849: tt => {
```

#### 102. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5343` → after: `L5343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343) · [Before (L5343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5343)

```diff
-   32016: ii => {
+   31853: tt => {
```

#### 103. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5346` → after: `L5346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5346)

```diff
-   32023: ii => {
+   31856: tt => {
```

#### 104. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5349` → after: `L5349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349) · [Before (L5349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5349)

```diff
-   32031: ii => {
+   31863: tt => {
```

#### 105. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5352` → after: `L5352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352) · [Before (L5352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5352)

```diff
-   32039: ii => {
+   31868: tt => {
```

#### 106. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5355` → after: `L5355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355) · [Before (L5355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5355)

```diff
-   32047: ii => {
+   31876: tt => {
```

#### 107. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5358` → after: `L5358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358) · [Before (L5358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5358)

```diff
-   32055: ii => {
+   31885: tt => {
```

#### 108. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5361` → after: `L5361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361) · [Before (L5361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5361)

```diff
-   32058: ii => {
+   31890: tt => {
```

#### 109. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5364` → after: `L5364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364) · [Before (L5364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5364)

```diff
-   32067: ii => {
+   31893: tt => {
```

#### 110. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5367` → after: `L5367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367) · [Before (L5367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5367)

```diff
-   32071: ii => {
+   31901: tt => {
```

#### 111. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5370` → after: `L5370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370) · [Before (L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5370)

```diff
-   32079: ii => {
+   31903: tt => {
```

#### 112. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5373` → after: `L5373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373) · [Before (L5373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5373)

```diff
-   32086: ii => {
+   31907: tt => {
```

#### 113. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5376` → after: `L5376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5376)

```diff
-   38074: ii => {
+   38126: tt => {
```

#### 114. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5379` → after: `L5379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379) · [Before (L5379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5379)

```diff
-   32095: ii => {
+   31913: tt => {
```

#### 115. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5382` → after: `L5382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382) · [Before (L5382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5382)

```diff
-   32102: ii => {
+   31915: tt => {
```

#### 116. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5385` → after: `L5385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385) · [Before (L5385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5385)

```diff
-   32104: ii => {
+   31919: tt => {
```

#### 117. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5388` → after: `L5388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388) · [Before (L5388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5388)

```diff
-   32109: ii => {
+   31923: tt => {
```

#### 118. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5391` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391) · [Before (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5391)

```diff
-   32116: ii => {
+   31927: tt => {
```

#### 119. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5394` → after: `L5394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394) · [Before (L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5394)

```diff
-   32125: ii => {
+   31933: tt => {
```

#### 120. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5397` → after: `L5397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397) · [Before (L5397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5397)

```diff
-   38082: ii => {
+   38132: tt => {
```

#### 121. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5400` → after: `L5400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400) · [Before (L5400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5400)

```diff
-   32129: ii => {
+   31936: tt => {
```

#### 122. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5403` → after: `L5403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403) · [Before (L5403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5403)

```diff
-   32131: ii => {
+   31943: tt => {
```

#### 123. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5406` → after: `L5406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5406)

```diff
-   32134: ii => {
+   31951: tt => {
```

#### 124. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5409` → after: `L5409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409) · [Before (L5409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5409)

```diff
-   32142: ii => {
+   31955: tt => {
```

#### 125. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5412` → after: `L5412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5412)

```diff
-   32145: ii => {
+   31963: tt => {
```

#### 126. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5415` → after: `L5415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415) · [Before (L5415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5415)

```diff
-   32149: ii => {
+   31966: tt => {
```

#### 127. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5418` → after: `L5418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418) · [Before (L5418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5418)

```diff
-   32156: ii => {
+   31970: tt => {
```

#### 128. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5421` → after: `L5421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421) · [Before (L5421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5421)

```diff
-   32161: ii => {
+   31978: tt => {
```

#### 129. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5424` → after: `L5424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424) · [Before (L5424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5424)

```diff
-   32165: ii => {
+   31980: tt => {
```

#### 130. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5427` → after: `L5427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427) · [Before (L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5427)

```diff
-   38090: ii => {
+   38138: tt => {
```

#### 131. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5430` → after: `L5430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430) · [Before (L5430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5430)

```diff
-   38097: ii => {
+   38141: tt => {
```

#### 132. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5433` → after: `L5433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433) · [Before (L5433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5433)

```diff
-   32168: ii => {
+   31983: tt => {
```

#### 133. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5436` → after: `L5436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436) · [Before (L5436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5436)

```diff
-   32173: ii => {
+   31986: tt => {
```

#### 134. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5439` → after: `L5439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439) · [Before (L5439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5439)

```diff
-   38100: ii => {
+   38144: tt => {
```

#### 135. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5442` → after: `L5442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442) · [Before (L5442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5442)

```diff
-   38103: ii => {
+   38149: tt => {
```

#### 136. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5445` → after: `L5445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445) · [Before (L5445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5445)

```diff
-   32179: ii => {
+   31989: tt => {
```

#### 137. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5448` → after: `L5448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448) · [Before (L5448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5448)

```diff
-   32181: ii => {
+   31998: tt => {
```

#### 138. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5451` → after: `L5451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451) · [Before (L5451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5451)

```diff
-   38105: ii => {
+   38151: tt => {
```

#### 139. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5454` → after: `L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5454)

```diff
-   38114: ii => {
+   38158: tt => {
```

#### 140. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5457` → after: `L5457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5457)

```diff
-   32186: ii => {
+   32006: tt => {
```

#### 141. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5460` → after: `L5460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460) · [Before (L5460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5460)

```diff
-   32191: ii => {
+   32011: tt => {
```

#### 142. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5463` → after: `L5463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5463)

```diff
-   32196: ii => {
+   32017: tt => {
```

#### 143. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5466` → after: `L5466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5466)

```diff
-   32199: ii => {
+   32025: tt => {
```

#### 144. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5469` → after: `L5469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469) · [Before (L5469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5469)

```diff
-   32201: ii => {
+   32030: tt => {
```

#### 145. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5472` → after: `L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472) · [Before (L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5472)

```diff
-   32205: ii => {
+   32033: tt => {
```

#### 146. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5475` → after: `L5475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475) · [Before (L5475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5475)

```diff
-   32207: ii => {
+   32035: tt => {
```

#### 147. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5478` → after: `L5478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478) · [Before (L5478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5478)

```diff
-   32211: ii => {
+   32037: tt => {
```

#### 148. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5481` → after: `L5481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481) · [Before (L5481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5481)

```diff
-   32217: ii => {
+   32041: tt => {
```

#### 149. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5484` → after: `L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484) · [Before (L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5484)

```diff
-   38116: ii => {
+   38162: tt => {
```

#### 150. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5487` → after: `L5487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487) · [Before (L5487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5487)

```diff
-   38122: ii => {
+   38164: tt => {
```

#### 151. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5490` → after: `L5490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490) · [Before (L5490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5490)

```diff
-   32222: ii => {
+   32050: tt => {
```

#### 152. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5493` → after: `L5493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493) · [Before (L5493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5493)

```diff
-   32227: ii => {
+   32052: tt => {
```

#### 153. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5496` → after: `L5496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496) · [Before (L5496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5496)

```diff
-   32232: ii => {
+   32058: tt => {
```

#### 154. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5499` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499) · [Before (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5499)

```diff
-   32235: ii => {
+   32067: tt => {
```

#### 155. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5502` → after: `L5502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502) · [Before (L5502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5502)

```diff
-   32239: ii => {
+   32076: tt => {
```

#### 156. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5505` → after: `L5505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505) · [Before (L5505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5505)

```diff
-   32246: ii => {
+   32084: tt => {
```

#### 157. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5508` → after: `L5508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508) · [Before (L5508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5508)

```diff
-   38130: ii => {
+   38171: tt => {
```

#### 158. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5511` → after: `L5511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511) · [Before (L5511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5511)

```diff
-   32250: ii => {
+   32092: tt => {
```

#### 159. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5514` → after: `L5514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514) · [Before (L5514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5514)

```diff
-   32253: ii => {
+   32098: tt => {
```

#### 160. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5517` → after: `L5517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5517)

```diff
-   32256: ii => {
+   32100: tt => {
```

#### 161. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5520` → after: `L5520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5520)

```diff
-   38132: ii => {
+   38173: tt => {
```

#### 162. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5523` → after: `L5523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5523)

```diff
-   32258: ii => {
+   32103: tt => {
```

#### 163. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5526` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526) · [Before (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5526)

```diff
-   32262: ii => {
+   32110: tt => {
```

#### 164. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5529` → after: `L5529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529) · [Before (L5529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5529)

```diff
-   32264: ii => {
+   32116: tt => {
```

#### 165. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5532` → after: `L5532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532) · [Before (L5532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5532)

```diff
-   32268: ii => {
+   32118: tt => {
```

#### 166. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5535` → after: `L5535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535) · [Before (L5535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5535)

```diff
-   32275: ii => {
+   32123: tt => {
```

#### 167. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5538` → after: `L5538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538) · [Before (L5538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5538)

```diff
-   32284: ii => {
+   32131: tt => {
```

#### 168. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5541` → after: `L5541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541) · [Before (L5541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5541)

```diff
-   32288: ii => {
+   32135: tt => {
```

#### 169. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5544` → after: `L5544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544) · [Before (L5544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5544)

```diff
-   38134: ii => {
+   38175: tt => {
```

#### 170. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5547` → after: `L5547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547) · [Before (L5547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5547)

```diff
-   32292: ii => {
+   32142: tt => {
```

#### 171. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5550` → after: `L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550) · [Before (L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5550)

```diff
-   32296: ii => {
+   32145: tt => {
```

#### 172. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5553` → after: `L5553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553) · [Before (L5553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5553)

```diff
-   32298: ii => {
+   32149: tt => {
```

#### 173. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5556` → after: `L5556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5556) · [Before (L5556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5556)

```diff
-   32303: ii => {
+   32152: tt => {
```

#### 174. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5559` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5559) · [Before (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5559)

```diff
-   32311: ii => {
+   32161: tt => {
```

#### 175. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5562` → after: `L5562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5562) · [Before (L5562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5562)

```diff
-   32317: ii => {
+   32165: tt => {
```

#### 176. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5565` → after: `L5565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5565) · [Before (L5565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5565)

```diff
-   32321: ii => {
+   32168: tt => {
```

#### 177. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5568` → after: `L5568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5568) · [Before (L5568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5568)

```diff
-   38137: ii => {
+   38178: tt => {
```

#### 178. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5571` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5571) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5571)

```diff
-   38141: ii => {
+   38187: tt => {
```

#### 179. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5574` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5574) · [Before (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5574)

```diff
-   32323: ii => {
+   32175: tt => {
```

#### 180. `bundles/bloxd.io/chunks/js/defaultTexturePack.js` (Changed code · before: `L5577` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a346577556a08709ea95b4e095e378e37ae8d780...build/bloxd.io/bh5xp.f7492d1c#diff-00eed44a643dcadd5d81460262452d5a94c0429479251b2dd2e9d3bbf36fd064) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bh5xp.f7492d1c/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5577) · [Before (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a346577556a08709ea95b4e095e378e37ae8d780/bundles/bloxd.io/chunks/js/defaultTexturePack.js#L5577)

```diff
-   32330: ii => {
+   32182: tt => {
```
