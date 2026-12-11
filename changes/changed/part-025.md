# Changed — Bundle Modifications Report (Part 025 / 117)

- **Updated at**: `2026-12-12T01:36 JST`
- **Part**: `25 / 117` (**409** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/121.js` (b4ruis.e87503e6 → bvbs3a.145410a6 · continued)

- **File**: `bundles/bloxd.io/chunks/js/121.js` (2928 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a)

#### 627. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5299` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5789) · [Before (L5299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5299)

```diff
-         tf.reset(), bf && this.updateNodeAnimations(bf, ff, Lf.e.Stop)
+         Ex.reset(), Kx && this.updateNodeAnimations(Kx, xx, vx.b.Stop)
```

#### 628. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5312` → after: `L5802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5802) · [Before (L5312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5312)

```diff
-         (null === (tf = this.rigPose) || void 0 === tf ? void 0 : tf.controller) !== ff && (null === (If = this.rigPose) || void 0 === If || If.releaseAll(this.thinInstMgr, this.Ix), this.rigPose = null === ff ? null : new rf(ff, ((ff, tf) => this.getRigNodeTransform(ff, tf)), (( … [truncated]
+         (null === (Ex = this.rigPose) || void 0 === Ex ? void 0 : Ex.controller) !== xx && (null === (Hx = this.rigPose) || void 0 === Hx || Hx.releaseAll(this.thinInstMgr, this.ZC), this.rigPose = null === xx ? null : new ux(xx, ((xx, Ex) => this.getRigNodeTransform(xx, Ex)), (( … [truncated]
```

#### 629. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5318` → after: `L5808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5808) · [Before (L5318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5318)

```diff
-         return null !== (ff = null === (tf = this.rigPose) || void 0 === tf ? void 0 : tf.controller) && void 0 !== ff ? ff : null
+         return null !== (xx = null === (Ex = this.rigPose) || void 0 === Ex ? void 0 : Ex.controller) && void 0 !== xx ? xx : null
```

#### 630. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5322` → after: `L5812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5812) · [Before (L5322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5322)

```diff
-         return null !== (tf = this.nodeTransforms[this.getAliasedNodeName(ff)]) && void 0 !== tf ? tf : null
+         return null !== (Ex = this.nodeTransforms[this.getAliasedNodeName(xx)]) && void 0 !== Ex ? Ex : null
```

#### 631. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5326-L5327` → after: `L5816-L5817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5816-L5817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5816-L5817) · [Before (L5326-L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5326-L5327)

```diff
-           if (this.thinInstMgr.getNamedNodeOrNull(this.Ix, Sf) !== tf) return null;
-           const ff = `${Sf}#${tf}`;
+           if (this.thinInstMgr.getNamedNodeOrNull(this.ZC, Fx) !== Ex) return null;
+           const xx = `${Fx}#${Ex}`;
```

#### 632. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5330-L5331` → after: `L5820-L5821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5820-L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5820-L5821) · [Before (L5330-L5331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5330-L5331)

```diff
-         const If = this.getOrCreateTransformIfNodeExists(tf === Vf ? Sf : ff);
-         return (null === If || void 0 === If ? void 0 : If.thinNodeIndex) === tf ? If : null
+         const Hx = this.getOrCreateTransformIfNodeExists(Ex === Xx ? Fx : xx);
+         return (null === Hx || void 0 === Hx ? void 0 : Hx.thinNodeIndex) === Ex ? Hx : null
```

#### 633. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5334` → after: `L5824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5824) · [Before (L5334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5334)

```diff
-         if (this.thinInstMgr.has(this.Ix))
+         if (this.thinInstMgr.has(this.ZC))
```

#### 634. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5346` → after: `L5836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5836) · [Before (L5346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5346)

```diff
-             If || this.thinInstMgr.setNodePosition(this.Ix, tf, bf, ef, Lf), this.thinInstMgr.setNodeRotationEuler(this.Ix, tf, nf, Ef, af), zf(ff, this.thinInstMgr, this.Ix)
+             Hx || this.thinInstMgr.setNodePosition(this.ZC, Ex, Kx, rx, vx), this.thinInstMgr.setNodeRotationEuler(this.ZC, Ex, Bx, ox, fx), hx(xx, this.thinInstMgr, this.ZC)
```

#### 635. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5363` → after: `L5853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5853) · [Before (L5363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5363)

```diff
-         null !== ef && void 0 !== ef && ef.scaleBase ? (ef.scaleBase = [tf, If, bf], Df(ef, this.thinInstMgr, this.Ix)) : this.thinInstMgr.setNodeScale(this.Ix, ff, tf, If, bf)
+         null !== rx && void 0 !== rx && rx.scaleBase ? (rx.scaleBase = [Ex, Hx, Kx], px(rx, this.thinInstMgr, this.ZC)) : this.thinInstMgr.setNodeScale(this.ZC, xx, Ex, Hx, Kx)
```

#### 636. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5368` → after: `L5858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5858) · [Before (L5368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5368)

```diff
-           if (!this.vx.Cef) return;
+           if (!this.nC.yrx) return;
```

#### 637. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5372` → after: `L5862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5862) · [Before (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5372)

```diff
-         if (!this.vx.Cef) return;
+         if (!this.nC.yrx) return;
```

#### 638. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5376` → after: `L5866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5866) · [Before (L5376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5376)

```diff
-         null !== Lf && (this.rigFrame++, nf = Lf.apply((ff + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.Ix, this.writeRigNodePosition, tf)), this.paused = !1, this.pausedDt = 0;
+         null !== vx && (this.rigFrame++, Bx = vx.apply((xx + this.pausedDt) / 1e3, this.rigFrame, this.thinInstMgr, this.ZC, this.writeRigNodePosition, Ex)), this.paused = !1, this.pausedDt = 0;
```

#### 639. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5380` → after: `L5870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5870) · [Before (L5380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5380)

```diff
-           if (!ef.thinNode.Cef) {
+           if (!rx.thinNode.yrx) {
```

#### 640. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5387` → after: `L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5877) · [Before (L5387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5387)

```diff
-           null !== ff && 0 !== ff.rotation.length ? this.renderNodeAnimatedRotation(ef, bf) : ef.isRotDirty && this.flushNodeRotation(ef, bf), null !== ff && 0 !== ff.position.length ? this.renderNodeAnimatedPosition(ef, bf) : ef.isPosDirty && this.flushNodePosition(ef, bf), null … [truncated]
+           null !== xx && 0 !== xx.rotation.length ? this.renderNodeAnimatedRotation(rx, Kx) : rx.isRotDirty && this.flushNodeRotation(rx, Kx), null !== xx && 0 !== xx.position.length ? this.renderNodeAnimatedPosition(rx, Kx) : rx.isPosDirty && this.flushNodePosition(rx, Kx), null … [truncated]
```

#### 641. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5401` → after: `L5891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5891) · [Before (L5401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5401)

```diff
-           if (bf.tD(ff), !bf.hasCurrentAnimationFinished()) {
+           if (Kx.zp(xx), !Kx.hasCurrentAnimationFinished()) {
```

#### 642. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5406` → after: `L5896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5896) · [Before (L5406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5406)

```diff
-           ef.fn !== Lf.k.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(ef, If), this.stopAnimation(If)) : (bf.rewindPastLoops(), this.rewindNodeAnimationTimelines(ef, If), tf = !0)
+           rx.Ir !== vx.j.LoopOnLastFrame ? (this.snapNodesToFinalKeyframes(rx, Hx), this.stopAnimation(Hx)) : (Kx.rewindPastLoops(), this.rewindNodeAnimationTimelines(rx, Hx), Ex = !0)
```

#### 643. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5412` → after: `L5902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5902) · [Before (L5412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5412)

```diff
-           tn: If
+           lr: Hx
```

#### 644. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5422` → after: `L5912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5912) · [Before (L5422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5422)

```diff
-           tn: If
+           lr: Hx
```

#### 645. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5444` → after: `L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5934) · [Before (L5444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5444)

```diff
-               ff[0] = tf[0], ff[1] = tf[1], ff[2] = tf[2], Df(ef, this.thinInstMgr, this.Ix)
+               xx[0] = Ex[0], xx[1] = Ex[1], xx[2] = Ex[2], px(rx, this.thinInstMgr, this.ZC)
```

#### 646. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5450` → after: `L5940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5940) · [Before (L5450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5450)

```diff
-           If = tf ? Sf : this.getAliasedNodeName(ff);
+           Hx = Ex ? Fx : this.getAliasedNodeName(xx);
```

#### 647. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5454` → after: `L5944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5944) · [Before (L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5454)

```diff
-         const ef = tf ? Vf : this.thinInstMgr.getNamedNodeOrNull(this.Ix, If);
+         const rx = Ex ? Xx : this.thinInstMgr.getNamedNodeOrNull(this.ZC, Hx);
```

#### 648. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5466` → after: `L5956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5956) · [Before (L5466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5466)

```diff
-             return [nf, null === bf ? null : null !== (tf = null === Ef || void 0 === Ef || null === (If = Ef.tn) || void 0 === If ? void 0 : If[bf]) && void 0 !== tf ? tf : null]
+             return [Bx, null === Kx ? null : null !== (Ex = null === ox || void 0 === ox || null === (Hx = ox.lr) || void 0 === Hx ? void 0 : Hx[Kx]) && void 0 !== Ex ? Ex : null]
```

#### 649. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5468` → after: `L5958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5958) · [Before (L5468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5468)

```diff
-           nf = this.thinInstMgr.Ey(this.Ix, tf),
+           Bx = this.thinInstMgr.HJ(this.ZC, Ex),
```

#### 650. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5474` → after: `L5964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR5964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L5964) · [Before (L5474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5474)

```diff
-           restRotation: this.thinInstMgr.getRestRotation(this.Ix, tf),
+           restRotation: this.thinInstMgr.getRestRotation(this.ZC, Ex),
```

#### 651. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5510` → after: `L6000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6000) · [Before (L5510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5510)

```diff
-         return null !== (tf = null === (If = this.nodeNameAliases) || void 0 === If ? void 0 : If[ff]) && void 0 !== tf ? tf : ff
+         return null !== (Ex = null === (Hx = this.nodeNameAliases) || void 0 === Hx ? void 0 : Hx[xx]) && void 0 !== Ex ? Ex : xx
```

#### 652. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5516` → after: `L6006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6006) · [Before (L5516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5516)

```diff
-           null !== nf && (nf.animationByType[tf] = If === Lf.e.Start && null !== (bf = ff[ef]) && void 0 !== bf ? bf : null, this.updateCurrentNodeAnimation(nf), nf.currentAnimationType === tf && (nf.rotAnimationIndex = 0, nf.posAnimationIndex = 0, nf.scaleAnimationIndex = 0))
+           null !== Bx && (Bx.animationByType[Ex] = Hx === vx.b.Start && null !== (Kx = xx[rx]) && void 0 !== Kx ? Kx : null, this.updateCurrentNodeAnimation(Bx), Bx.currentAnimationType === Ex && (Bx.rotAnimationIndex = 0, Bx.posAnimationIndex = 0, Bx.scaleAnimationIndex = 0))
```

#### 653. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5557` → after: `L6047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6047) · [Before (L5557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5557)

```diff
-             df = nf.dn,
+             cx = Bx.Jr,
```

#### 654. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5559-L5561` → after: `L6049-L6051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6049-L6051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6049-L6051) · [Before (L5559-L5561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5559-L5561)

```diff
-             Df = nf.En;
-           switch (nf.nn) {
-             case Lf.h.Linear: {
+             px = Bx.Mr;
+           switch (Bx.kr) {
+             case vx.i.Linear: {
```

#### 655. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5571` → after: `L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6061) · [Before (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5571)

```diff
-             case Lf.h.CatmullRomSpline: {
+             case vx.i.CatmullRomSpline: {
```

#### 656. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5585-L5587` → after: `L6075-L6077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6075-L6077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6075-L6077) · [Before (L5585-L5587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5585-L5587)

```diff
-                   sn: nf,
-                   Dn: Ef
-                 } = df[Lf], sf = Number.isFinite(nf) ? nf : 0, Df = Number.isFinite(Ef) ? Ef : 0;
+                   mr: Bx,
+                   Lr: ox
+                 } = cx[vx], Tx = Number.isFinite(Bx) ? Bx : 0, px = Number.isFinite(ox) ? ox : 0;
```

#### 657. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5593-L5594` → after: `L6083-L6084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6083-L6084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6083-L6084) · [Before (L5593-L5594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5593-L5594)

```diff
-               const ff = nf.nn;
-               throw new Error(`Unimplemented lerp mode: ${ff}`)
+               const xx = Bx.kr;
+               throw new Error(`Unimplemented lerp mode: ${xx}`)
```

#### 658. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5617-L5619` → after: `L6107-L6109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6107-L6109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6107-L6109) · [Before (L5617-L5619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5617-L5619)

```diff
-         const nf = null !== tf ? bf.d.computeShortestRotation(ff.currentRotX, tf) : 0,
-           Ef = null !== If ? bf.d.computeShortestRotation(ff.currentRotY, If) : 0,
-           af = null !== ef ? bf.d.computeShortestRotation(ff.currentRotZ, ef) : 0,
+         const Bx = null !== Ex ? Kx.e.computeShortestRotation(xx.currentRotX, Ex) : 0,
+           ox = null !== Hx ? Kx.e.computeShortestRotation(xx.currentRotY, Hx) : 0,
+           fx = null !== rx ? Kx.e.computeShortestRotation(xx.currentRotZ, rx) : 0,
```

#### 659. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5642` → after: `L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6132) · [Before (L5642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5642)

```diff
-         this.thinInstMgr.setNodeRotationEuler(this.Ix, tf, If + Lf, bf + nf, ef + Ef)
+         this.thinInstMgr.setNodeRotationEuler(this.ZC, Ex, Hx + vx, Kx + Bx, rx + ox)
```

#### 660. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5649` → after: `L6139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6139) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5649)

```diff
-         this.thinInstMgr.setNodePosition(this.Ix, ff.thinNodeIndex, tf, If, bf)
+         this.thinInstMgr.setNodePosition(this.ZC, xx.thinNodeIndex, Ex, Hx, Kx)
```

#### 661. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5653-L5655` → after: `L6143-L6145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6143-L6145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6143-L6145) · [Before (L5653-L5655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5653-L5655)

```diff
-           FD: tf,
-           Sbf: If
-         } = this, bf = void 0 === tf || void 0 === If ? void 0 : tf.jK.iW(If);
+           Oh: Ex,
+           rrx: Hx
+         } = this, Kx = void 0 === Ex || void 0 === Hx ? void 0 : Ex.uF.Y5(Hx);
```

#### 662. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5657` → after: `L6147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6147) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5657)

```diff
-         const ef = tf.jK.DW(If).wW,
+         const rx = Ex.uF.K8(Hx).B3,
```

#### 663. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5670` → after: `L6160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6160) · [Before (L5670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5670)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.qL = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.Fr = 1
```

#### 664. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5673` → after: `L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6163) · [Before (L5673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5673)

```diff
-         this.currentAnimationScript = ff, this.elapsedAnimationTimeMs = tf * ff.HL, this.elapsedAnimationTimeFraction = tf, this.qL = If
+         this.currentAnimationScript = xx, this.elapsedAnimationTimeMs = Ex * xx.Vr, this.elapsedAnimationTimeFraction = Ex, this.Fr = Hx
```

#### 665. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5676` → after: `L6166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6166) · [Before (L5676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5676)

```diff
-         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.qL = 1
+         this.currentAnimationScript = null, this.elapsedAnimationTimeMs = 0, this.elapsedAnimationTimeFraction = 0, this.Fr = 1
```

#### 666. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5685` → after: `L6175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6175) · [Before (L5685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5685)

```diff
-         this.qL = ff
+         this.Fr = xx
```

#### 667. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5690-L5691` → after: `L6180-L6181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6180-L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6180-L6181) · [Before (L5690-L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5690-L5691)

```diff
-           HL: tf,
-           fn: If
+           Vr: Ex,
+           Ir: Hx
```

#### 668. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5693` → after: `L6183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6183) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5693)

```diff
-         this.elapsedAnimationTimeMs += ff * this.qL, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / tf, this.elapsedAnimationTimeFraction >= 1 && If !== Lf.k.LoopOnLastFrame && (this.elapsedAnimationTimeMs = tf, this.elapsedAnimationTimeFraction = 1)
+         this.elapsedAnimationTimeMs += xx * this.Fr, this.elapsedAnimationTimeFraction = this.elapsedAnimationTimeMs / Ex, this.elapsedAnimationTimeFraction >= 1 && Hx !== vx.j.LoopOnLastFrame && (this.elapsedAnimationTimeMs = Ex, this.elapsedAnimationTimeFraction = 1)
```

#### 669. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5697` → after: `L6187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6187) · [Before (L5697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5697)

```diff
-           HL: ff
+           Vr: xx
```

#### 670. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5703` → after: `L6193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6193) · [Before (L5703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5703)

```diff
-         return this.elapsedAnimationTimeFraction >= 1 && (null === (ff = this.currentAnimationScript) || void 0 === ff ? void 0 : ff.fn) !== Lf.k.HoldOnLastFrame
+         return this.elapsedAnimationTimeFraction >= 1 && (null === (xx = this.currentAnimationScript) || void 0 === xx ? void 0 : xx.Ir) !== vx.j.HoldOnLastFrame
```

#### 671. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5719` → after: `L6209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6209) · [Before (L5719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5719)

```diff
-   42488: (ff, tf, If) => {
+   42670: (xx, Ex, Hx) => {
```

#### 672. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5722-L5723` → after: `L6212-L6213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6212-L6213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6212-L6213) · [Before (L5722-L5723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5722-L5723)

```diff
-       g: () => of,
-       j: () => uf,
+       h: () => jx,
+       i: () => Px,
```

#### 673. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5726-L5728` → after: `L6216-L6218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6216-L6218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6216-L6218) · [Before (L5726-L5728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5726-L5728)

```diff
-     var bf = If(41730),
-       ef = If(42501),
-       Lf = If(42494);
+     var Kx = Hx(41945),
+       rx = Hx(42684),
+       vx = Hx(42675);
```

#### 674. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5732-L5735` → after: `L6222-L6225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6222-L6225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6222-L6225) · [Before (L5732-L5735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5732-L5735)

```diff
-         position: new bf.n,
-         rotation: new bf.n,
-         ps: new bf.n,
-         quaternion: new bf.i,
+         position: new Kx.l,
+         rotation: new Kx.l,
+         mp: new Kx.l,
+         quaternion: new Kx.e,
```

#### 675. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5739-L5744` → after: `L6229-L6234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6229-L6234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6229-L6234) · [Before (L5739-L5744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5739-L5744)

```diff
-     const Ef = new bf.n(-.18, -.66, .48),
-       af = new bf.n(.4, 1.25, Math.PI + .9),
-       df = new bf.n(-.12, .12, .12),
-       sf = new bf.e,
-       Df = new bf.e,
-       zf = bf.e.Identity();
+     const ox = new Kx.l(-.18, -.66, .48),
+       fx = new Kx.l(.4, 1.25, Math.PI + .9),
+       cx = new Kx.l(-.12, .12, .12),
+       Tx = new Kx.d,
+       px = new Kx.d,
+       hx = Kx.d.Identity();
```

#### 676. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5747` → after: `L6237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6237) · [Before (L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5747)

```diff
-       return bf.e.RotationYawPitchRollToRef(ff.y, ff.x, ff.z, sf), bf.e.RotationYawPitchRollToRef(tf[1], tf[0], tf[2], Df), ef.c.matMulToRef(Df, sf, zf), bf.i.FromRotationMatrixToRef(zf, If)
+       return Kx.d.RotationYawPitchRollToRef(xx.y, xx.x, xx.z, Tx), Kx.d.RotationYawPitchRollToRef(Ex[1], Ex[0], Ex[2], px), rx.d.matMulToRef(px, Tx, hx), Kx.e.FromRotationMatrixToRef(hx, Hx)
```

#### 677. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5755` → after: `L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6245) · [Before (L5755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5755)

```diff
-     function of(ff, tf, If) {
+     function jx(xx, Ex, Hx) {
```

#### 678. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5759` → after: `L6249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6249) · [Before (L5759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5759)

```diff
-         ps: nf
+         mp: Bx
```

#### 679. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5761-L5763` → after: `L6251-L6253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6251-L6253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6251-L6253) · [Before (L5761-L5763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5761-L5763)

```diff
-       if (If.usesQuaternion = !1, "Gun" === ff.type) return bf.Bx(Ef), ef.Bx(af), void nf.Bx(df);
-       const [sf, Df, zf] = null !== tf && void 0 !== tf ? tf : [0, 0, 0], uf = (0, Lf.c)(ff.type), of = uf ? 2.25 : 1.35, Cf = uf ? 0 : .08;
-       if ("TwoDTool" === ff.type || ff.holdAsAiming) bf.Ptf(sf, -.48 + Df, .24 + zf + Cf), nf.Ptf(.19 * of, -.19 * of, .19 * of), ff.holdAsAiming ? ef.Ptf(.4 + Math.PI, 1.25, Math.PI / 2) : ef.Ptf(Math.PI, Math.PI / 2, .35 * Math.PI);
+       if (Hx.usesQuaternion = !1, "Gun" === xx.type) return Kx.bC(ox), rx.bC(fx), void Bx.bC(cx);
+       const [Tx, px, hx] = null !== Ex && void 0 !== Ex ? Ex : [0, 0, 0], Px = (0, vx.d)(xx.type), jx = Px ? 2.25 : 1.35, Yx = Px ? 0 : .08;
+       if ("TwoDTool" === xx.type || xx.holdAsAiming) Kx.jHx(Tx, -.48 + px, .24 + hx + Yx), Bx.jHx(.19 * jx, -.19 * jx, .19 * jx), xx.holdAsAiming ? rx.jHx(.4 + Math.PI, 1.25, Math.PI / 2) : rx.jHx(Math.PI, Math.PI / 2, .35 * Math.PI);
```

#### 680. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5765-L5767` → after: `L6255-L6257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6255-L6257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6255-L6257) · [Before (L5765-L5767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5765-L5767)

```diff
-         bf.Ptf(sf, -.72 + Df, .18 + zf + Cf);
-         const ff = .168 * of;
-         nf.Ptf(ff, ff, ff), ef.Ptf(uf ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
+         Kx.jHx(Tx, -.72 + px, .18 + hx + Yx);
+         const xx = .168 * jx;
+         Bx.jHx(xx, xx, xx), rx.jHx(Px ? 0 : Math.PI, Math.PI / 2, -Math.PI / 2)
```

#### 681. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5772` → after: `L6262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6262) · [Before (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5772)

```diff
-   42506: (ff, tf, If) => {
+   42688: (xx, Ex, Hx) => {
```

#### 682. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5776-L5778` → after: `L6266-L6268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6266-L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6266-L6268) · [Before (L5776-L5778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5776-L5778)

```diff
-     var bf = If(41730);
-     const ef = new bf.i,
-       Lf = new bf.n;
+     var Kx = Hx(41945);
+     const rx = new Kx.e,
+       vx = new Kx.l;
```

#### 683. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5782` → after: `L6272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6272) · [Before (L5782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5782)

```diff
-       const Ef = tf instanceof bf.i ? tf : bf.i.RotationYawPitchRollToRef(tf.y, tf.x, tf.z, ef);
+       const ox = Ex instanceof Kx.e ? Ex : Kx.e.RotationYawPitchRollToRef(Ex.y, Ex.x, Ex.z, rx);
```

#### 684. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5786` → after: `L6276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6276) · [Before (L5786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5786)

```diff
-   42517: (ff, tf, If) => {
+   42703: (xx, Ex, Hx) => {
```

#### 685. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5789` → after: `L6279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6279) · [Before (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5789)

```diff
-       i: () => Qf,
+       f: () => nx,
```

#### 686. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5791` → after: `L6281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6281) · [Before (L5791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5791)

```diff
-       l: () => Bf
+       k: () => Qx
```

#### 687. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5793-L5797` → after: `L6283-L6287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6283-L6287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6283-L6287) · [Before (L5793-L5797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5793-L5797)

```diff
-     If(42467);
-     var bf = If(3082),
-       ef = If(730),
-       Lf = If(429);
-     If(28);
+     Hx(42656);
+     var Kx = Hx(3130),
+       rx = Hx(735),
+       vx = Hx(444);
+     Hx(30);
```

#### 688. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5812` → after: `L6302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6302) · [Before (L5812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5812)

```diff
-         if (null !== ef.Ix)
+         if (null !== rx.ZC)
```

#### 689. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5821` → after: `L6311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6311) · [Before (L5821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5821)

```diff
-         if (null === ef.Ix || null === (bf = ef.hideOnArmourPartsEquip) || void 0 === bf || !bf.length) continue;
+         if (null === rx.ZC || null === (Kx = rx.hideOnArmourPartsEquip) || void 0 === Kx || !Kx.length) continue;
```

#### 690. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5823-L5834` → after: `L6313-L6324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6313-L6324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6313-L6324) · [Before (L5823-L5834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5823-L5834)

```diff
-         ff.setVisibility(ef.Ix, !Lf)
-       }
-     }
-     var df = If(42743),
-       sf = If(3019),
-       Df = If(452),
-       zf = If(42522),
-       uf = If(42619),
-       Xf = If(42791),
-       of = If(42860),
-       Cf = If(42869),
-       wf = If(1494);
+         xx.setVisibility(rx.ZC, !vx)
+       }
+     }
+     var cx = Hx(42946),
+       Tx = Hx(3058),
+       px = Hx(468),
+       hx = Hx(42711),
+       Px = Hx(42829),
+       Zx = Hx(42983),
+       jx = Hx(43049),
+       Yx = Hx(43053),
+       Sx = Hx(1524);
```

#### 691. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5839` → after: `L6329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6329) · [Before (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5839)

```diff
-         ls: !1
+         Ap: !1
```

#### 692. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5847` → after: `L6337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6337) · [Before (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5847)

```diff
-       } = bf, nf = (0, uf.l)(ef, Lf);
+       } = Kx, Bx = (0, Px.i)(rx, vx);
```

#### 693. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5849-L5850` → after: `L6339-L6340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6339-L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6339-L6340) · [Before (L5849-L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5849-L5850)

```diff
-       const Ef = (0, zf.j)(ef, Lf);
-       Uf.has(Ef) || (Uf.add(Ef), kf(ff, ef, Lf, (0, uf.f)(bf), 0))
+       const ox = (0, hx.i)(rx, vx);
+       dx.has(ox) || (dx.add(ox), tx(xx, rx, vx, (0, Px.d)(Kx), 0))
```

#### 694. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5854` → after: `L6344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6344) · [Before (L5854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5854)

```diff
-       (0, uf.i)(ff, tf, If, ef).then((ff => {
+       (0, Px.f)(xx, Ex, Hx, rx).then((xx => {
```

#### 695. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5856-L5858` → after: `L6346-L6348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6346-L6348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6346-L6348) · [Before (L5856-L5858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5856-L5858)

```diff
-           const ef = (0, bf.i)(),
-             Lf = ef.Hs.Cx,
-             nf = ef.jK.Abf(ef.jK.names.meshAttachments);
+           const rx = (0, Kx.e)(),
+             vx = rx.Op.YC,
+             Bx = rx.uF.Krx(rx.uF.names.meshAttachments);
```

#### 696. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5861` → after: `L6351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6351) · [Before (L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5861)

```diff
-             const nf = null !== (Ef = null === (df = ef.jK.iW(bf.Sbf)) || void 0 === df ? void 0 : df.Ix) && void 0 !== Ef ? Ef : null;
+             const Bx = null !== (ox = null === (cx = rx.uF.Y5(Kx.rrx)) || void 0 === cx ? void 0 : cx.ZC) && void 0 !== ox ? ox : null;
```

#### 697. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5863` → after: `L6353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6353) · [Before (L5863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5863)

```diff
-               for (const ef of bf.attachments) ef.modelGlb === tf && ef.texture === If && null === ef.Ix && Kf(bf, nf, ff, ef);
+               for (const rx of Kx.attachments) rx.modelGlb === Ex && rx.texture === Hx && null === rx.ZC && Ax(Kx, Bx, xx, rx);
```

#### 698. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5865` → after: `L6355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6355) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5865)

```diff
-             } else console.error(`Loaded ${(0,zf.j)(tf,If)} but theres no thinObjectId ${nf} for parent entity ${bf.Sbf}`)
+             } else console.error(`Loaded ${(0,hx.i)(Ex,Hx)} but theres no thinObjectId ${Bx} for parent entity ${Kx.rrx}`)
```

#### 699. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5869` → after: `L6359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6359) · [Before (L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5869)

```diff
-         const nf = (0, uf.e)(tf, If),
+         const Bx = (0, Px.c)(Ex, Hx),
```

#### 700. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5871` → after: `L6361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6361) · [Before (L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5871)

```diff
-         if (void 0 !== Ef) return console.warn(`Failed to load ${tf}, trying again in ${Ef} ms:`, bf), void setTimeout((() => {
+         if (void 0 !== ox) return console.warn(`Failed to load ${Ex}, trying again in ${ox} ms:`, Kx), void setTimeout((() => {
```

#### 701. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5874-L5875` → after: `L6364-L6365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6364-L6365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6364-L6365) · [Before (L5874-L5875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5874-L5875)

```diff
-         console.error(`Failed to load ${tf}:`, bf);
-         const af = nf ? "ls" : "retried";
+         console.error(`Failed to load ${Ex}:`, Kx);
+         const fx = Bx ? "Ap" : "retried";
```

#### 702. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5879` → after: `L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6369) · [Before (L5879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5879)

```diff
-           texture: null !== If && void 0 !== If ? If : "",
+           texture: null !== Hx && void 0 !== Hx ? Hx : "",
```

#### 703. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5883` → after: `L6373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6373) · [Before (L5883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5883)

```diff
-         console.error(`Failed to attach ${tf}:`, ff)
+         console.error(`Failed to attach ${Ex}:`, xx)
```

#### 704. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5889-L5891` → after: `L6379-L6381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6379-L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6379-L6381) · [Before (L5889-L5891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5889-L5891)

```diff
-       const Ef = (0, bf.i)(),
-         af = Ef.Hs.Cx,
-         uf = `${(0,zf.j)(ef.modelGlb,ef.texture)}|${ef.modelNode}`;
+       const ox = (0, Kx.e)(),
+         fx = ox.Op.YC,
+         Px = `${(0,hx.i)(rx.modelGlb,rx.texture)}|${rx.modelNode}`;
```

#### 705. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5894` → after: `L6384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6384) · [Before (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5894)

```diff
-         if (!ff) return void console.error(`Node ${ef.modelNode} not found in container ${ef.modelGlb}`);
+         if (!xx) return void console.error(`Node ${rx.modelNode} not found in container ${rx.modelGlb}`);
```

#### 706. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5905-L5906` → after: `L6395-L6396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6395-L6396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6395-L6396) · [Before (L5905-L5906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5905-L5906)

```diff
-         }), (0, sf.p)(ef) && (0, zf.s)(If), af.setPickableForType(uf, !0);
-         for (const tf of [ff, ...ff.getChildMeshes()]) tf.material && Ef.Hs.TLf(tf)
+         }), (0, Tx.u)(rx) && (0, hx.r)(Hx), fx.setPickableForType(Px, !0);
+         for (const Ex of [xx, ...xx.getChildMeshes()]) Ex.material && ox.Op.yvx(Ex)
```

#### 707. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5912-L5915` → after: `L6402-L6405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6402-L6405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6402-L6405) · [Before (L5912-L5915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5912-L5915)

```diff
-       af.setEntityId(wf, Jf), af.setPickable(wf, ff.personFullBody && (0, of.g)(Jf)), af.set(wf, "aOpacity", (0, Cf.e)(Ef, Jf));
-       const rf = Ef.oD[Ef.Iy][Jf];
-       if (af.setRenderingGroupId(wf, null !== (Lf = null === rf || void 0 === rf ? void 0 : rf.zIndex) && void 0 !== Lf ? Lf : 0), null !== rf && void 0 !== rf && rf.overlayColour) {
-         const [ff, tf, If] = (0, Df.Q)(rf.overlayColour);
+       fx.setEntityId(Sx, Gx), fx.setPickable(Sx, xx.personFullBody && (0, jx.c)(Gx)), fx.set(Sx, "aOpacity", (0, Yx.c)(ox, Gx));
+       const ux = ox.Yh[ox.gM][Gx];
+       if (fx.setRenderingGroupId(Sx, null !== (vx = null === ux || void 0 === ux ? void 0 : ux.zIndex) && void 0 !== vx ? vx : 0), null !== ux && void 0 !== ux && ux.overlayColour) {
+         const [xx, Ex, Hx] = (0, px.P)(ux.overlayColour);
```

#### 708. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5918-L5919` → after: `L6408-L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6408-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6408-L6409) · [Before (L5918-L5919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5918-L5919)

```diff
-       const Of = Ef.jK.vnf(Jf);
-       if (af.set(wf, "aLightLevels", null !== (nf = null === Of || void 0 === Of ? void 0 : Of._lightLevels) && void 0 !== nf ? nf : df.e), ef.overlayColour) {
+       const Rx = ox.uF.xox(Gx);
+       if (fx.set(Sx, "aLightLevels", null !== (Bx = null === Rx || void 0 === Rx ? void 0 : Rx._lightLevels) && void 0 !== Bx ? Bx : cx.d), rx.overlayColour) {
```

#### 709. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5923` → after: `L6413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6413) · [Before (L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5923)

```diff
-       if (ef.Ix = wf, void 0 !== ef.animation) {
+       if (rx.ZC = Sx, void 0 !== rx.animation) {
```

#### 710. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5925` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6415) · [Before (L5925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5925)

```diff
-         void 0 === tf && (tf = Xf.d.fromRests(af, uf, ef.animation, (0, Xf.m)(af, wf)), Tf.set(uf, tf)), ef.clipPose = tf, null !== tf && ff.animatedAttachments.push(ef)
+         void 0 === Ex && (Ex = Zx.e.fromRests(fx, Px, rx.animation, (0, Zx.p)(fx, Sx)), ax.set(Px, Ex)), rx.clipPose = Ex, null !== Ex && xx.animatedAttachments.push(rx)
```

#### 711. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5930` → after: `L6420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6420) · [Before (L5930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5930)

```diff
-       const bf = ff.jK.getState(tf, ff.jK.names.meshAttachments);
+       const Kx = xx.uF.getState(Ex, xx.uF.names.meshAttachments);
```

#### 712. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5933` → after: `L6423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6423) · [Before (L5933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5933)

```diff
-           if (ef.Ix === If) return !0;
+           if (rx.ZC === Hx) return !0;
```

#### 713. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5939` → after: `L6429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6429) · [Before (L5939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5939)

```diff
-       return Yf(ff, tf, null !== (bf = If.attachments) && void 0 !== bf ? bf : [])
+       return wx(xx, Ex, null !== (Kx = Hx.attachments) && void 0 !== Kx ? Kx : [])
```

#### 714. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5948-L5951` → after: `L6438-L6441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6438-L6441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6438-L6441) · [Before (L5948-L5951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5948-L5951)

```diff
-       if ((0, ef.D)(ff)) return console.error("Cannot update mesh attachments for invalid eId", ff), nf;
-       const Ef = (0, bf.i)(),
-         df = Ef.jK.iW(ff);
-       if (!df) return console.error(`Cannot update mesh attachments for entity ${ff} as it has no mesh`), nf;
+       if ((0, rx.F)(xx)) return console.error("Cannot update mesh attachments for invalid eId", xx), Bx;
+       const ox = (0, Kx.e)(),
+         cx = ox.uF.Y5(xx);
+       if (!cx) return console.error(`Cannot update mesh attachments for entity ${xx} as it has no mesh`), Bx;
```

#### 715. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5953` → after: `L6443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6443) · [Before (L5953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5953)

```diff
-         Ix: sf
+         ZC: Tx
```

#### 716. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5955-L5958` → after: `L6445-L6448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6445-L6448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6445-L6448) · [Before (L5955-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5955-L5958)

```diff
-       if (null === sf) return console.error(`Cannot update mesh attachments for entity ${ff} as it has no thinObjectId`), nf;
-       const Df = Ef.jK.getState(ff, Ef.jK.names.meshAttachments);
-       if (!Df) return console.error(`Cannot update mesh attachments for entity ${ff} as it has no meshAttachments component`), nf;
-       for (const bf of Df.attachments)(0, Lf.W)(bf.owners, tf);
+       if (null === Tx) return console.error(`Cannot update mesh attachments for entity ${xx} as it has no thinObjectId`), Bx;
+       const px = ox.uF.getState(xx, ox.uF.names.meshAttachments);
+       if (!px) return console.error(`Cannot update mesh attachments for entity ${xx} as it has no meshAttachments component`), Bx;
+       for (const Kx of px.attachments)(0, vx.eb)(Kx.owners, Ex);
```

#### 717. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5965` → after: `L6455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6455) · [Before (L5965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5965)

```diff
-               bf.owners.push(If), Sf(ff, bf.Ix, nf.overlayColour), ef = !0;
+               Kx.owners.push(Hx), Fx(xx, Kx.ZC, Bx.overlayColour), rx = !0;
```

#### 718. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5971` → after: `L6461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6461) · [Before (L5971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5971)

```diff
-             Ix: null,
+             ZC: null,
```

#### 719. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5976` → after: `L6466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6466) · [Before (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5976)

```diff
-         return af(ff.Hs.Cx, bf, tf.attachments), Lf
+         return fx(xx.Op.YC, Kx, Ex.attachments), vx
```

#### 720. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5978` → after: `L6468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6468) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5978)

```diff
-       const zf = Ef.Hs.Cx;
+       const hx = ox.Op.YC;
```

#### 721. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5981` → after: `L6471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6471) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5981)

```diff
-         0 === ff.owners.length && (null !== ff.Ix && zf.delete(ff.Ix), (0, Lf.W)(Df.attachments, ff), null !== ff.clipPose && (0, Lf.W)(Df.animatedAttachments, ff), bf--)
+         0 === xx.owners.length && (null !== xx.ZC && hx.delete(xx.ZC), (0, vx.eb)(px.attachments, xx), null !== xx.clipPose && (0, vx.eb)(px.animatedAttachments, xx), Kx--)
```

#### 722. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5988-L5989` → after: `L6478-L6479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6478-L6479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6478-L6479) · [Before (L5988-L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5988-L5989)

```diff
-       const If = (0, bf.i)(),
-         Lf = If.jK.getState(ff, If.jK.names.meshAttachments);
+       const Hx = (0, Kx.e)(),
+         vx = Hx.uF.getState(xx, Hx.uF.names.meshAttachments);
```

#### 723. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5991-L5992` → after: `L6481-L6482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6481-L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6481-L6482) · [Before (L5991-L5992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5991-L5992)

```diff
-       const nf = null === (tf = If.jK.iW(ff)) || void 0 === tf ? void 0 : tf.Ix;
-       (0, ef.D)(nf) || af(If.Hs.Cx, nf, Lf.attachments)
+       const Bx = null === (Ex = Hx.uF.Y5(xx)) || void 0 === Ex ? void 0 : Ex.ZC;
+       (0, rx.F)(Bx) || fx(Hx.Op.YC, Bx, vx.attachments)
```

#### 724. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L5997` → after: `L6487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6487) · [Before (L5997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L5997)

```diff
-       const bf = ff.Hs.Cx;
+       const Kx = xx.Op.YC;
```

#### 725. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6004-L6005` → after: `L6494-L6495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6494-L6495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6494-L6495) · [Before (L6004-L6005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6004-L6005)

```diff
-   43290: (ff, tf, If) => {
-     If(3082), If(459), If(42877), If(42467)
+   43470: (xx, Ex, Hx) => {
+     Hx(3130), Hx(480), Hx(43057), Hx(42656)
```

#### 726. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6007` → after: `L6497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6497) · [Before (L6007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6007)

```diff
-   42869: (ff, tf, If) => {
+   43053: (xx, Ex, Hx) => {
```

#### 727. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6009-L6010` → after: `L6499-L6500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6499-L6500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6499-L6500) · [Before (L6009-L6010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6009-L6010)

```diff
-       e: () => ef,
-       h: () => bf
+       c: () => rx,
+       e: () => Kx
```

#### 728. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6012` → after: `L6502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6502) · [Before (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6012)

```diff
-     If(42877);
+     Hx(43057);
```

#### 729. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6015` → after: `L6505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6505) · [Before (L6015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6015)

```diff
-       const If = ff.jK.xnf(tf);
+       const Hx = xx.uF.rox(Ex);
```

#### 730. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6021-L6022` → after: `L6511-L6512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6511-L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6511-L6512) · [Before (L6021-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6021-L6022)

```diff
-       const nf = null !== (If = null === (bf = ff.jK.xnf(tf)) || void 0 === bf ? void 0 : bf._prevOpacity) && void 0 !== If ? If : -1;
-       return nf >= 0 ? nf : null !== (ef = null === (Lf = ff.oD[ff.Iy][tf]) || void 0 === Lf ? void 0 : Lf.opacity) && void 0 !== ef ? ef : 1
+       const Bx = null !== (Hx = null === (Kx = xx.uF.rox(Ex)) || void 0 === Kx ? void 0 : Kx._prevOpacity) && void 0 !== Hx ? Hx : -1;
+       return Bx >= 0 ? Bx : null !== (rx = null === (vx = xx.Yh[xx.gM][Ex]) || void 0 === vx ? void 0 : vx.opacity) && void 0 !== rx ? rx : 1
```

#### 731. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6025-L6029` → after: `L6515-L6519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6515-L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6515-L6519) · [Before (L6025-L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6025-L6029)

```diff
-   42902: (ff, tf, If) => {
-     If(459);
-     var bf = If(876);
-     If(42467);
-     bf.d.serverTicksPerSecond;
+   43079: (xx, Ex, Hx) => {
+     Hx(480);
+     var Kx = Hx(873);
+     Hx(42656);
+     Kx.f.serverTicksPerSecond;
```

#### 732. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6032` → after: `L6522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6522) · [Before (L6032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6032)

```diff
-   43070: (ff, tf, If) => {
+   43235: (xx, Ex, Hx) => {
```

#### 733. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6034-L6039` → after: `L6524-L6529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6524-L6529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6524-L6529) · [Before (L6034-L6039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6034-L6039)

```diff
-       c: () => Lf,
-       g: () => nf,
-       j: () => Ef,
-       m: () => Cf,
-       o: () => sf,
-       s: () => Df
+       d: () => vx,
+       e: () => Bx,
+       h: () => ox,
+       l: () => Yx,
+       n: () => Tx,
+       r: () => px
```

#### 734. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6041` → after: `L6531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6531) · [Before (L6041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6041)

```diff
-     var bf = If(11866);
+     var Kx = Hx(12082);
```

#### 735. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6063` → after: `L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6553) · [Before (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6063)

```diff
-         boxes: bf.q.map(ef),
+         boxes: Kx.m.map(rx),
```

#### 736. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6066` → after: `L6556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6556) · [Before (L6066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6066)

```diff
-     bf.v.map(ef);
+     Kx.q.map(rx);
```

#### 737. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6075` → after: `L6565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6565) · [Before (L6075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6075)

```diff
-     af("innerStairs", bf.s.innerLeft), af("outerStairs", bf.s.outerLeft), af("upsideDownInnerStairs", bf.x.innerLeft), af("upsideDownOuterStairs", bf.x.outerLeft);
+     fx("innerStairs", Kx.n.innerLeft), fx("outerStairs", Kx.n.outerLeft), fx("upsideDownInnerStairs", Kx.r.innerLeft), fx("upsideDownOuterStairs", Kx.r.outerLeft);
```

#### 738. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6113` → after: `L6603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6603) · [Before (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6113)

```diff
-         throw new Error(`Box face ${tf} has no axis for uv ${ff}`)
+         throw new Error(`Box face ${Ex} has no axis for uv ${xx}`)
```

#### 739. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6121` → after: `L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6611) · [Before (L6121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6121)

```diff
-     const of = [0, 1, 2, 3].map((ff => Array.from({
+     const jx = [0, 1, 2, 3].map((xx => Array.from({
```

#### 740. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6149` → after: `L6639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6639) · [Before (L6149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6149)

```diff
-             [Df, Cf] = uf[of [ef][If]].map((ff => {
+             [px, Yx] = Px[jx[rx][Hx]].map((xx => {
```

#### 741. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6169` → after: `L6659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6659) · [Before (L6169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6169)

```diff
-   42877: (ff, tf, If) => {
+   43057: (xx, Ex, Hx) => {
```

#### 742. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6171` → after: `L6661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6661) · [Before (L6171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6171)

```diff
-       b: () => df
+       c: () => cx
```

#### 743. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6173` → after: `L6663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6663) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6173)

```diff
-     var bf = If(459),
+     var Kx = Hx(480),
```

#### 744. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6175` → after: `L6665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6665) · [Before (L6175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6175)

```diff
-       Lf = If(42884);
+       vx = Hx(43066);
```

#### 745. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6181` → after: `L6671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6671) · [Before (L6181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6181)

```diff
-       return df.isCameraDetachedFromPlayer(ff) && null !== (tf = nf.get(ff)) && void 0 !== tf ? tf : null
+       return cx.isCameraDetachedFromPlayer(xx) && null !== (Ex = Bx.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 746. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6186` → after: `L6676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6676) · [Before (L6186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6186)

```diff
-         return !ff.jK.Ief(ff.camera.zW)
+         return !xx.uF.brx(xx.camera.W8)
```

#### 747. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6193` → after: `L6683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6683) · [Before (L6193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6193)

```diff
-         const Ef = ff.jK.Ief(ff.camera.zW);
+         const ox = xx.uF.brx(xx.camera.W8);
```

#### 748. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6199` → after: `L6689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6689) · [Before (L6199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6199)

```diff
-           df = ff.Hs.jW().vW;
+           cx = xx.Op.Z2().B5;
```

#### 749. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6201-L6202` → after: `L6691-L6692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6691-L6692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6691-L6692) · [Before (L6201-L6202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6201-L6202)

```diff
-           followEntity: Ef.XD,
-           ebf: Ef.ebf,
+           followEntity: ox.jh,
+           FKx: ox.FKx,
```

#### 750. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6204` → after: `L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6694) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6204)

```diff
-           savedZoomDistance: ff.camera.Zff,
+           savedZoomDistance: xx.camera.DEx,
```

#### 751. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6206` → after: `L6696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6696) · [Before (L6206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6206)

```diff
-           facingMode: null !== (If = Lf.facingMode) && void 0 !== If ? If : "frozen",
+           facingMode: null !== (Hx = vx.facingMode) && void 0 !== Hx ? Hx : "frozen",
```

#### 752. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6209-L6211` → after: `L6699-L6701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6699-L6701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6699-L6701) · [Before (L6209-L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6209-L6211)

```diff
-         }), ff.camera.Zff = 0, ff.camera.eW = 0, df[0] = 0, df[1] = 0, ff.jK.Gnf(ff.Iy).heading = af.heading, ff.jK.Ybf(ff.camera.zW, ff.jK.names.Zk);
-         const sf = null !== (ef = Lf.position) && void 0 !== ef ? ef : ff.camera.Wnf();
-         return ff.jK.setPosition(ff.camera.zW, [sf[0], sf[1], sf[2]]), bf(ff), !0
+         }), xx.camera.DEx = 0, xx.camera.J9 = 0, cx[0] = 0, cx[1] = 0, xx.uF.Hox(xx.gM).heading = fx.heading, xx.uF.Hrx(xx.camera.W8, xx.uF.names.RD);
+         const Tx = null !== (rx = vx.position) && void 0 !== rx ? rx : xx.camera.oox();
+         return xx.uF.setPosition(xx.camera.W8, [Tx[0], Tx[1], Tx[2]]), Kx(xx), !0
```

#### 753. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6216` → after: `L6706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6706) · [Before (L6216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6216)

```diff
-         null === (tf = ff.jK.Tm(ff.Iy)) || void 0 === tf || tf.qnf()
+         null === (Ex = xx.uF.Tm(xx.gM)) || void 0 === Ex || Ex.Tox()
```

#### 754. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6226` → after: `L6716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6716) · [Before (L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6226)

```diff
-         return null !== (tf = null === (If = af(ff)) || void 0 === If ? void 0 : If.facing.heading) && void 0 !== tf ? tf : ff.camera.heading
+         return null !== (Ex = null === (Hx = fx(xx)) || void 0 === Hx ? void 0 : Hx.facing.heading) && void 0 !== Ex ? Ex : xx.camera.heading
```

#### 755. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6231` → after: `L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6721) · [Before (L6231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6231)

```diff
-         if (!If) return ef().copy(tf, ff.camera.Lbf());
+         if (!Hx) return rx().copy(Ex, xx.camera.XKx());
```

#### 756. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6243-L6244` → after: `L6733-L6734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6733-L6734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6733-L6734) · [Before (L6243-L6244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6243-L6244)

```diff
-         ff.jK.Qq(ff.camera.zW, ff.jK.names.Zk, {
-           XD: If.followEntity,
+         xx.uF.T_(xx.camera.W8, xx.uF.names.RD, {
+           jh: Hx.followEntity,
```

#### 757. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6246-L6248` → after: `L6736-L6738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6736-L6738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6736-L6738) · [Before (L6246-L6248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6246-L6248)

```diff
-           ebf: If.ebf
-         }), ff.camera.Zff = If.savedZoomDistance, ff.camera.eW = If.savedZoomDistance;
-         const ef = ff.Hs.jW().vW;
+           FKx: Hx.FKx
+         }), xx.camera.DEx = Hx.savedZoomDistance, xx.camera.J9 = Hx.savedZoomDistance;
+         const rx = xx.Op.Z2().B5;
```

#### 758. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6252` → after: `L6742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6742) · [Before (L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6252)

```diff
-         return null !== (tf = null === (If = af(ff)) || void 0 === If ? void 0 : If.savedZoomDistance) && void 0 !== tf ? tf : 0
+         return null !== (Ex = null === (Hx = fx(xx)) || void 0 === Hx ? void 0 : Hx.savedZoomDistance) && void 0 !== Ex ? Ex : 0
```

#### 759. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6255` → after: `L6745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6745) · [Before (L6255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6255)

```diff
-         return null !== (tf = null === (If = af(ff)) || void 0 === If ? void 0 : If.savedRigShift) && void 0 !== tf ? tf : Ef
+         return null !== (Ex = null === (Hx = fx(xx)) || void 0 === Hx ? void 0 : Hx.savedRigShift) && void 0 !== Ex ? Ex : ox
```

#### 760. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6258-L6259` → after: `L6748-L6749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6748-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6748-L6749) · [Before (L6258-L6259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6258-L6259)

```diff
-           bf = If && ff.jK.DW(If.followEntity);
-         return !!bf && (If.ebf ? If.ebf(tf, !0, If.followOffset) : ef().copy(tf, If.followOffset), ef().add(tf, bf.wW, tf), !0)
+           Kx = Hx && xx.uF.K8(Hx.followEntity);
+         return !!Kx && (Hx.FKx ? Hx.FKx(Ex, !0, Hx.followOffset) : rx().copy(Ex, Hx.followOffset), rx().add(Ex, Kx.B3, Ex), !0)
```

#### 761. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6268` → after: `L6758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6758) · [Before (L6268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6268)

```diff
-         return null !== (tf = null === (If = af(ff)) || void 0 === If ? void 0 : If.facing.pitch) && void 0 !== tf ? tf : ff.camera.pitch
+         return null !== (Ex = null === (Hx = fx(xx)) || void 0 === Hx ? void 0 : Hx.facing.pitch) && void 0 !== Ex ? Ex : xx.camera.pitch
```

#### 762. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6272` → after: `L6762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6762) · [Before (L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6272)

```diff
-         return zf(ff) ? Df(ff, tf) : ef().copy(tf, ff.camera.Lbf())
+         return hx(xx) ? px(xx, Ex) : rx().copy(Ex, xx.camera.XKx())
```

#### 763. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6281` → after: `L6771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6771) · [Before (L6281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6281)

```diff
-         tf(ff) ? ff.jK.setPosition(ff.camera.zW, bf) : If(ff, {
+         Ex(xx) ? xx.uF.setPosition(xx.camera.W8, Kx) : Hx(xx, {
```

#### 764. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6286` → after: `L6776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6776) · [Before (L6286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6286)

```diff
-         const af = ff.jK.Gnf(ff.Iy);
+         const fx = xx.uF.Hox(xx.gM);
```

#### 765. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6291` → after: `L6781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6781) · [Before (L6291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6291)

```diff
-   42860: (ff, tf, If) => {
+   43049: (xx, Ex, Hx) => {
```

#### 766. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6293-L6295` → after: `L6783-L6785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6783-L6785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6783-L6785) · [Before (L6293-L6295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6293-L6295)

```diff
-       d: () => Lf,
-       g: () => ef,
-       h: () => nf
+       b: () => vx,
+       c: () => rx,
+       e: () => Bx
```

#### 767. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6297` → after: `L6787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6787) · [Before (L6297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6297)

```diff
-     var bf = If(3082);
+     var Kx = Hx(3130);
```

#### 768. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6301-L6302` → after: `L6791-L6792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6791-L6792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6791-L6792) · [Before (L6301-L6302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6301-L6302)

```diff
-       const ef = (0, bf.i)();
-       return null !== (tf = null === (If = ef.oD[ef.Iy][ff]) || void 0 === If ? void 0 : If.canAttack) && void 0 !== tf && tf || Lf(ff)
+       const rx = (0, Kx.e)();
+       return null !== (Ex = null === (Hx = rx.Yh[rx.gM][xx]) || void 0 === Hx ? void 0 : Hx.canAttack) && void 0 !== Ex && Ex || vx(xx)
```

#### 769. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6308-L6309` → after: `L6798-L6799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6798-L6799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6798-L6799) · [Before (L6308-L6309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6308-L6309)

```diff
-       const ef = (0, bf.i)();
-       return null !== (tf = null === (If = ef.oD[ef.Iy][ff]) || void 0 === If ? void 0 : If.interactable) && void 0 !== tf && tf
+       const rx = (0, Kx.e)();
+       return null !== (Ex = null === (Hx = rx.Yh[rx.gM][xx]) || void 0 === Hx ? void 0 : Hx.interactable) && void 0 !== Ex && Ex
```

#### 770. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6315-L6316` → after: `L6805-L6806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6805-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6805-L6806) · [Before (L6315-L6316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6315-L6316)

```diff
-           const ff = (0, bf.i)(),
-             tf = ff.oD[ff.Iy];
+           const xx = (0, Kx.e)(),
+             Ex = xx.Yh[xx.gM];
```

#### 771. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6323` → after: `L6813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6813) · [Before (L6323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6323)

```diff
-       const nf = null !== ff && void 0 !== ff ? ff : bf.j.localPlayerPickActionHelper;
+       const Bx = null !== xx && void 0 !== xx ? xx : Kx.i.localPlayerPickActionHelper;
```

#### 772. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6325-L6327` → after: `L6815-L6817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6815-L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6815-L6817) · [Before (L6325-L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6325-L6327)

```diff
-       const Ef = (0, bf.i)(),
-         af = null !== (If = nf.getPickEntityResult(null !== (ef = null !== tf && void 0 !== tf ? tf : Ef.pnf) && void 0 !== ef ? ef : Ef.camera.Lbf())) && void 0 !== If ? If : null;
-       return Lf(af) ? af : null
+       const ox = (0, Kx.e)(),
+         fx = null !== (Hx = Bx.getPickEntityResult(null !== (rx = null !== Ex && void 0 !== Ex ? Ex : ox.pox) && void 0 !== rx ? rx : ox.camera.XKx())) && void 0 !== Hx ? Hx : null;
+       return vx(fx) ? fx : null
```

#### 773. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6330` → after: `L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6820) · [Before (L6330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6330)

```diff
-   42485: (ff, tf, If) => {
+   42668: (xx, Ex, Hx) => {
```

#### 774. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6332` → after: `L6822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6822) · [Before (L6332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6332)

```diff
-       b: () => sf
+       c: () => Tx
```

#### 775. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6334-L6336` → after: `L6824-L6826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6824-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6824-L6826) · [Before (L6334-L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6334-L6336)

```diff
-     var bf = If(3658),
-       ef = If(40236),
-       Lf = If(40228);
+     var Kx = Hx(3722),
+       rx = Hx(40411),
+       vx = Hx(40402);
```

#### 776. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6340` → after: `L6830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6830) · [Before (L6340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6340)

```diff
-         this.FD = ff, this.now = tf, this.animations = new Map, this.warned = new Set
+         this.Oh = xx, this.now = Ex, this.animations = new Map, this.warned = new Set
```

#### 777. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6349` → after: `L6839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6839) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6349)

```diff
-         "clip" === (null === Df || void 0 === Df ? void 0 : Df.kind) && (null === sf || void 0 === sf || null === (zf = sf.getRigController()) || void 0 === zf || zf.stopClip(Df.gL));
+         "clip" === (null === px || void 0 === px ? void 0 : px.kind) && (null === Tx || void 0 === Tx || null === (hx = Tx.getRigController()) || void 0 === hx || hx.stopClip(px.Xr));
```

#### 778. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6351-L6352` → after: `L6841-L6842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6841-L6842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6841-L6842) · [Before (L6351-L6352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6351-L6352)

```diff
-           WL: bf,
-           qL: Math.max(Lf, 0),
+           Dr: Kx,
+           Fr: Math.max(vx, 0),
```

#### 779. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6360` → after: `L6850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6850) · [Before (L6360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6360)

```diff
-         if (null === sf || void 0 === sf || sf.stopAnimation(tf), null === af || tf !== ef.g.Custom) return void this.forget(ff, tf);
+         if (null === Tx || void 0 === Tx || Tx.stopAnimation(Ex), null === fx || Ex !== rx.e.Custom) return void this.forget(xx, Ex);
```

#### 780. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6363-L6364` → after: `L6853-L6854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6853-L6854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6853-L6854) · [Before (L6363-L6364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6363-L6364)

```diff
-           gL: af,
-           pL: Math.max(df, 0),
+           Xr: fx,
+           qr: Math.max(cx, 0),
```

#### 781. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6368-L6369` → after: `L6858-L6859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6858-L6859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6858-L6859) · [Before (L6368-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6368-L6369)

```diff
-         const of = null !== (Ef = null === sf || void 0 === sf ? void 0 : sf.getRigController()) && void 0 !== Ef ? Ef : null;
-         null !== of && this.playClip(Xf, of)
+         const jx = null !== (ox = null === Tx || void 0 === Tx ? void 0 : Tx.getRigController()) && void 0 !== ox ? ox : null;
+         null !== jx && this.playClip(Zx, jx)
```

#### 782. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6379-L6380` → after: `L6869-L6870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6869-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6869-L6870) · [Before (L6379-L6380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6379-L6380)

```diff
-             qL: Ef,
-             WL: af,
+             Fr: ox,
+             Dr: fx,
```

#### 783. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6388` → after: `L6878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6878) · [Before (L6388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6388)

```diff
-         const bf = null === (If = this.animations.get(ff)) || void 0 === If ? void 0 : If.get(ef.g.Custom);
+         const Kx = null === (Hx = this.animations.get(xx)) || void 0 === Hx ? void 0 : Hx.get(rx.e.Custom);
```

#### 784. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6393` → after: `L6883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6883) · [Before (L6393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6393)

```diff
-         return [...null !== (tf = null === (If = this.animations.get(ff)) || void 0 === If ? void 0 : If.keys()) && void 0 !== tf ? tf : []]
+         return [...null !== (Ex = null === (Hx = this.animations.get(xx)) || void 0 === Hx ? void 0 : Hx.keys()) && void 0 !== Ex ? Ex : []]
```

#### 785. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6397` → after: `L6887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6887) · [Before (L6397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6397)

```diff
-         for (const [bf, ef] of null !== (If = this.animations.get(ff)) && void 0 !== If ? If : []) {
+         for (const [Kx, rx] of null !== (Hx = this.animations.get(xx)) && void 0 !== Hx ? Hx : []) {
```

#### 786. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6401` → after: `L6891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6891) · [Before (L6401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6401)

```diff
-             qL: ef.qL
+             Fr: rx.Fr
```

#### 787. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6403-L6404` → after: `L6893-L6894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6893-L6894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6893-L6894) · [Before (L6403-L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6403-L6404)

```diff
-             gL: ef.gL,
-             qL: ef.qL
+             Xr: rx.Xr,
+             Fr: rx.Fr
```

#### 788. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6417` → after: `L6907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6907) · [Before (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6417)

```diff
-             if (null === bf || void 0 === bf || bf.stopAnimation(tf), "clip" === ef.kind) null === bf || void 0 === bf || null === (ff = bf.getRigController()) || void 0 === ff || ff.stopClip(ef.gL)
+             if (null === Kx || void 0 === Kx || Kx.stopAnimation(Ex), "clip" === rx.kind) null === Kx || void 0 === Kx || null === (xx = Kx.getRigController()) || void 0 === xx || xx.stopClip(rx.Xr)
```

#### 789. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6424` → after: `L6914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6914) · [Before (L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6424)

```diff
-         return null !== (tf = this.FD.jK.getState(ff, "animator")) && void 0 !== tf ? tf : null
+         return null !== (Ex = this.Oh.uF.getState(xx, "animator")) && void 0 !== Ex ? Ex : null
```

#### 790. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6436-L6439` → after: `L6926-L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6926-L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6926-L6929) · [Before (L6436-L6439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6436-L6439)

```diff
-           gL: If,
-           WL: bf,
-           qL: ef,
-           pL: Lf,
+           Xr: Hx,
+           Dr: Kx,
+           Fr: rx,
+           qr: vx,
```

#### 791. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6442` → after: `L6932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6932) · [Before (L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6442)

```diff
-         "noClip" === af ? this.warnOnce(`${If}|${df}`, `Can't play "${If}": ${df} has no clip by that name`) : "ambiguous" === af && this.warnOnce(`${If}|${df}`, `Can't play "${If}" on ${df}: several clips are called that, so give its full name`)
+         "noClip" === fx ? this.warnOnce(`${Hx}|${cx}`, `Can't play "${Hx}": ${cx} has no clip by that name`) : "ambiguous" === fx && this.warnOnce(`${Hx}|${cx}`, `Can't play "${Hx}" on ${cx}: several clips are called that, so give its full name`)
```

#### 792. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6453` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6943) · [Before (L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6453)

```diff
-         this.now = tf, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
+         this.now = Ex, this.animations = void 0, this.attachments = new Map, this.attachmentGenerations = new Map, this.nextAttachmentGeneration = 0, this.meshRevisions = new Map, this.nextMeshRevision = 0, this.particleSystemUpdates = new Map, this.effects = new Map, this.floati … [truncated]
```

#### 793. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6456` → after: `L6946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6946) · [Before (L6456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6456)

```diff
-         Df(this.attachments, ff).set(tf.st, tf), this.bumpMeshRevision(ff)
+         px(this.attachments, xx).set(Ex.mH, Ex), this.bumpMeshRevision(xx)
```

#### 794. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6463` → after: `L6953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6953) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6463)

```diff
-         return [...null !== (tf = null === (If = this.attachments.get(ff)) || void 0 === If ? void 0 : If.values()) && void 0 !== tf ? tf : []]
+         return [...null !== (Ex = null === (Hx = this.attachments.get(xx)) || void 0 === Hx ? void 0 : Hx.values()) && void 0 !== Ex ? Ex : []]
```

#### 795. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6481` → after: `L6971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR6971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L6971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L6971) · [Before (L6481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6481)

```diff
-         ef || (ef = Object.create(null), this.particleSystemUpdates.set(ff, ef)), (0, bf.s)(ef[tf] ??= {}, If), this.bumpMeshRevision(ff)
+         rx || (rx = Object.create(null), this.particleSystemUpdates.set(xx, rx)), (0, Kx.p)(rx[Ex] ??= {}, Hx), this.bumpMeshRevision(xx)
```

#### 796. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6512` → after: `L7002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7002) · [Before (L6512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6512)

```diff
-         return null !== (tf = this.effects.get(ff)) && void 0 !== tf ? tf : Ef
+         return null !== (Ex = this.effects.get(xx)) && void 0 !== Ex ? Ex : ox
```

#### 797. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6520` → after: `L7010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7010) · [Before (L6520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6520)

```diff
-           LI: tf ? If : null
+           Dx: Ex ? Hx : null
```

#### 798. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6527` → after: `L7017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7017) · [Before (L6527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6527)

```diff
-         tf ? this.af.add(ff) : this.af.delete(ff)
+         Ex ? this.DE.add(xx) : this.DE.delete(xx)
```

#### 799. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6530` → after: `L7020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7020) · [Before (L6530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6530)

```diff
-         return this.af.has(ff)
+         return this.DE.has(xx)
```

#### 800. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6537` → after: `L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7027) · [Before (L6537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6537)

```diff
-         return null !== (tf = this.healthFracs.get(ff)) && void 0 !== tf ? tf : null
+         return null !== (Ex = this.healthFracs.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 801. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6540` → after: `L7030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7030) · [Before (L6540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6540)

```diff
-         this.animations.remove(ff), this.attachments.delete(ff), this.attachmentGenerations.delete(ff), this.particleSystemUpdates.delete(ff), this.meshRevisions.delete(ff), this.effects.delete(ff), this.floating.delete(ff), this.af.delete(ff), this.healthFracs.delete(ff)
+         this.animations.remove(xx), this.attachments.delete(xx), this.attachmentGenerations.delete(xx), this.particleSystemUpdates.delete(xx), this.meshRevisions.delete(xx), this.effects.delete(xx), this.floating.delete(xx), this.DE.delete(xx), this.healthFracs.delete(xx)
```

#### 802. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6543` → after: `L7033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7033) · [Before (L6543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6543)

```diff
-         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.af.clear(), this.healthFracs.clear()
+         this.animations.clear(), this.attachments.clear(), this.attachmentGenerations.clear(), this.particleSystemUpdates.clear(), this.meshRevisions.clear(), this.effects.clear(), this.floating.clear(), this.DE.clear(), this.healthFracs.clear()
```

#### 803. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6556-L6559` → after: `L7046-L7049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7046-L7049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7046-L7049) · [Before (L6556-L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6556-L6559)

```diff
-               st: tf,
-               Dt: If,
-               zt: bf,
-               ut: ef
+               mH: Ex,
+               OH: Hx,
+               WH: Kx,
+               iH: rx
```

#### 804. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6562-L6564` → after: `L7052-L7054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7052-L7054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7052-L7054) · [Before (L6562-L6564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6562-L6564)

```diff
-               Dt: If,
-               zt: bf,
-               ut: ef
+               OH: Hx,
+               WH: Kx,
+               iH: rx
```

#### 805. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6568` → after: `L7058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7058) · [Before (L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6568)

```diff
-           zK: JSON.parse(JSON.stringify(null !== (tf = this.particleSystemUpdates.get(ff)) && void 0 !== tf ? tf : {})),
+           mD: JSON.parse(JSON.stringify(null !== (Ex = this.particleSystemUpdates.get(xx)) && void 0 !== Ex ? Ex : {})),
```

#### 806. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6570-L6572` → after: `L7060-L7062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7060-L7062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7060-L7062) · [Before (L6570-L6572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6570-L6572)

```diff
-           floating: null !== (If = this.floating.get(ff)) && void 0 !== If ? If : null,
-           af: this.af.has(ff),
-           Ie: this.getHealthFrac(ff)
+           floating: null !== (Hx = this.floating.get(xx)) && void 0 !== Hx ? Hx : null,
+           DE: this.DE.has(xx),
+           jx: this.getHealthFrac(xx)
```

#### 807. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6576` → after: `L7066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7066) · [Before (L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6576)

```diff
-         return this.animations.retainedTypes(ff).length > 0 || this.attachments.has(ff) || this.attachmentGenerations.has(ff) || this.particleSystemUpdates.has(ff) || this.effects.has(ff) || this.floating.has(ff) || this.af.has(ff) || this.healthFracs.has(ff)
+         return this.animations.retainedTypes(xx).length > 0 || this.attachments.has(xx) || this.attachmentGenerations.has(xx) || this.particleSystemUpdates.has(xx) || this.effects.has(xx) || this.floating.has(xx) || this.DE.has(xx) || this.healthFracs.has(xx)
```

#### 808. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6596` → after: `L7086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7086) · [Before (L6596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6596)

```diff
-   42509: (ff, tf, If) => {
+   42694: (xx, Ex, Hx) => {
```

#### 809. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6602` → after: `L7092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7092) · [Before (L6602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6602)

```diff
-       m: () => oI
+       l: () => hH
```

#### 810. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6604-L6607` → after: `L7094-L7097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7094-L7097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7094-L7097) · [Before (L6604-L6607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6604-L6607)

```diff
-     var bf = If(41721),
-       ef = If(41730),
-       Lf = If(3068),
-       nf = If(40130);
+     var Kx = Hx(41937),
+       rx = Hx(41945),
+       vx = Hx(3118),
+       Bx = Hx(40309);
```

#### 811. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6641` → after: `L7131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7131) · [Before (L6641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6641)

```diff
-       return null !== tf && void 0 !== tf ? tf : Ef[ff]
+       return null !== Ex && void 0 !== Ex ? Ex : ox[xx]
```

#### 812. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6644-L6653` → after: `L7134-L7143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7134-L7143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7134-L7143) · [Before (L6644-L6653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6644-L6653)

```diff
-     var sf = If(42743),
-       Df = If(42659),
-       zf = If(42541),
-       uf = If(3082),
-       Xf = If(42517),
-       of = If(42869),
-       Cf = If(42890),
-       wf = If(3658),
-       Uf = If(42897),
-       Jf = If(42485);
+     var Tx = Hx(42946),
+       px = Hx(42872),
+       hx = Hx(42729),
+       Px = Hx(3130),
+       Zx = Hx(42703),
+       jx = Hx(43053),
+       Yx = Hx(43069),
+       Sx = Hx(3722),
+       dx = Hx(43074),
+       Gx = Hx(42668);
```

#### 813. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6665-L6668` → after: `L7155-L7158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7155-L7158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7155-L7158) · [Before (L6665-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6665-L6668)

```diff
-           ct: If,
-           st: bf,
-           Dt: ef
-         } = tf, Lf = (0, nf.d)(If), Ef = ff.jK.iW(Lf);
+           eH: Hx,
+           mH: Kx,
+           OH: rx
+         } = Ex, vx = (0, Bx.e)(Hx), ox = xx.uF.Y5(vx);
```

#### 814. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6670-L6672` → after: `L7160-L7162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7160-L7162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7160-L7162) · [Before (L6670-L6672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6670-L6672)

```diff
-         const af = Ef.Ix;
-         if (null === af) return console.error(`attachMeshToEntity: parent ${If} has no thin instance - not supported`), null;
-         const df = ff.Hs.Cx,
+         const fx = ox.ZC;
+         if (null === fx) return console.error(`attachMeshToEntity: parent ${Hx} has no thin instance - not supported`), null;
+         const cx = xx.Op.YC,
```

#### 815. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6674` → after: `L7164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7164) · [Before (L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6674)

```diff
-         return null === sf ? (console.error(`Couldn't find node ${bf} on ${If} to attach mesh ${ef}`), null) : {
+         return null === Tx ? (console.error(`Couldn't find node ${Kx} on ${Hx} to attach mesh ${rx}`), null) : {
```

#### 816. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6690` → after: `L7180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7180) · [Before (L6690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6690)

```diff
-       }(ff, If), tf.Dt && function(ff, tf, If) {
+       }(xx, Hx), Ex.OH && function(xx, Ex, Hx) {
```

#### 817. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6692-L6696` → after: `L7182-L7186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7182-L7186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7182-L7186) · [Before (L6692-L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6692-L6696)

```diff
-           ct: bf,
-           Dt: ef,
-           st: Lf,
-           zt: nf,
-           ut: Ef
+           eH: Kx,
+           OH: rx,
+           mH: vx,
+           WH: Bx,
+           iH: ox
```

#### 818. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6702-L6703` → after: `L7192-L7193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7192-L7193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7192-L7193) · [Before (L6702-L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6702-L6703)

```diff
-         } = tf, of = (0, wf.w)(ef);
-         if (!of) return;
+         } = Ex, jx = (0, Sx.t)(rx);
+         if (!jx) return;
```

#### 819. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6707` → after: `L7197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7197) · [Before (L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6707)

```diff
-         } = of, Vf = (0, Jf.b)(ff).bumpAttachmentGeneration(Xf, Lf), jf = {
+         } = jx, Xx = (0, Gx.c)(xx).bumpAttachmentGeneration(Zx, vx), qx = {
```

#### 820. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6710-L6711` → after: `L7200-L7201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7200-L7201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7200-L7201) · [Before (L6710-L6711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6710-L6711)

```diff
-           zt: nf,
-           ut: Ef,
+           WH: Bx,
+           iH: ox,
```

#### 821. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6713` → after: `L7203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7203) · [Before (L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6713)

```diff
-           st: Lf,
+           mH: vx,
```

#### 822. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6722` → after: `L7212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7212) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6722)

```diff
-           } = If, Ef = uf.j.itemsClient[ef];
+           } = Hx, ox = Px.i.itemsClient[rx];
```

#### 823. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6725` → after: `L7215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7215) · [Before (L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6725)

```diff
-             [df, sf, Df] = Array.isArray(Lf) ? Lf : [Lf, Lf, Lf],
+             [cx, Tx, px] = Array.isArray(vx) ? vx : [vx, vx, vx],
```

#### 824. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6732` → after: `L7222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7222) · [Before (L6732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6732)

```diff
-             of = Uf.e.includes(nf) ? nf : void 0;
+             jx = dx.g.includes(Bx) ? Bx : void 0;
```

#### 825. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6736` → after: `L7226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7226) · [Before (L6736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6736)

```diff
-           }, of, (If => {
+           }, jx, (Hx => {
```

#### 826. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6741` → after: `L7231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7231) · [Before (L6741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6741)

```diff
-         const Pf = (0, uf.e)().client.meshCreator.getEntityMesh(Tf, Sf, (tf => {
+         const Vx = (0, Px.d)().client.meshCreator.getEntityMesh(ax, Fx, (Ex => {
```

#### 827. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6743` → after: `L7233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7233) · [Before (L6743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6743)

```diff
-             if (ef = If, !("htf" in ef) || !0 !== ef.htf) return void console.error(`Box attachment ${If.name} is not an instance`);
+             if (rx = Hx, !("SHx" in rx) || !0 !== rx.SHx) return void console.error(`Box attachment ${Hx.name} is not an instance`);
```

#### 828. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6746` → after: `L7236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7236) · [Before (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6746)

```diff
-               nf = Kf(If.ps, Lf),
+               Bx = Ax(Hx.mp, vx),
```

#### 829. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6748-L6750` → after: `L7238-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7238-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7238-L7240) · [Before (L6748-L6750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6748-L6750)

```diff
-                 const ef = If.zbf.aShaderPackItem,
-                   Lf = (0, Cf.g)(bf),
-                   nf = `nodeAttachment|${If.name}|${If.uniqueId}|${Lf}`;
+                 const rx = Hx.kKx.aShaderPackItem,
+                   vx = (0, Yx.i)(Kx),
+                   Bx = `nodeAttachment|${Hx.name}|${Hx.uniqueId}|${vx}`;
```

#### 830. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6752-L6753` → after: `L7242-L7243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7242-L7243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7242-L7243) · [Before (L6752-L6753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6752-L6753)

```diff
-                   const Ef = If.clone(`thinNodeAttachment_${If.name}|${Lf}`, null);
-                   Ef.makeGeometryUnique(), bf && (Ef.sideOrientation = zf.e.ClockWiseSideOrientation), tf.newObjectType(nf, Ef, {
+                   const ox = Hx.clone(`thinNodeAttachment_${Hx.name}|${vx}`, null);
+                   ox.makeGeometryUnique(), Kx && (ox.sideOrientation = hx.b.ClockWiseSideOrientation), Ex.newObjectType(Bx, ox, {
```

#### 831. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6756-L6757` → after: `L7246-L7247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7246-L7247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7246-L7247) · [Before (L6756-L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6756-L6757)

```diff
-                     strides: ef ? Af : Yf
-                   }), tf.setPickableForType(nf, !1), ff.Hs.TLf(Ef)
+                     strides: rx ? Dx : wx
+                   }), Ex.setPickableForType(Bx, !1), xx.Op.yvx(ox)
```

#### 832. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6762` → after: `L7252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7252) · [Before (L6762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6762)

```diff
-               }(ff, tf, If.vtf, lf(nf, Lf));
+               }(xx, Ex, Hx.dHx, bx(Bx, vx));
```

#### 833. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6769` → after: `L7259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7259) · [Before (L6769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6769)

```diff
-           Ix: mf
+           ZC: lx
```

#### 834. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6772` → after: `L7262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7262) · [Before (L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6772)

```diff
-         yf && !yf.XM() && (! function(ff, tf, If, bf) {
+         Ix && !Ix.JC() && (! function(xx, Ex, Hx, Kx) {
```

#### 835. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6774` → after: `L7264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7264) · [Before (L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6774)

```diff
-         }(ff.Hs, yf, nf, Ef), af.attachTransformNode(yf, df, sf))
+         }(xx.Op, Ix, Bx, ox), fx.attachTransformNode(Ix, cx, Tx))
```

#### 836. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6779` → after: `L7269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7269) · [Before (L6779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6779)

```diff
-       return !tf.has(If.parentThinObjectId) || (0, Jf.b)(ff).getAttachmentGeneration(If.clientifiedAttachToEId, If.st) !== If.generation
+       return !Ex.has(Hx.parentThinObjectId) || (0, Gx.c)(xx).getAttachmentGeneration(Hx.clientifiedAttachToEId, Hx.mH) !== Hx.generation
```

#### 837. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6787` → after: `L7277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7277) · [Before (L6787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6787)

```diff
-       return new ef.n(tf ? -ff.x : ff.x, ff.y, ff.z)
+       return new rx.l(Ex ? -xx.x : xx.x, xx.y, xx.z)
```

#### 838. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6791` → after: `L7281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7281) · [Before (L6791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6791)

```diff
-       return (0, Cf.d)(ff.x * ff.y * ff.z < 0, tf)
+       return (0, Yx.g)(xx.x * xx.y * xx.z < 0, Ex)
```

#### 839. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6799-L6800` → after: `L7289-L7290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7289-L7290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7289-L7290) · [Before (L6799-L6800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6799-L6800)

```diff
-         zt: df,
-         ut: Df,
+         WH: cx,
+         iH: px,
```

#### 840. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6803` → after: `L7293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7293) · [Before (L6803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6803)

```diff
-       Qf(tf, If, df, Df), tf.setScale(If, bf.x, bf.y, bf.z), tf.attachThinObject(If, Ef, af), tf.set(If, "aOpacity", (0, of.e)(ff, zf)), tf.set(If, "aLightLevels", null !== (Lf = null === (nf = ff.jK.vnf(zf)) || void 0 === nf ? void 0 : nf._lightLevels) && void 0 !== Lf ? Lf : sf … [truncated]
+       nx(Ex, Hx, cx, px), Ex.setScale(Hx, Kx.x, Kx.y, Kx.z), Ex.attachThinObject(Hx, ox, fx), Ex.set(Hx, "aOpacity", (0, jx.c)(xx, hx)), Ex.set(Hx, "aLightLevels", null !== (vx = null === (Bx = xx.uF.xox(hx)) || void 0 === Bx ? void 0 : Bx._lightLevels) && void 0 !== vx ? vx : Tx … [truncated]
```

#### 841. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6809` → after: `L7299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7299) · [Before (L6809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6809)

```diff
-       const ff = (0, uf.i)();
+       const xx = (0, Px.e)();
```

#### 842. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6811-L6817` → after: `L7301-L7307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7301-L7307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7301-L7307) · [Before (L6811-L6817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6811-L6817)

```diff
-           st: If
-         }] of(0, Jf.b)(ff).iterateAttachments()) Tf(ff, {
-         ct: tf,
-         st: If,
-         Dt: null,
-         zt: [0, 0, 0],
-         ut: [0, 0, 0]
+           mH: Hx
+         }] of(0, Gx.c)(xx).iterateAttachments()) ax(xx, {
+         eH: Ex,
+         mH: Hx,
+         OH: null,
+         WH: [0, 0, 0],
+         iH: [0, 0, 0]
```

#### 843. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6829-L6832` → after: `L7319-L7322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7319-L7322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7319-L7322) · [Before (L6829-L6832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6829-L6832)

```diff
-     If(22);
-     var Sf = If(28),
-       Vf = If(42467);
-     If(42902);
+     Hx(25);
+     var Fx = Hx(30),
+       Xx = Hx(42656);
+     Hx(43079);
```

#### 844. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6834-L6837` → after: `L7324-L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7324-L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7324-L7327) · [Before (L6834-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6834-L6837)

```diff
-     var Rf = If(1628),
-       Pf = If(1303),
-       yf = If(1387);
-     If(42877), If(1089), If(11391);
+     var gx = Hx(1646),
+       Vx = Hx(1331),
+       Ix = Hx(1404);
+     Hx(43057), Hx(1083), Hx(11598);
```

#### 845. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6839-L6858` → after: `L7329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7329) · [Before (L6839-L6858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6839-L6858)

```diff
-     const qf = [0, 1, 8, 255, "length", "d", "e", "f", "c", "g", "undefined", void 0, 3, "b", 63, 6, "fromCodePoint", 7, 12, "push", "a", 13, 201, 2, 5, 172, 4, 47, 126, 14, "h", 117, 134, 91, 159, 8191, 88, 113, 77, 1023, 65536, 178, 10, 55296, 56320, 9, 217, 128, 31, 15, 18, 21 … [truncated]
- 
-     function gf(...ff) {
-       return ff[qf[4]] = qf[1], typeof mf[ff[qf[0]]] === qf[10] ? mf[ff[qf[0]]] = function(ff) {
-         var tf, If, bf, ef, Lf, nf, Ef;
-         for (Hf(tf = "" + (ff || ""), If = tf.length, bf = [], ef = qf[0], Lf = qf[0], nf = -qf[1]), Ef = qf[0]; Ef < If; Ef++) {
-           var af = 'd9Qm(x<=U2~Zl_)H,&"g%@R$St1kaqA`cB/wf{huyKN?b}TrFX;oI60s.vCzVD]e|8iL5PM3p7O>W*Yn!^G#J:j4E[+'.indexOf(tf[Ef]);
-           if (af !== -qf[1])
-             if (nf < qf[0]) nf = af;
-             else {
-               Hf(nf += af * qf[33], ef |= nf << Lf, Lf += (nf & qf[35]) > qf[36] ? qf[21] : qf[29]);
-               do {
-                 Hf(bf.push(ef & qf[3]), ef >>= qf[2], Lf -= qf[2])
-               } while (Lf > qf[17]);
-               nf = -qf[1]
-             }
- ... (4 more removed lines; see GitHub link above)
+     const Ox = [1, 63, 0, "h", 116, "i", "g", 5, 6, "d", 8, 255, "length", "b", 112, 3, "a", 106, "undefined", void 0, "c", 79, 205, 153, "fromCodePoint", 7, 12, "push", 227, 91, 8191, 88, 13, 14, !1, 4, 2, 127, 207, 128, !0, 144, null, 130, 131, 132, 133, "te", 141, "||", "split … [truncated]
```

#### 846. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6861` → after: `L7332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7332) · [Before (L6861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6861)

```diff
-       return ff[qf[4]] = qf[1], typeof Nf !== qf[10] && Nf ? (new Nf).decode(new Gf(ff[qf[0]])) : typeof Zf !== qf[10] && Zf ? Zf.from(ff[qf[0]]).toString("utf-8") : Wf(ff[qf[0]])
+       return xx[Ox[12]] = Ox[0], typeof kx !== Ox[18] && kx ? (new kx).decode(new Mx(xx[Ox[2]])) : typeof Jx !== Ox[18] && Jx ? Jx.from(xx[Ox[2]]).toString("utf-8") : Lx(xx[Ox[2]])
```

#### 847. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6869-L6870` → after: `L7340-L7341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7340-L7341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7340-L7341) · [Before (L6869-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6869-L6870)

```diff
-     Hf(mf = {}, hf = ["cF`at3(NT.W!l,%K[]c0N>BK52sW^(=", 'wO"o3O<C!lne+tj/q/Q', "m@U<kY<SXl", "LF=Y0TBw#vgF3h:wBo@scwjSt&Kzw)~hi<eW66rrm", "LmFXy739%gB]Er:asd", 'R0r0u5>_*.(ppkDwCmfOGY>_Yzhiy#L`uqUA]p>K%0"k9', 'Fo2cpnU"I21plf+RG<:`CoY</vF]m1Ztp&r(@;+!&v1', "4&@`4WWOD6..4)&uRHkc{D … [truncated]
-       Hf(ff[qf[4]] = qf[0], ff[qf[8]] = [function() {
+     zx(lx = {}, yx = ["Kc7]|%njU", "SQ9@cS3Ifv[r[XJ`J<PxvD[=]?J[QLri,X,xJSK", 'S98`~$eeC6j3s&"l`Xx5[tZaUW', "e~J93@`ufJlv+*|Is?H_^R6rG<|)UL2`~9x<7%$Bf?ZOG%G`4j", '"DU)71s~(mO:r;zl>ipZo/*IT*]]f;l`h9}(dpA!gJ1:Jzj"', 'V||][by7tzRY+&6!6cI@%%oIy|FV"{pQP3y50~vI/#"u|C(;f/#=A2!EONy', ".< … [truncated]
+       zx(xx[Ox[12]] = Ox[2], xx[Ox[16]] = [function() {
```

#### 848. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6878` → after: `L7349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7349) · [Before (L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6878)

```diff
-       }], ff[qf[5]] = qf[11], ff[qf[6]] = []);
+       }], xx[Ox[13]] = Ox[19], xx[Ox[14]] = []);
```

#### 849. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6880` → after: `L7351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7351) · [Before (L6880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6880)

```diff
-         Hf(ff[qf[5]] = Object, ff[qf[6]][qf[19]]("".__proto__.constructor.name))
+         zx(xx[Ox[13]] = Object, xx[Ox[14]][Ox[27]]("".__proto__.constructor.name))
```

#### 850. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6882-L6885` → after: `L7353-L7356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7353-L7356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7353-L7356) · [Before (L6882-L6885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6882-L6885)

```diff
-       ff: for (ff[qf[7]] = qf[0]; ff[qf[7]] < ff[qf[8]][qf[4]]; ff[qf[7]]++) try {
-         for (ff[qf[5]] = ff[qf[8]][ff[qf[7]]](), ff[qf[9]] = qf[0]; ff[qf[9]] < ff[qf[6]][qf[4]]; ff[qf[9]]++)
-           if (typeof ff[qf[5]][ff[qf[6]][ff[qf[9]]]] === qf[10]) continue ff;
-         return ff[qf[5]]
+       xx: for (xx[Ox[15]] = Ox[2]; xx[Ox[15]] < xx[Ox[16]][Ox[12]]; xx[Ox[15]]++) try {
+         for (xx[Ox[13]] = xx[Ox[16]][xx[Ox[15]]](), xx[-Ox[17]] = Ox[2]; xx[-Ox[17]] < xx[Ox[14]][Ox[12]]; xx[-Ox[17]]++)
+           if (typeof xx[Ox[13]][xx[Ox[14]][xx[-Ox[17]]]] === Ox[18]) continue xx;
+         return xx[Ox[13]]
```

#### 851. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6887-L6889` → after: `L7358-L7360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7358-L7360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7358-L7360) · [Before (L6887-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6887-L6889)

```diff
-       return ff[qf[5]] || this
-     }() || {}, Nf = vf.TextDecoder, Gf = vf.Uint8Array, Zf = vf.ks, xf = vf.String || String, Mf = vf.Array || Array, Wf = function(...ff) {
-       return Hf(ff[qf[4]] = qf[0], ff[qf[20]] = new Mf(qf[47]), ff[qf[1]] = xf[qf[16]] || xf.fromCharCode, ff[qf[8]] = []),
+       return xx[Ox[13]] || this
+     }() || {}, kx = Ux.TextDecoder, Mx = Ux.Uint8Array, Jx = Ux.Rp, ex = Ux.String || String, mx = Ux.Array || Array, Lx = function(...xx) {
+       return zx(xx[Ox[12]] = Ox[2], xx[Ox[28]] = new mx(Ox[39]), xx[Ox[20]] = ex[Ox[24]] || ex.fromCharCode, xx[Ox[9]] = []),
```

#### 852. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6891-L6903` → after: `L7362-L7365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7362-L7365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7362-L7365) · [Before (L6891-L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6891-L6903)

```diff
-           for (Hf(tf[qf[4]] = qf[1], tf[qf[1]] = qf[11], tf[qf[13]] = qf[11], tf[qf[12]] = tf[qf[0]][qf[4]], ff[qf[8]][qf[4]] = qf[0]), tf[qf[5]] = qf[0]; tf[qf[5]] < tf[qf[12]];) Hf(tf[qf[13]] = tf[qf[0]][tf[qf[5]]++], tf[qf[13]] <= qf[64] ? tf[qf[1]] = tf[qf[13]] : tf[qf[13]] < … [truncated]
-           return ff[qf[8]].join("")
-         }
-     }()), gf(105) in Ff && function(...ff) {
-       Hf(ff[qf[4]] = qf[0], ff[-qf[27]] = function(...tf) {
-         return Hf(tf[qf[4]] = qf[23], tf[qf[22]] = [], tf[-qf[21]] = tf[qf[0]].length, tf[qf[0]].sort(((ff, tf) => ff - tf)), ff[qf[1]](tf[qf[22]], [], qf[0], tf[-qf[21]], tf[qf[0]], tf[qf[1]])), tf[qf[22]]
-       }, ff[qf[1]] = function(...tf) {
-         if (Hf(tf[qf[4]] = qf[15], tf[-qf[23]] = qf[65]), !(tf[qf[24]] < qf[0])) {
-           if (tf[qf[24]] === qf[0]) return tf[qf[0]].push(tf[qf[1]]);
-           for (tf[-qf[25]] = tf[qf[23]]; tf[-qf[25]] < tf[qf[12]] && !(tf[qf[26]][tf[-qf[25]]] > tf[qf[24]]); tf[-qf[25]]++) tf[-qf[25]] > tf[qf[23]] && tf[qf[26]][tf[-qf[25]]] === tf[qf[26]][tf[-qf[25]] - qf[1]] || Hf(tf[-qf[23]] = Array.from(tf[qf[1]]), tf[-qf[23]].push(tf[qf[2 … [truncated]
-         }
-       }, console.log(ff[-qf[27]]))
-     }(), (() => {
+           for (zx(Ex[Ox[12]] = Ox[0], Ex[Ox[23]] = Ox[19], Ex[Ox[22]] = Ox[19], Ex[Ox[20]] = Ex[Ox[2]][Ox[12]], xx[Ox[9]][Ox[12]] = Ox[2]), Ex[-Ox[21]] = Ox[2]; Ex[-Ox[21]] < Ex[Ox[20]];) zx(Ex[Ox[22]] = Ex[Ox[2]][Ex[-Ox[21]]++], Ex[Ox[22]] <= Ox[37] ? Ex[Ox[23]] = Ex[Ox[22]] : E … [truncated]
+           return xx[Ox[9]].join("")
+         }
+     }()), (() => {
```

#### 853. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6905-L6908` → after: `L7367-L7372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7367-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7367-L7372) · [Before (L6905-L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6905-L6908)

```diff
-         return ff[qf[4]] = qf[1], typeof mf[ff[qf[0]]] === qf[10] ? mf[ff[qf[0]]] = function(...ff) {
-           for (Hf(ff[qf[4]] = qf[1], ff[qf[20]] = ':w_0!,J2C@8SYHOBg4kf+>3y1nj{DU[mv`?x6|%/&)pr}qVsotI5.=uMzZ$Xh;"RE#7l~QbAK*aTcFd<NP]eG(L^W9i', ff[qf[23]] = "" + (ff[qf[0]] || ""), ff[qf[62]] = ff[qf[23]].length, ff[qf[5]] = [], ff[qf[24]] = qf[0], ff[qf[15]] = qf[0], ff[qf[17]] … [truncated]
-             if (ff[qf[63]] = ff[qf[20]].indexOf(ff[qf[23]][ff[qf[30]]]), ff[qf[63]] !== -qf[1])
-               if (ff[qf[17]] < qf[0]) ff[qf[17]] = ff[qf[63]];
+         return xx[Ox[12]] = Ox[0], typeof lx[xx[Ox[2]]] === Ox[18] ? lx[xx[Ox[2]]] = function(xx) {
+           var Ex, Hx, Kx, rx, vx, Bx, ox;
+           for (zx(Ex = "" + (xx || ""), Hx = Ex.length, Kx = [], rx = Ox[2], vx = Ox[2], Bx = -Ox[0]), ox = Ox[2]; ox < Hx; ox++) {
+             var fx = 'ZVGAiyXvRf8z+skqIO%w.aEJ^#|3l5FnUphjD:6Yc7(b${}"Q*[]0BdSPTK/~m_Wx?><Co`u4!@;=9e1,LH&2MrNtg)'.indexOf(Ex[ox]);
+             if (fx !== -Ox[0])
+               if (Bx < Ox[2]) Bx = fx;
```

#### 854. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6910` → after: `L7374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7374) · [Before (L6910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6910)

```diff
-                 Hf(ff[qf[17]] += ff[qf[63]] * qf[33], ff[qf[24]] |= ff[qf[17]] << ff[qf[15]], ff[qf[15]] += (ff[qf[17]] & qf[35]) > qf[36] ? qf[21] : qf[29]);
+                 zx(Bx += fx * Ox[29], rx |= Bx << vx, vx += (Bx & Ox[30]) > Ox[31] ? Ox[32] : Ox[33]);
```

#### 855. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6912-L6918` → after: `L7376-L7391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7376-L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7376-L7391) · [Before (L6912-L6918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6912-L6918)

```diff
-                   Hf(ff[qf[5]].push(ff[qf[24]] & qf[3]), ff[qf[24]] >>= qf[2], ff[qf[15]] -= qf[2])
-                 } while (ff[qf[15]] > qf[17]);
-                 ff[qf[17]] = -qf[1]
-               } return ff[qf[17]] > -qf[1] && ff[qf[5]].push((ff[qf[24]] | ff[qf[17]] << ff[qf[15]]) & qf[3]), pf(ff[qf[5]])
-         }(hf[ff[qf[0]]]) : mf[ff[qf[0]]]
-       }
-       Sf[qf[7]].subscribe(ff(123) + ff(124) + ff(125) + qf[9], (async () => {
+                   zx(Kx.push(rx & Ox[11]), rx >>= Ox[10], vx -= Ox[10])
+                 } while (vx > Ox[25]);
+                 Bx = -Ox[0]
+               }
+           }
+           return Bx > -Ox[0] && Kx.push((rx | Bx << vx) & Ox[11]), Wx(Kx)
+         }(yx[xx[Ox[2]]]) : lx[xx[Ox[2]]]
+       } [][Ox[12]] = Ox[2], xx(124) in ix && function() {
+         var xx, Ex = function(Ex, Hx, Kx) {
+           var rx = {};
+           return Kx.length !== Ex.length + Hx.length ? Ox[34] : xx(Ex, Hx, Kx, Ox[2], Ox[2], Ox[2], rx)
+         };
+         zx(xx = function(...Ex) {
+           return zx(Ex[Ox[12]] = Ox[25], Ex[Ox[25]] = Ox[34]), Ex[Ox[7]] >= Ex[Ox[36]].length ? Ox[40] : Ex[Ox[8]]["" + Ex[Ox[15]] + Ex[Ox[35]] + Ex[Ox[7]]] !== Ox[19] ? Ex[Ox[8]]["" + Ex[Ox[15]] + Ex[Ox[35]] + Ex[Ox[7]]] : (Ex[Ox[36]][Ex[Ox[7]]] === Ex[Ox[2]][Ex[Ox[15]]] && Ex[O … [truncated]
+         }, console.log(Ex))
+       }(), Fx.l.subscribe(xx(125) + xx(126) + xx(Ox[37]) + Ox[6], (async () => {
```

#### 856. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6922-L6927` → after: `L7395-L7398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7395-L7398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7395-L7398) · [Before (L6922-L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6922-L6927)

```diff
-           return ff[qf[4]] = qf[1], typeof mf[ff[qf[0]]] === qf[10] ? mf[ff[qf[0]]] = function(ff) {
-             var tf, If, bf, ef, Lf, nf, Ef;
-             for (Hf(tf = "" + (ff || ""), If = tf.length, bf = [], ef = qf[0], Lf = qf[0], nf = -qf[1]), Ef = qf[0]; Ef < If; Ef++) {
-               var af = '2HUk.Mc&NPIQ)mxpu=3j;bA/adT^[8h$1YX75B%iV"J>vgwo0K#Z4tWysCrfLOR~|zGES<{@D:!9?*,n(e+_6qF`}l]'.indexOf(tf[Ef]);
-               if (af !== -qf[1])
-                 if (nf < qf[0]) nf = af;
+           return xx[Ox[12]] = Ox[0], typeof lx[xx[Ox[2]]] === Ox[18] ? lx[xx[Ox[2]]] = function(...xx) {
+             for (zx(xx[Ox[12]] = Ox[0], xx[Ox[16]] = '$gYWaZbKfdXNqQiIUhDmpE}x%_*HMusC!R&j,vT1r+V?.7/6L3~^<wtnl"c;`Pk2G[z9JF5SAB8|O4{=o#ye>@0:]()', xx[Ox[36]] = "" + (xx[Ox[2]] || ""), xx[Ox[20]] = xx[Ox[36]].length, xx[Ox[9]] = [], xx[Ox[7]] = Ox[2], xx[Ox[8]] = Ox[2], xx[Ox[6]] … [truncated]
+               if (xx[-Ox[38]] = xx[Ox[16]].indexOf(xx[Ox[36]][xx[Ox[10]]]), xx[-Ox[38]] !== -Ox[0])
+                 if (xx[Ox[6]] < Ox[2]) xx[Ox[6]] = xx[-Ox[38]];
```

#### 857. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6929` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7400) · [Before (L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6929)

```diff
-                   Hf(nf += af * qf[33], ef |= nf << Lf, Lf += (nf & qf[35]) > qf[36] ? qf[21] : qf[29]);
+                   zx(xx[Ox[6]] += xx[-Ox[38]] * Ox[29], xx[Ox[7]] |= xx[Ox[6]] << xx[Ox[8]], xx[Ox[8]] += (xx[Ox[6]] & Ox[30]) > Ox[31] ? Ox[32] : Ox[33]);
```

#### 858. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6931-L6934` → after: `L7402-L7419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7402-L7419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7402-L7419) · [Before (L6931-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6931-L6934)

```diff
-                     Hf(bf.push(ef & qf[3]), ef >>= qf[2], Lf -= qf[2])
-                   } while (Lf > qf[17]);
-                   nf = -qf[1]
-                 }
+                     zx(xx[Ox[9]].push(xx[Ox[7]] & Ox[11]), xx[Ox[7]] >>= Ox[10], xx[Ox[8]] -= Ox[10])
+                   } while (xx[Ox[8]] > Ox[25]);
+                   xx[Ox[6]] = -Ox[0]
+                 } return xx[Ox[6]] > -Ox[0] && xx[Ox[9]].push((xx[Ox[7]] | xx[Ox[6]] << xx[Ox[8]]) & Ox[11]), Wx(xx[Ox[9]])
+           }(yx[xx[Ox[2]]]) : lx[xx[Ox[2]]]
+         }
+         rx(Ox[39]) + "4" in ix && function(...xx) {
+           xx[Ox[12]] = Ox[2];
+           const Ex = require("big-integer");
+           zx(xx[Ox[41]] = class {
+             static randomPrime(...xx) {
+               xx[Ox[12]] = Ox[0];
+               const Hx = Ex.one.shiftLeft(xx[Ox[2]] - Ox[0]),
+                 Kx = Ex.one.shiftLeft(xx[Ox[2]]).prev();
+               for (; Ox[40];) {
+                 let xx = Ex.randBetween(Hx, Kx);
+ ... (2 more added lines; see GitHub link above)
```

#### 859. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6936-L6942` → after: `L7421-L7457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7421-L7457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7421-L7457) · [Before (L6936-L6942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6936-L6942)

```diff
-             return nf > -qf[1] && bf.push((ef | nf << Lf) & qf[3]), pf(bf)
-           }(hf[ff[qf[0]]]) : mf[ff[qf[0]]]
-         }
-         Hf(void 0, void 0, void 0, void 0);
-         const Lf = ef(qf[28]) + qf[6],
-           nf = (ff = (tf = (If = (bf = Object[ef(qf[64]) + ef(qf[47]) + ef(qf[66]) + ef(qf[67])](navigator, ef(131) + ef(132) + ef(133) + "y") !== qf[11] ? ef(qf[32]) + qf[68] : qf[11]) !== qf[65] && void 0 !== bf ? bf : qf[11]) !== qf[65] && void 0 !== If ? If : Object[ef(qf[64] … [truncated]
-         let Ef = (0, Rf[qf[8]])()[ef(142) + ef(143)];
+             static generate(xx) {
+               const Hx = Ex(65537);
+               let Kx, rx, vx;
+               do {
+                 zx(Kx = this.randomPrime(xx / Ox[36]), rx = this.randomPrime(xx / Ox[36]), vx = Ex.lcm(Kx.prev(), rx.prev()))
+               } while (Ex.gcd(Hx, vx).notEquals(Ox[0]) || Kx.minus(rx).abs().shiftRight(xx / Ox[36] - 100).isZero());
+               return {
+                 e: Hx,
+                 n: Kx.multiply(rx),
+                 d: Hx.modInv(vx)
+               }
+             }
+             static encrypt(...xx) {
+               return xx[Ox[12]] = Ox[15], Ex(xx[Ox[2]]).modPow(xx[Ox[36]], xx[Ox[0]])
+             }
+             static decrypt(...xx) {
+ ... (21 more added lines; see GitHub link above)
```

#### 860. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6944` → after: `L7459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7459) · [Before (L6944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6944)

```diff
-           Ef = yf[ef(145)][ef(146) + ef(147) + ef(148) + ef(149) + "rl"](Ef);
+           fx = Ix[rx(148)][rx(149) + rx(150) + rx(151) + rx(152)](fx);
```

#### 861. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6947-L6949` → after: `L7462-L7464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7462-L7464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7462-L7464) · [Before (L6947-L6949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6947-L6949)

```diff
-               for (Hf(ff[qf[4]] = qf[1], ff[qf[20]] = ';RHlnAfbPho8M=WQOuj+(9E{&~F|sed<v:_/U@rzg)mGY}7J2q63B"Txta$Z].>V#[wICSi%!KNkp,y1LD?4^0*5`Xc', ff[-qf[17]] = "" + (ff[qf[0]] || ""), ff[qf[12]] = ff[-qf[17]].length, ff[qf[5]] = [], ff[-qf[74]] = qf[0], ff[-qf[76]] = qf[0], ff … [truncated]
-                 if (ff[qf[52]] = ff[qf[20]].indexOf(ff[-qf[17]][ff[-qf[75]]]), ff[qf[52]] !== -qf[1])
-                   if (ff[qf[47]] < qf[0]) ff[qf[47]] = ff[qf[52]];
+               for (zx(xx[Ox[12]] = Ox[0], xx[Ox[16]] = 'l,EH<[+f0%zy(|LsTN6qY8)52M9i?xp37=4Sg/P^}`w!D]FVOCv$GJ_ondert{#abhRc:1&;*>kW.j@I"BA~ZuXUQKm', xx[Ox[36]] = "" + (xx[Ox[2]] || ""), xx[Ox[20]] = xx[Ox[36]].length, xx[Ox[35]] = [], xx[Ox[51]] = Ox[2], xx[Ox[53]] = Ox[2], xx[O … [truncated]
+                 if (xx[-Ox[52]] = xx[Ox[16]].indexOf(xx[Ox[36]][xx[Ox[10]]]), xx[-Ox[52]] !== -Ox[0])
+                   if (xx[Ox[25]] < Ox[2]) xx[Ox[25]] = xx[-Ox[52]];
```

#### 862. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6951` → after: `L7466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7466) · [Before (L6951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6951)

```diff
-                     Hf(ff[qf[47]] += ff[qf[52]] * qf[33], ff[-qf[74]] |= ff[qf[47]] << ff[-qf[76]], ff[-qf[76]] += (ff[qf[47]] & qf[35]) > qf[36] ? qf[21] : qf[29]);
+                     zx(xx[Ox[25]] += xx[-Ox[52]] * Ox[29], xx[Ox[51]] |= xx[Ox[25]] << xx[Ox[53]], xx[Ox[53]] += (xx[Ox[25]] & Ox[30]) > Ox[31] ? Ox[32] : Ox[33]);
```

#### 863. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6953-L6956` → after: `L7468-L7475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7468-L7475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7468-L7475) · [Before (L6953-L6956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6953-L6956)

```diff
-                       Hf(ff[qf[5]].push(ff[-qf[74]] & qf[3]), ff[-qf[74]] >>= qf[2], ff[-qf[76]] -= qf[2])
-                     } while (ff[-qf[76]] > qf[17]);
-                     ff[qf[47]] = -qf[1]
-                   } return ff[qf[47]] > -qf[1] && ff[qf[5]].push((ff[-qf[74]] | ff[qf[47]] << ff[-qf[76]]) & qf[3]), pf(ff[qf[5]])
+                       zx(xx[Ox[35]].push(xx[Ox[51]] & Ox[11]), xx[Ox[51]] >>= Ox[10], xx[Ox[53]] -= Ox[10])
+                     } while (xx[Ox[53]] > Ox[25]);
+                     xx[Ox[25]] = -Ox[0]
+                   } return xx[Ox[25]] > -Ox[0] && xx[Ox[35]].push((xx[Ox[51]] | xx[Ox[25]] << xx[Ox[53]]) & Ox[11]), Wx(xx[Ox[35]])
+             }
+ 
+             function Tx(...xx) {
+               return xx[Ox[12]] = Ox[0], typeof lx[xx[Ox[2]]] === Ox[18] ? lx[xx[Ox[2]]] = cx(yx[xx[Ox[2]]]) : lx[xx[Ox[2]]]
```

#### 864. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6960` → after: `L7479-L7504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7479-L7504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7479-L7504) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6960)

```diff
-               return ff[qf[4]] = qf[1], typeof mf[ff[qf[0]]] === qf[10] ? mf[ff[qf[0]]] = af(hf[ff[qf[0]]]) : mf[ff[qf[0]]]
+               function Ex(xx) {
+                 if (!xx) return -Ox[0];
+                 const Hx = Ex(xx.left),
+                   Kx = Ex(xx.right),
+                   rx = Math.abs(Hx - Kx);
+                 if (Hx === 1 / 0 || Kx === 1 / 0 || rx > Ox[0]) return 1 / 0;
+                 return Math.max(Hx, Kx) + Ox[0]
+               }
+               xx[Ox[12]] = Ox[2], window[Tx(154) + Tx(155) + Tx(156) + "_"] = {
+                 buildCharacterMap: function(xx) {
+                   const Ex = {};
+                   for (let Hx of xx.replace(/[^w]/g, "").toLowerCase()) Ex[Hx] = Ex[Hx] + Ox[0] || Ox[0];
+                   return Ex
+                 },
+                 isAnagrams: function(xx, Ex) {
+                   const Hx = buildCharMap(xx),
+ ... (10 more added lines; see GitHub link above)
```

#### 865. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6962-L6963` → after: `L7506-L7507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7506-L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7506-L7507) · [Before (L6962-L6963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6962-L6963)

```diff
-             await (0, Pf[df(150) + df(151) + df(152) + df(qf[81]) + df(154) + df(155) + df(qf[59])])(Ef + (df(157) + "s/") + nf[qf[71]](qf[70])[qf[0]] + df(158), {
-               [df(qf[34])]: nf
+             Tx(Ox[23]) in ix && px(), await (Ox[2], Vx[Tx(157) + Tx(158) + Tx(159) + Tx(160) + Tx(161) + Tx(162) + Tx(163)])(fx + (Tx(164) + "s/") + ox[Ox[50]](Ox[49])[Ox[2]] + Tx(165), {
+               [Tx(166)]: ox
```

#### 866. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6965` → after: `L7509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7509) · [Before (L6965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6965)

```diff
-               [df(160) + "s"]: qf[0]
+               [Tx(167) + "s"]: Ox[2]
```

#### 867. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6968-L6981` → after: `L7512-L7524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7512-L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7512-L7524) · [Before (L6968-L6981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6968-L6981)

```diff
-             function sf(...ff) {
-               function tf(...ff) {
-                 return ff[qf[4]] = qf[1], typeof mf[ff[qf[0]]] === qf[10] ? mf[ff[qf[0]]] = function(...ff) {
-                   for (Hf(ff[qf[4]] = qf[1], ff[-qf[79]] = 'waNeIQPb.=(Vv<GTxfB*#`6)i_HtZhS>Rsu3kpLC}$yOq1"5DU~;^o!Edl4|%2FrgMzXn9{c:78A0]&/?JKjWY,m@[+', ff[qf[77]] = "" + (ff[qf[0]] || ""), ff[-qf[78]] = ff[qf[77]].length, ff[qf[26]] = [], ff[qf[24]] = qf[0], ff[qf[15]] = qf[0], … [truncated]
-                     if (ff[qf[45]] = ff[-qf[79]].indexOf(ff[qf[77]][ff[qf[30]]]), ff[qf[45]] !== -qf[1])
-                       if (ff[-qf[80]] < qf[0]) ff[-qf[80]] = ff[qf[45]];
-                       else {
-                         Hf(ff[-qf[80]] += ff[qf[45]] * qf[33], ff[qf[24]] |= ff[-qf[80]] << ff[qf[15]], ff[qf[15]] += (ff[-qf[80]] & qf[35]) > qf[36] ? qf[21] : qf[29]);
-                         do {
-                           Hf(ff[qf[26]].push(ff[qf[24]] & qf[3]), ff[qf[24]] >>= qf[2], ff[qf[15]] -= qf[2])
-                         } while (ff[qf[15]] > qf[17]);
-                         ff[-qf[80]] = -qf[1]
-                       } return ff[-qf[80]] > -qf[1] && ff[qf[26]].push((ff[qf[24]] | ff[-qf[80]] << ff[qf[15]]) & qf[3]), pf(ff[qf[26]])
-                 }(hf[ff[qf[0]]]) : mf[ff[qf[0]]]
+             function hx(xx) {
+               var Ex, Hx, Kx, rx, vx, Bx, ox;
+               for (zx(Ex = "" + (xx || ""), Hx = Ex.length, Kx = [], rx = Ox[2], vx = Ox[2], Bx = -Ox[0]), ox = Ox[2]; ox < Hx; ox++) {
+                 var fx = 'jm@*YcHtV=LDl9ko&fU13SF$!XOipPu/08CI}4<T].eqn5MGvw_+h:~"%zWERs>dZ2rBQ?gJy`#K7AN(),xb^|[a{;6'.indexOf(Ex[ox]);
+                 if (fx !== -Ox[0])
+                   if (Bx < Ox[2]) Bx = fx;
+                   else {
+                     zx(Bx += fx * Ox[29], rx |= Bx << vx, vx += (Bx & Ox[30]) > Ox[31] ? Ox[32] : Ox[33]);
+                     do {
+                       zx(Kx.push(rx & Ox[11]), rx >>= Ox[10], vx -= Ox[10])
+                     } while (vx > Ox[25]);
+                     Bx = -Ox[0]
+                   }
```

#### 868. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L6983` → after: `L7526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7526) · [Before (L6983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L6983)

```diff
-               ff[qf[4]] = qf[0], Hf(ff[qf[81]] = ef(162) + tf(qf[79]) + tf(164) + tf(165) + tf(166) + tf(qf[63]) + "om", ff[qf[1]] = tf(168) + tf(169) + tf(170) + tf(171) + tf(qf[25]) + tf(173) + tf(174), ff[qf[23]] = tf(175) + tf(176) + tf(177) + tf(qf[41]) + tf(179), ff[qf[81]] … [truncated]
+               return Bx > -Ox[0] && Kx.push((rx | Bx << vx) & Ox[11]), Wx(Kx)
```

#### 869. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7001-L7003` → after: `L7529-L7531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7529-L7531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7529-L7531) · [Before (L7001-L7003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7001-L7003)

```diff
-           function zf(ff) {
-             return typeof mf[ff] === qf[10] ? mf[ff] = Df(hf[ff]) : mf[ff]
-           }
+             function Px(...xx) {
+               return xx[Ox[12]] = Ox[0], typeof lx[xx[Ox[2]]] === Ox[18] ? lx[xx[Ox[2]]] = hx(yx[xx[Ox[2]]]) : lx[xx[Ox[2]]]
+             }
```

#### 870. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7006-L7010` → after: `L7551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7551) · [Before (L7006-L7010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7006-L7010)

```diff
-             Hf(ff[qf[4]] = qf[0], ff[qf[66]] = function(...ff) {
-               for (Hf(ff[qf[4]] = qf[1], ff[qf[61]] = ff[qf[0]].length, ff[qf[23]] = [], ff[qf[8]] = qf[0]), ff[qf[73]] = qf[0]; ff[qf[73]] < ff[qf[61]]; ff[qf[73]]++) ff[qf[23]].push(ff[qf[73]] !== qf[0] && ff[qf[0]][ff[qf[73]]] > ff[qf[0]][ff[qf[73]] - qf[1]] ? ff[qf[23]][ff[qf … [truncated]
-               for (ff[qf[24]] = ff[qf[61]] - qf[1]; ff[qf[24]] >= qf[0]; ff[qf[24]]--) ff[qf[24]] !== ff[qf[61]] - qf[1] && ff[qf[0]][ff[qf[24]]] > ff[qf[0]][ff[qf[24]] + qf[1]] && (ff[qf[23]][ff[qf[24]]] = Math.max(ff[qf[23]][ff[qf[24]]], ff[qf[23]][ff[qf[24]] + qf[1]] + qf[1])) … [truncated]
-               return ff[qf[8]]
-             }, console.log(ff[qf[66]]))
+             xx[Ox[12]] = Ox[2]
```

#### 871. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7012` → after: `L7553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7553) · [Before (L7012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7012)

```diff
-           zf(144) + "Q" in Ff && uf()
+           rx(147) + "o" in ix && jx()
```

#### 872. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7016-L7026` → after: `L7557-L7567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7557-L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7557-L7567) · [Before (L7016-L7026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7016-L7026)

```diff
-     var ft = If(42942),
-       tt = If(3019),
-       It = If(4240),
-       bt = If(3027),
-       et = If(43343),
-       Lt = If(728),
-       nt = If(43364),
-       Et = If(43348),
-       dt = If(726),
-       ct = If(755),
-       st = If(43356);
+     var Nx = Hx(43118),
+       Cx = Hx(3058),
+       sx = Hx(4293),
+       xE = Hx(3073),
+       EE = Hx(43520),
+       HE = Hx(732),
+       KE = Hx(43541),
+       rE = Hx(43528),
+       vE = Hx(730),
+       BE = Hx(759),
+       oE = Hx(43533);
```

#### 873. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7051` → after: `L7592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7592) · [Before (L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7051)

```diff
-         shadowSize: ut * ff * (null !== (If = bf.modelScale) && void 0 !== If ? If : 1)
+         shadowSize: TE * xx * (null !== (Hx = Kx.modelScale) && void 0 !== Hx ? Hx : 1)
```

#### 874. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7054-L7058` → after: `L7595-L7599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7595-L7599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7595-L7599) · [Before (L7054-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7054-L7058)

```diff
-     var Jt = If(452),
-       rt = If(5500),
-       Tt = If(39732),
-       Ot = If(402),
-       kt = If(459),
+     var YE = Hx(468),
+       SE = Hx(5653),
+       dE = Hx(39928),
+       GE = Hx(420),
+       uE = Hx(480),
```

#### 875. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7060-L7065` → after: `L7601-L7606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7601-L7606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7601-L7606) · [Before (L7060-L7065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7060-L7065)

```diff
-       lt = If(2439);
-     var Bt = If(5463),
-       Qt = If(730),
-       Yt = If(5470),
-       At = If(42536),
-       St = If(5509);
+       RE = Hx(2460);
+     var tE = Hx(5607),
+       AE = Hx(735),
+       bE = Hx(5616),
+       QE = Hx(42723),
+       nE = Hx(5664);
```

#### 876. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7069-L7083` → after: `L7610-L7624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7610-L7624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7610-L7624) · [Before (L7069-L7083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7069-L7083)

```diff
-       Pt = new ef.n;
-     var yt = If(42530),
-       mt = If(42905),
-       ht = If(42925),
-       vt = If(42630),
-       Nt = If(42633),
-       Gt = If(43085),
-       Zt = If(43008),
-       xt = If(42624),
-       it = If(42569),
-       Mt = If(42599),
-       Wt = If(42522),
-       qt = If(42654),
-       gt = If(42950),
-       pt = If(42761);
+       XE = new rx.l;
+     var qE = Hx(42717),
+       gE = Hx(43082),
+       VE = Hx(43102),
+       IE = Hx(42848),
+       lE = Hx(42851),
+       yE = Hx(43250),
+       UE = Hx(43182),
+       kE = Hx(42836),
+       ME = Hx(42756),
+       JE = Hx(42801),
+       eE = Hx(42711),
+       mE = Hx(42866),
+       LE = Hx(43127),
+       OE = Hx(42952);
```

#### 877. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7086` → after: `L7627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7627) · [Before (L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7086)

```diff
-         this.modelUrl = ff, this.container = tf, this.adoptedNodes = If, this.ED = bf
+         this.modelUrl = xx, this.container = Ex, this.adoptedNodes = Hx, this.xx = Kx
```

#### 878. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7091` → after: `L7632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7632) · [Before (L7091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7091)

```diff
-         if (!ef) throw new Error(`Could not find root node in model: ${bf}`);
+         if (!rx) throw new Error(`Could not find root node in model: ${Kx}`);
```

#### 879. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7093` → after: `L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7634) · [Before (L7093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7093)

```diff
-         ef.ps.set(-ef.ps.x, ef.ps.y, ef.ps.z), tI(ef, Lf);
+         rx.mp.set(-rx.mp.x, rx.mp.y, rx.mp.z), NE(rx, vx);
```

#### 880. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7103` → after: `L7644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7644) · [Before (L7103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7103)

```diff
-         return Lf.ps.set(-Lf.ps.x, Lf.ps.y, Lf.ps.z), {
+         return vx.mp.set(-vx.mp.x, vx.mp.y, vx.mp.z), {
```

#### 881. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7114` → after: `L7655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7655) · [Before (L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7114)

```diff
-         if (0 === bf.length) return void console.warn(`Mesh "${If}" not found in model: ${this.modelUrl}`);
+         if (0 === Kx.length) return void console.warn(`Mesh "${Hx}" not found in model: ${this.modelUrl}`);
```

#### 882. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7116` → after: `L7657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7657) · [Before (L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7116)

```diff
-         if (!ef) throw new Error(`Could not merge the meshes named ${If} in model: ${this.modelUrl}`);
+         if (!rx) throw new Error(`Could not merge the meshes named ${Hx} in model: ${this.modelUrl}`);
```

#### 883. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7130` → after: `L7671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7671) · [Before (L7130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7130)

```diff
-             const ff = II(If, Lf, this.ED),
+             const xx = CE(Hx, vx, this.xx),
```

#### 884. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7135` → after: `L7676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7676) · [Before (L7135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7135)

```diff
-         else console.warn(`Node "${If}" not found in model: ${this.modelUrl}`)
+         else console.warn(`Node "${Hx}" not found in model: ${this.modelUrl}`)
```

#### 885. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7145` → after: `L7686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7686) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7145)

```diff
-             const ff = "string" === typeof uf ? uf : uf.nodeName;
+             const xx = "string" === typeof Px ? Px : Px.nodeName;
```

#### 886. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7151` → after: `L7692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7692) · [Before (L7151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7151)

```diff
-         if (0 === af.length) return void console.warn(`No descendant meshes under "${bf}" to merge in model: ${this.modelUrl}`);
+         if (0 === fx.length) return void console.warn(`No descendant meshes under "${Kx}" to merge in model: ${this.modelUrl}`);
```

#### 887. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7165` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7706) · [Before (L7165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7165)

```diff
-         if (!Df) return void console.warn(`Merge failed for "${bf}" in model: ${this.modelUrl}`);
+         if (!px) return void console.warn(`Merge failed for "${Kx}" in model: ${this.modelUrl}`);
```

#### 888. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7169` → after: `L7710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7710) · [Before (L7169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7169)

```diff
-             worldMatrix: of
+             worldMatrix: jx
```

#### 889. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7171-L7172` → after: `L7712-L7713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7712-L7713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7712-L7713) · [Before (L7171-L7172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7171-L7172)

```diff
-           of sf) null === Xf || Xf.XM() || (Xf.computeWorldMatrix(!0), eI(uf, Xf), fI(uf, of.multiply(Xf.getWorldMatrix().clone().invert())));
-         Df.name = ef, (0, At.v)(Df, (() => {
+           of Tx) null === Zx || Zx.JC() || (Zx.computeWorldMatrix(!0), xH(Px, Zx), zE(Px, jx.multiply(Zx.getWorldMatrix().clone().invert())));
+         px.name = rx, (0, QE.t)(px, (() => {
```

#### 890. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7181` → after: `L7722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7722) · [Before (L7181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7181)

```diff
-         return null !== (tf = null !== (If = this.container.transformNodes.find((tf => tf.name === ff))) && void 0 !== If ? If : this.container.meshes.find((tf => tf.name === ff))) && void 0 !== tf ? tf : null
+         return null !== (Ex = null !== (Hx = this.container.transformNodes.find((Ex => Ex.name === xx))) && void 0 !== Hx ? Hx : this.container.meshes.find((Ex => Ex.name === xx))) && void 0 !== Ex ? Ex : null
```

#### 891. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7190` → after: `L7731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7731) · [Before (L7190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7190)

```diff
-         for (const tf of [...ff]) tf.XM() || this.adoptedNodes.has(tf) || tf.dispose()
+         for (const Ex of [...xx]) Ex.JC() || this.adoptedNodes.has(Ex) || Ex.dispose()
```

#### 892. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7199-L7202` → after: `L7740-L7743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7740-L7743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7740-L7743) · [Before (L7199-L7202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7199-L7202)

```diff
-       const If = new ef.n,
-         bf = new ef.i,
-         Lf = new ef.n;
-       tf.decompose(Lf, bf, If), ff.position = If, ff.rotationQuaternion = bf, ff.ps = Lf
+       const Hx = new rx.l,
+         Kx = new rx.e,
+         vx = new rx.l;
+       Ex.decompose(vx, Kx, Hx), xx.position = Hx, xx.rotationQuaternion = Kx, xx.mp = vx
```

#### 893. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7207` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7748) · [Before (L7207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7207)

```diff
-       tf.position = ff.position.clone(), If ? tf.rotationQuaternion = new ef.i(If.x, If.y, If.z, If.w) : tf.rotation = ff.rotation.clone(), tf.ps = ff.ps.clone()
+       Ex.position = xx.position.clone(), Hx ? Ex.rotationQuaternion = new rx.e(Hx.x, Hx.y, Hx.z, Hx.w) : Ex.rotation = xx.rotation.clone(), Ex.mp = xx.mp.clone()
```

#### 894. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7211` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7752) · [Before (L7211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7211)

```diff
-       return (0, qt.g)(tf) ? (0, gt.g)(tf.Hs, ff) : new((0, pt.b)().TransformNode)(ff, If)
+       return (0, mE.e)(Ex) ? (0, LE.j)(Ex.Op, xx) : new((0, OE.c)().TransformNode)(xx, Hx)
```

#### 895. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7215` → after: `L7756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7756) · [Before (L7215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7215)

```diff
-       return (0, qt.g)(ff[0]) ? (0, gt.c)(ff, !1) : (0, At.x)(ff)
+       return (0, mE.e)(xx[0]) ? (0, LE.d)(xx, !1) : (0, QE.x)(xx)
```

#### 896. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7223` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7764) · [Before (L7223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7223)

```diff
-       return ["Mesh", "LiteMesh"].includes(ff.getClassName()) && ff.getTotalVertices() > 0 ? ff : null
+       return ["Mesh", "LiteMesh"].includes(xx.getClassName()) && xx.getTotalVertices() > 0 ? xx : null
```

#### 897. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7230-L7236` → after: `L7771-L7777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7771-L7777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7771-L7777) · [Before (L7230-L7236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7230-L7236)

```diff
-     var aI = If(42967),
-       dI = If(42588),
-       cI = If(42576);
-     If(43290);
-     var sI = If(42860),
-       DI = If(43282),
-       zI = If(6490);
+     var rH = Hx(43133),
+       vH = Hx(42783),
+       BH = Hx(42773);
+     Hx(43470);
+     var oH = Hx(43049),
+       fH = Hx(43464),
+       cH = Hx(6649);
```

#### 898. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7259-L7260` → after: `L7800-L7801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7800-L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7800-L7801) · [Before (L7259-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7259-L7260)

```diff
-       const nf = (0, aI.b)(ff),
-         Ef = null !== (If = nf.meshMetadata.lifeformTypeForModelOverride) && void 0 !== If ? If : ff,
+       const Bx = (0, rH.e)(xx),
+         ox = null !== (Hx = Bx.meshMetadata.lifeformTypeForModelOverride) && void 0 !== Hx ? Hx : xx,
```

#### 899. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7264-L7265` → after: `L7805-L7806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7805-L7806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7805-L7806) · [Before (L7264-L7265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7264-L7265)

```diff
-         for (const ff of ft.d) af.push(tt.e[ff][(0, It.c)(ff)].atlasIdx);
-         df = bt.f
+         for (const xx of Nx.c) fx.push(Cx.e[xx][(0, sx.d)(xx)].atlasIdx);
+         cx = xE.c
```

#### 900. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7269` → after: `L7810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7810) · [Before (L7269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7269)

```diff
-         for (af.push(If.atlasIdx1), af.push(If.atlasIdx2), af.push(If.atlasIdx3); df * df < Lt.m[tf].length;) df *= 2
+         for (fx.push(Hx.atlasIdx1), fx.push(Hx.atlasIdx2), fx.push(Hx.atlasIdx3); cx * cx < HE.p[Ex].length;) cx *= 2
```

#### 901. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7279` → after: `L7820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7820) · [Before (L7279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7279)

```diff
-         } = (0, aI.b)(ff), bf = (0, Ot.d)() || !1, ef = null !== (tf = If.lifeformTypeForModelOverride) && void 0 !== tf ? tf : ff, Lf = bf ? Bt.d.getModel(`${ef}_Model`, Yt.f.LIFEFORM) : null, nf = Lf && !Lf.notFound;
+         } = (0, rH.e)(xx), Kx = (0, GE.h)() || !1, rx = null !== (Ex = Hx.lifeformTypeForModelOverride) && void 0 !== Ex ? Ex : xx, vx = Kx ? tE.d.getModel(`${rx}_Model`, bE.e.LIFEFORM) : null, Bx = vx && !vx.notFound;
```

#### 902. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7282` → after: `L7823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7823) · [Before (L7282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7282)

```diff
-           const ff = nf ? Yt.j.LIFEFORM_ATLAS : Yt.j.PLAYER_ASSET;
+           const xx = Bx ? bE.i.LIFEFORM_ATLAS : bE.i.PLAYER_ASSET;
```

#### 903. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7284-L7285` → after: `L7825-L7826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7825-L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7825-L7826) · [Before (L7284-L7285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7284-L7285)

```diff
-         } else Ef = Bt.d.getTexture(`${ff}_Atlas`, Yt.j.LIFEFORM_ATLAS).url;
-         let af = nf ? Lf.url : (0, yt.d)(ef, `${ef}_Model.glb`);
+         } else ox = tE.d.getTexture(`${xx}_Atlas`, bE.i.LIFEFORM_ATLAS).url;
+         let fx = Bx ? vx.url : (0, qE.c)(rx, `${rx}_Model.glb`);
```

#### 904. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7291` → after: `L7832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7832) · [Before (L7291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7291)

```diff
-               bf = (0, yt.d)(ff, `${ff}${Vt}`)
+               Kx = (0, qE.c)(xx, `${xx}${wE}`)
```

#### 905. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7295-L7298` → after: `L7836-L7839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7836-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7836-L7839) · [Before (L7295-L7298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7295-L7298)

```diff
-             const ef = (0, St.k)(bf);
-             if (!ef) return console.error(`Pre-reconstructed GLB for ${ff} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
-             const Lf = (0, St.k)(tf);
-             if (!Lf) return console.error(`GLB for ${ff} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
+             const rx = (0, nE.j)(Kx);
+             if (!rx) return console.error(`Pre-reconstructed GLB for ${xx} is no longer base64-inlined - cannot verify its build hash. Falling back to runtime reconstruction.`), null;
+             const vx = (0, nE.j)(Ex);
+             if (!vx) return console.error(`GLB for ${xx} is no longer base64-inlined - cannot verify the pre-reconstructed build hash. Falling back to runtime reconstruction.`), null;
```

#### 906. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7300-L7301` → after: `L7841-L7842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7841-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7841-L7842) · [Before (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7300-L7301)

```diff
-               Ef = (0, At.j)(If, Lf.base64);
-             if ((0, At.F)(nf) !== Ef) return console.error(`Stale pre-reconstructed model for ${ff} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
+               ox = (0, QE.m)(Hx, vx.base64);
+             if ((0, QE.E)(Bx) !== ox) return console.error(`Stale pre-reconstructed model for ${xx} - re-run \`npm run buildMeshes\`. Falling back to runtime reconstruction.`), null;
```

#### 907. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7310` → after: `L7851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7851) · [Before (L7310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7310)

```diff
-       await (0, zI.p)(`lifeform ${ff} materials`);
+       await (0, cH.n)(`lifeform ${xx} materials`);
```

#### 908. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7312` → after: `L7853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7853) · [Before (L7312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7312)

```diff
-         meshNamesWithVisibleBackFaces: of,
+         meshNamesWithVisibleBackFaces: jx,
```

#### 909. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7317` → after: `L7858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7858) · [Before (L7317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7317)

```diff
-       null !== of && void 0 !== of && of.length && (Jf = CI(ff, tf, sf, df, af.length, !1, wf));
+       null !== jx && void 0 !== jx && jx.length && (Gx = PH(xx, Ex, Tx, cx, fx.length, !1, Sx));
```

#### 910. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7321` → after: `L7862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7862) · [Before (L7321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7321)

```diff
-       if (!(0, Qt.D)(nf.getArmourMetadata)) {
+       if (!(0, AE.F)(Bx.getArmourMetadata)) {
```

#### 911. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7328` → after: `L7869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7869) · [Before (L7328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7328)

```diff
-           return (0, it.c)({
+           return (0, ME.d)({
```

#### 912. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7330` → after: `L7871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7871) · [Before (L7330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7330)

```diff
-             ED: If,
+             xx: Hx,
```

#### 913. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7332` → after: `L7873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7873) · [Before (L7332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7332)

```diff
-               transparencyMode: zf.e.MATERIAL_OPAQUE,
+               transparencyMode: hx.b.MATERIAL_OPAQUE,
```

#### 914. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7347` → after: `L7888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7888) · [Before (L7347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7347)

```diff
-               (0, cI.p)(ff, Gt.e, {
+               (0, BH.p)(xx, yE.d, {
```

#### 915. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7349` → after: `L7890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7890) · [Before (L7349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7349)

```diff
-               }), (0, Nt.c)(ff, (0, uf.i)().Hs), (0, xt.d)(ff), (0, cI.p)(ff, Zt.b), (0, cI.J)(ff)
+               }), (0, lE.d)(xx, (0, Px.e)().Op), (0, kE.e)(xx), (0, BH.p)(xx, UE.e), (0, BH.K)(xx)
```

#### 916. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7353` → after: `L7894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7894) · [Before (L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7353)

```diff
-         }(`${ff}ArmourMaterial`, If, tf), Tf = If.textureOffsets, Of = If.isArmourVisibleByDefault
+         }(`${xx}ArmourMaterial`, Hx, Ex), ax = Hx.textureOffsets, Rx = Hx.isArmourVisibleByDefault
```

#### 917. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7357` → after: `L7898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7898) · [Before (L7357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7357)

```diff
-         const ef = await (0, Mt.g)(If, bf, {}).catch((ff => (console.error(`Failed to parse pre-reconstructed model for ${tf} - falling back to runtime reconstruction.`, ff, ...null !== ff && void 0 !== ff && ff.innerError ? [ff.innerError] : []), null)));
+         const rx = await (0, JE.d)(Hx, Kx, {}).catch((xx => (console.error(`Failed to parse pre-reconstructed model for ${Ex} - falling back to runtime reconstruction.`, xx, ...null !== xx && void 0 !== xx && xx.innerError ? [xx.innerError] : []), null)));
```

#### 918. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7359` → after: `L7900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7900) · [Before (L7359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7359)

```diff
-         await (0, zI.p)(`lifeform ${ff} model`), ef.addAllToScene();
+         await (0, cH.n)(`lifeform ${xx} model`), rx.addAllToScene();
```

#### 919. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7371` → after: `L7912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7912) · [Before (L7371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7371)

```diff
-         if (!Lf) return ef.dispose(), console.error(`Corrupt pre-reconstructed model for ${tf} (no __root__) - falling back to runtime reconstruction.`), null;
+         if (!vx) return rx.dispose(), console.error(`Corrupt pre-reconstructed model for ${Ex} (no __root__) - falling back to runtime reconstruction.`), null;
```

#### 920. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7375` → after: `L7916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7916) · [Before (L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7375)

```diff
-         const If = await (0, Mt.g)("", tf, {
+         const Hx = await (0, JE.d)("", Ex, {
```

#### 921. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7378` → after: `L7919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7919) · [Before (L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7378)

```diff
-         await (0, zI.p)(`lifeform ${ff} model`), Kf = kf ? Ft.reconstructModel(If, kf.reconstructionSchema, tf, Df) : {
+         await (0, cH.n)(`lifeform ${xx} model`), Ax = tx ? WE.reconstructModel(Hx, tx.reconstructionSchema, Ex, px) : {
```

#### 922. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7383-L7384` → after: `L7924-L7925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7924-L7925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7924-L7925) · [Before (L7383-L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7383-L7384)

```diff
-       await (0, zI.p)(`lifeform ${ff} meshes`);
-       const lf = (0, uf.i)(),
+       await (0, cH.n)(`lifeform ${xx} meshes`);
+       const bx = (0, Px.e)(),
```

#### 923. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7386` → after: `L7927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7927) · [Before (L7386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7386)

```diff
-           Hs: Bf
+           Op: Qx
```

#### 924. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7388-L7389` → after: `L7929-L7930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7929-L7930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7929-L7930) · [Before (L7388-L7389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7388-L7389)

```diff
-         Qf = Bf.Cx,
-         Yf = Lf || !Bf.qB;
+         nx = Qx.YC,
+         wx = vx || !Qx.oq;
```

#### 925. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7392-L7393` → after: `L7933-L7934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7933-L7934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7933-L7934) · [Before (L7392-L7393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7392-L7393)

```diff
-         const ff = (0, yt.c)(ef) ? rf : null !== (Af = null !== of && void 0 !== of && of.includes(ef.name) ? Jf : null) && void 0 !== Af ? Af : Uf;
-         ff && Yf && (Lf ? tf.Wtf(ef, !1) : Bf.TLf(ef)), (0, At.s)(ef) || (0, At.B)(ef, 1 / 512), ef.Dbf(), ef.material = ff, ef.sideOrientation = zf.e.CounterClockWiseSideOrientation, (0, qt.g)(ef) ? null !== Cf && void 0 !== Cf && Cf.includes(ef.name) && (ef.noSunShadowVertices  … [truncated]
+         const xx = (0, qE.b)(rx) ? ux : null !== (Dx = null !== jx && void 0 !== jx && jx.includes(rx.name) ? Gx : null) && void 0 !== Dx ? Dx : dx;
+         xx && wx && (vx ? Ex.tHx(rx, !1) : Qx.yvx(rx)), (0, QE.s)(rx) || (0, QE.A)(rx, 1 / 512), rx.UKx(), rx.material = xx, rx.sideOrientation = hx.b.CounterClockWiseSideOrientation, (0, mE.e)(rx) ? null !== Yx && void 0 !== Yx && Yx.includes(rx.name) && (rx.noSunShadowVertices  … [truncated]
```

#### 926. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7396` → after: `L7937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7937) · [Before (L7396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7396)

```diff
-         ((0, qt.g)(ef) ? !ef.material : !ef.pW().meshes.includes(ef)) && 0 === ef.getChildMeshes().length && ef.XT(!1)
+         ((0, mE.e)(rx) ? !rx.material : !rx.r_().meshes.includes(rx)) && 0 === rx.getChildMeshes().length && rx.JQ(!1)
```

#### 927. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7402` → after: `L7943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7943) · [Before (L7402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7402)

```diff
-           "ArmLeftMesh" === zf.name && zf.translate(ef.n.LeftReadOnly, ff), "ArmRightMesh" === zf.name && zf.translate(ef.n.RightReadOnly, ff), "HeadMesh" === zf.name && zf.translate(ef.n.DownReadOnly, ff), "LegLeftMesh" === zf.name && zf.translate(ef.n.UpReadOnly, ff), "LegRight … [truncated]
+           "ArmLeftMesh" === hx.name && hx.translate(rx.l.LeftReadOnly, xx), "ArmRightMesh" === hx.name && hx.translate(rx.l.RightReadOnly, xx), "HeadMesh" === hx.name && hx.translate(rx.l.DownReadOnly, xx), "LegLeftMesh" === hx.name && hx.translate(rx.l.UpReadOnly, xx), "LegRight … [truncated]
```

#### 928. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7409` → after: `L7950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7950) · [Before (L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7409)

```diff
-         for (const ef of jf) ef.material && Bf.TLf(ef);
+         for (const rx of qx) rx.material && Qx.yvx(rx);
```

#### 929. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7411-L7412` → after: `L7952-L7953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7952-L7953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7952-L7953) · [Before (L7411-L7412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7411-L7412)

```diff
-         const ff = (0, yt.d)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
-           If = await (0, Mt.e)("", tf, {
+         const xx = (0, qE.c)("Player", "cape_cuboid_18_12.glb").replace("model/gltf-binary;", ""),
+           Hx = await (0, JE.c)("", Ex, {
```

#### 930. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7418-L7420` → after: `L7959-L7961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7959-L7961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7959-L7961) · [Before (L7418-L7420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7418-L7420)

```diff
-           } = tf.FW();
-           if (ef.n.DistanceSquared(ff.minimum, ff.maximum)) {
-             (0, At.s)(tf) || (0, At.B)(tf, 1 / 128), tf.name = "Cape", tf.ps = tf.ps.scale(.12), tf.Uy = !1, Sf = tf;
+           } = Ex.v_();
+           if (rx.l.DistanceSquared(xx.minimum, xx.maximum)) {
+             (0, QE.s)(Ex) || (0, QE.A)(Ex, 1 / 128), Ex.name = "Cape", Ex.mp = Ex.mp.scale(.12), Ex.KJ = !1, Fx = Ex;
```

#### 931. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7427` → after: `L7968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7968) · [Before (L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7427)

```diff
-           ED: tf,
+           xx: Ex,
```

#### 932. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7433` → after: `L7974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7974) · [Before (L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7433)

```diff
-           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (bf = nf.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== bf ? bf : {}).map((tf => {
+           meshGroupsWithDifferentAtlases: Object.fromEntries(Object.entries(null !== (Kx = Bx.meshMetadata.meshGroupsWithDifferentAtlases) && void 0 !== Kx ? Kx : {}).map((Ex => {
```

#### 933. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7436` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7977) · [Before (L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7436)

```diff
-               numTexturesInAtlas: "default" === bf.numTexturesInAtlas ? "Player" === Ef ? df : Lt.m[ff].length : bf.numTexturesInAtlas
+               numTexturesInAtlas: "default" === Kx.numTexturesInAtlas ? "Player" === ox ? cx : HE.p[xx].length : Kx.numTexturesInAtlas
```

#### 934. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7440` → after: `L7981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR7981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L7981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L7981) · [Before (L7440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7440)

```diff
-         Pf = Lf ? `${ff}Preview` : ff;
+         Vx = vx ? `${xx}Preview` : xx;
```

#### 935. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7466` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8007) · [Before (L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7466)

```diff
-       }), Qf.setPickableForType(Pf, !Lf), Qf.setCullableForType(Pf, !Lf), (0, Wt.s)(Vf), {
+       }), nx.setPickableForType(Vx, !vx), nx.setCullableForType(Vx, !vx), (0, eE.r)(Xx), {
```

#### 936. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7474-L7476` → after: `L8015-L8017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8015-L8017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8015-L8017) · [Before (L7474-L7476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7474-L7476)

```diff
-       return (0, it.c)({
-         name: `${ff}SpriteSheet${Lf?"":"WithVisibleBackFaces"}`,
-         ED: tf,
+       return (0, ME.d)({
+         name: `${xx}SpriteSheet${vx?"":"WithVisibleBackFaces"}`,
+         xx: Ex,
```

#### 937. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7495` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8036) · [Before (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7495)

```diff
-           (0, ht.c)(ff, bf, bf, ef), (0, cI.p)(ff, vt.e), (0, Nt.c)(ff, (0, uf.i)().Hs), (0, xt.d)(ff), (0, cI.J)(ff)
+           (0, VE.b)(xx, Kx, Kx, rx), (0, BH.p)(xx, IE.e), (0, lE.d)(xx, (0, Px.e)().Op), (0, kE.e)(xx), (0, BH.K)(xx)
```

#### 938. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7505-L7507` → after: `L8046-L8048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8046-L8048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8046-L8048) · [Before (L7505-L7507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7505-L7507)

```diff
-       const Lf = (0, uf.i)().Hs.Cx,
-         nf = ef ? `${ff}Preview` : ff;
-       if (!Lf.hasType(nf)) throw new Error(`Thin instance manager not set up for ${ff}`);
+       const vx = (0, Px.e)().Op.YC,
+         Bx = rx ? `${xx}Preview` : xx;
+       if (!vx.hasType(Bx)) throw new Error(`Thin instance manager not set up for ${xx}`);
```

#### 939. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7509` → after: `L8050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8050) · [Before (L7509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7509)

```diff
-       If && Lf.XT(Ef, !0);
+       Hx && vx.JQ(ox, !0);
```

#### 940. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7513` → after: `L8054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8054) · [Before (L7513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7513)

```diff
-       return Lf.setGroupEnabled(Ef, "armour", af), af && Lf.setGroup(Ef, "armour", "aArmourTint", 1, 1, 1, 0), uI[ff].meshApi.updateMeshOverlayColour(Ef, new bf.g(0, 0, 0, 0)), uI[ff].meshApi.updateMeshLightLevels(Ef, sf.e), Lf.getScale(Ef).scaleInPlace(tf), Lf.setDirty(Ef, 0), E … [truncated]
+       return vx.setGroupEnabled(ox, "armour", fx), fx && vx.setGroup(ox, "armour", "aArmourTint", 1, 1, 1, 0), TH[xx].meshApi.updateMeshOverlayColour(ox, new Kx.h(0, 0, 0, 0)), TH[xx].meshApi.updateMeshLightLevels(ox, Tx.d), vx.getScale(ox).scaleInPlace(Ex), vx.setDirty(ox, 0), o … [truncated]
```

#### 941. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7517` → after: `L8058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8058) · [Before (L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7517)

```diff
-       var Lf, Ef, sf, Df, zf, Xf, of, Cf, Uf, rf, Of;
+       var vx, ox, Tx, px, hx, Zx, jx, Yx, dx, ux, Rx;
```

#### 942. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7519` → after: `L8060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8060) · [Before (L7519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7519)

```diff
-         jK: kf
+         uF: tx
```

#### 943. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7522` → after: `L8063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8063) · [Before (L7522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7522)

```diff
-       } = (0, aI.b)(ff), lf = tf.Hs.Cx, Bf = wI(ff), Qf = lf.Ey(Bf, 0);
+       } = (0, rH.e)(xx), bx = Ex.Op.YC, Qx = ZH(xx), nx = bx.HJ(Qx, 0);
```

#### 944. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7524` → after: `L8065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8065) · [Before (L7524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7524)

```diff
-       "humanoidMesh" === Kf.type ? (Yf = Et.k, Af = Et.j) : (Yf = Et.i, Af = Et.g), kf.Qq(If, kf.names.moveState), kf.Qq(If, "genericLifeformState"), kf.Qq(If, "genericLifeform", {
+       "humanoidMesh" === Ax.type ? (wx = rE.l, Dx = rE.k) : (wx = rE.g, Dx = rE.f), tx.T_(Hx, tx.names.moveState), tx.T_(Hx, "genericLifeformState"), tx.T_(Hx, "genericLifeform", {
```

#### 945. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7526-L7528` → after: `L8067-L8069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8067-L8069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8067-L8069) · [Before (L7526-L7528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7526-L7528)

```diff
-           Ix: Bf,
-           vx: Qf
-         }), kf.Qq(If, "Gk"), kf.Qq(If, "meshRotation", {
+           ZC: Qx,
+           nC: nx
+         }), tx.T_(Hx, "dD"), tx.T_(Hx, "meshRotation", {
```

#### 946. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7534` → after: `L8075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8075) · [Before (L7534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7534)

```diff
-           modelYRotationOffset: null !== (Lf = Kf.modelYRotationOffset) && void 0 !== Lf ? Lf : 0
+           modelYRotationOffset: null !== (vx = Ax.modelYRotationOffset) && void 0 !== vx ? vx : 0
```

#### 947. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7537` → after: `L8078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8078) · [Before (L7537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7537)

```diff
-           const If = ff.jK.Mnf(tf),
+           const Hx = xx.uF.vox(Ex),
```

#### 948. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7539` → after: `L8080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8080) · [Before (L7539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7539)

```diff
-             ef = ff.mJ.showPlayersInUnloadedChunks || !1;
+             rx = xx.fR.showPlayersInUnloadedChunks || !1;
```

#### 949. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7543` → after: `L8084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8084) · [Before (L7543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7543)

```diff
-           ff.jK.Qq(tf, "inLoadedChunk", {
+           xx.uF.T_(Ex, "inLoadedChunk", {
```

#### 950. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7545` → after: `L8086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8086) · [Before (L7545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7545)

```diff
-               Lf = ef, nf || (bf.setBooleanType("inLoadedChunk", ef), tf !== ff.Iy && (If.isLifeformMeshEnabled = ef))
+               vx = rx, Bx || (Kx.setBooleanType("inLoadedChunk", rx), Ex !== xx.gM && (Hx.isLifeformMeshEnabled = rx))
```

#### 951. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7549` → after: `L8090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8090) · [Before (L7549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7549)

```diff
-               nf = ef, nf ? (bf.setBooleanType("inLoadedChunk", !0), If.isLifeformMeshEnabled = !0) : (bf.setBooleanType("inLoadedChunk", Lf), tf !== ff.Iy && (If.isLifeformMeshEnabled = Lf))
+               Bx = rx, Bx ? (Kx.setBooleanType("inLoadedChunk", !0), Hx.isLifeformMeshEnabled = !0) : (Kx.setBooleanType("inLoadedChunk", vx), Ex !== xx.gM && (Hx.isLifeformMeshEnabled = vx))
```

#### 952. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7551-L7552` → after: `L8092-L8093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8092-L8093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8092-L8093) · [Before (L7551-L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7551-L7552)

```diff
-             af = Sf.f.subscribe(`lifeformDisposed|${tf}`, (() => {
-               Ef(), Sf.f.unsubscribe(af)
+             fx = Fx.l.subscribe(`lifeformDisposed|${Ex}`, (() => {
+               ox(), Fx.l.unsubscribe(fx)
```

#### 953. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7554-L7556` → after: `L8095-L8097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8095-L8097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8095-L8097) · [Before (L7554-L7556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7554-L7556)

```diff
-         }(tf, If), kf.Qq(If, "updateWalkingState", {
-           Ix: Bf,
-           vx: Qf,
+         }(Ex, Hx), tx.T_(Hx, "updateWalkingState", {
+           ZC: Qx,
+           nC: nx,
```

#### 954. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7558-L7567` → after: `L8099-L8108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8099-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8099-L8108) · [Before (L7558-L7567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7558-L7567)

```diff
-         }), kf.Qq(If, kf.names[Kf.type], {
-           Ix: Bf,
-           vx: Qf,
-           heldItemPositionParams: null !== (Ef = Kf.heldItemPositionParams) && void 0 !== Ef ? Ef : {},
-           maxWalkingAngleOverride: null !== (sf = Kf.walkingLegSwingAngle) && void 0 !== sf ? sf : null
-         }), kf.Qq(If, "animator", {
-           Ix: Bf,
-           vx: Qf,
-           modelLifeformType: null !== (Df = Kf.lifeformTypeForModelOverride) && void 0 !== Df ? Df : ff
-         }), DI.e.hasAnimation(ff) && kf.Qq(If, "rigAnimation", {
+         }), tx.T_(Hx, tx.names[Ax.type], {
+           ZC: Qx,
+           nC: nx,
+           heldItemPositionParams: null !== (ox = Ax.heldItemPositionParams) && void 0 !== ox ? ox : {},
+           maxWalkingAngleOverride: null !== (Tx = Ax.walkingLegSwingAngle) && void 0 !== Tx ? Tx : null
+         }), tx.T_(Hx, "animator", {
+           ZC: Qx,
+           nC: nx,
+           modelLifeformType: null !== (px = Ax.lifeformTypeForModelOverride) && void 0 !== px ? px : xx
+         }), fH.d.hasAnimation(xx) && tx.T_(Hx, "rigAnimation", {
```

#### 955. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7569` → after: `L8110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8110) · [Before (L7569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7569)

```diff
-           Ix: Bf
+           ZC: Qx
```

#### 956. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7573-L7574` → after: `L8114-L8115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8114-L8115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8114-L8115) · [Before (L7573-L7574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7573-L7574)

```diff
-             jK: bf
-           } = tf, ef = (0, aI.b)(ff), Lf = bf.Mnf(If), Ef = bf.getState(If, bf.names.eD);
+             uF: Kx
+           } = Ex, rx = (0, rH.e)(xx), vx = Kx.vox(Hx), ox = Kx.getState(Hx, Kx.names.Cp);
```

#### 957. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7577` → after: `L8118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8118) · [Before (L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7577)

```diff
-               Lf.meshEnabledCombinator.setBooleanType(ff, tf), bf.getState(If, bf.names.eD).enabledCombinator.setBooleanType(ff, tf)
+               vx.meshEnabledCombinator.setBooleanType(xx, Ex), Kx.getState(Hx, Kx.names.Cp).enabledCombinator.setBooleanType(xx, Ex)
```

#### 958. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7580` → after: `L8121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8121) · [Before (L7580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7580)

```diff
-               const Lf = bf.getState((0, nf.d)(If), ef.meshMetadata.type);
+               const vx = Kx.getState((0, Bx.e)(Hx), rx.meshMetadata.type);
```

#### 959. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7582` → after: `L8123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8123) · [Before (L7582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7582)

```diff
-                 tf.Hs.Cx.setVisibility(Lf.Ix, ff)
+                 Ex.Op.YC.setVisibility(vx.ZC, xx)
```

#### 960. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7584` → after: `L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8125) · [Before (L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7584)

```diff
-               const Ef = (0, uf.e)().getFollowingEntities(If);
+               const ox = (0, Px.d)().getFollowingEntities(Hx);
```

#### 961. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7586` → after: `L8127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8127) · [Before (L7586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7586)

```diff
-                 const ef = bf.iW(If);
+                 const rx = Kx.Y5(Hx);
```

#### 962. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7589` → after: `L8130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8130) · [Before (L7589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7589)

```diff
-                     Ix: If
+                     ZC: Hx
```

#### 963. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7592-L7593` → after: `L8133-L8134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8133-L8134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8133-L8134) · [Before (L7592-L7593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7592-L7593)

```diff
-                     tf.Hs.Cx.XT(If, ff)
-                   } else ef.mesh.name !== wf.b.SKYBOX && (ef.mesh.isVisible = ff)
+                     Ex.Op.YC.JQ(Hx, xx)
+                   } else rx.mesh.name !== Sx.c.SKYBOX && (rx.mesh.isVisible = xx)
```

#### 964. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7596` → after: `L8137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8137) · [Before (L7596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7596)

```diff
-               bf.getState(If, bf.names.eD).enabledCombinator.setBooleanType("visible", ff)
+               Kx.getState(Hx, Kx.names.Cp).enabledCombinator.setBooleanType("visible", xx)
```

#### 965. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7600` → after: `L8141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8141) · [Before (L7600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7600)

```diff
-                 Ef = tf.jK.getState((0, nf.d)(If), ef.meshMetadata.type);
+                 ox = Ex.uF.getState((0, Bx.e)(Hx), rx.meshMetadata.type);
```

#### 966. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7602` → after: `L8143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8143) · [Before (L7602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7602)

```diff
-               const df = (0, uf.i)().Hs.Cx,
+               const cx = (0, Px.e)().Op.YC,
```

#### 967. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7604` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8145) · [Before (L7604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7604)

```diff
-                   Ix: sf
+                   ZC: Tx
```

#### 968. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7607` → after: `L8148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8148) · [Before (L7607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7607)

```diff
-               const Df = tf.jK.getState((0, nf.d)(If), "animator"),
+               const px = Ex.uF.getState((0, Bx.e)(Hx), "animator"),
```

#### 969. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7609` → after: `L8150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8150) · [Before (L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7609)

```diff
-                 Xf = zf ? dt.m : df.getNodeNames(sf);
+                 Zx = hx ? vE.l : cx.getNodeNames(Tx);
```

#### 970. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7611` → after: `L8152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8152) · [Before (L7611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7611)

```diff
-                 var of;
+                 var jx;
```

#### 971. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7614` → after: `L8155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8155) · [Before (L7614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7614)

```diff
-                   If = null !== (of = Lf[ff]) && void 0 !== of ? of : [1, 1, 1];
+                   Hx = null !== (jx = vx[xx]) && void 0 !== jx ? jx : [1, 1, 1];
```

#### 972. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7618` → after: `L8159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8159) · [Before (L7618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7618)

```diff
-             zf = tf.oD[tf.Iy][If];
+             hx = Ex.Yh[Ex.gM][Hx];
```

#### 973. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7620` → after: `L8161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8161) · [Before (L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7620)

```diff
-           const Xf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|_isAlive`, (ff => {
+           const Zx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|_isAlive`, (xx => {
```

#### 974. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7623` → after: `L8164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8164) · [Before (L7623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7623)

```diff
-             of = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|canSee`, (ff => {
+             jx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|canSee`, (xx => {
```

#### 975. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7626` → after: `L8167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8167) · [Before (L7626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7626)

```diff
-             Cf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|_invisibleEffect`, (ff => {
+             Yx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|_invisibleEffect`, (xx => {
```

#### 976. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7629` → after: `L8170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8170) · [Before (L7629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7629)

```diff
-             Uf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|meshScaling`, (ff => {
+             dx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|meshScaling`, (xx => {
```

#### 977. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7633` → after: `L8174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8174) · [Before (L7633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7633)

```diff
-           if (If === tf.Iy) {
+           if (Hx === Ex.gM) {
```

#### 978. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7637-L7638` → after: `L8178-L8179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8178-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8178-L8179) · [Before (L7637-L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7637-L7638)

```diff
-             Jf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${tf.Iy}|_isAlive`, (If => {
-               const bf = tf.jK.Obf(tf.Iy);
+             Gx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Ex.gM}|_isAlive`, (Hx => {
+               const Kx = Ex.uF.NKx(Ex.gM);
```

#### 979. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7642` → after: `L8183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8183) · [Before (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7642)

```diff
-               } else ff.gravityMultiplier = bf.gravityMultiplier, bf.gravityMultiplier = 0, bf.uo[0] = 0, bf.uo[1] = 0, bf.uo[2] = 0, bf.Eef[0] = 0, bf.Eef[1] = 0, bf.Eef[2] = 0, bf.aef[0] = 0, bf.aef[1] = 0, bf.aef[2] = 0
+               } else xx.gravityMultiplier = Kx.gravityMultiplier, Kx.gravityMultiplier = 0, Kx.KY[0] = 0, Kx.KY[1] = 0, Kx.KY[2] = 0, Kx.Frx[0] = 0, Kx.Frx[1] = 0, Kx.Frx[2] = 0, Kx.Xrx[0] = 0, Kx.Xrx[1] = 0, Kx.Xrx[2] = 0
```

#### 980. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7645-L7646` → after: `L8186-L8187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8186-L8187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8186-L8187) · [Before (L7645-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7645-L7646)

```diff
-           const rf = Sf.f.subscribe(`lifeformDisposed|${If}`, (() => {
-             Sf.f.unsubscribe(Xf), Sf.f.unsubscribe(of), Sf.f.unsubscribe(Cf), Sf.f.unsubscribe(Uf), Sf.f.unsubscribe(Jf), Sf.f.unsubscribe(rf)
+           const ux = Fx.l.subscribe(`lifeformDisposed|${Hx}`, (() => {
+             Fx.l.unsubscribe(Zx), Fx.l.unsubscribe(jx), Fx.l.unsubscribe(Yx), Fx.l.unsubscribe(dx), Fx.l.unsubscribe(Gx), Fx.l.unsubscribe(ux)
```

#### 981. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7648-L7649` → after: `L8189-L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8189-L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8189-L8190) · [Before (L7648-L7649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7648-L7649)

```diff
-         }(ff, tf, If), kf.Qq(If, kf.names.mesh, {
-           wef: "humanoidMesh" === Kf.type ? ff => {
+         }(xx, Ex, Hx), tx.T_(Hx, tx.names.mesh, {
+           Urx: "humanoidMesh" === Ax.type ? xx => {
```

#### 982. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7651` → after: `L8192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8192) · [Before (L7651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7651)

```diff
-             const Lf = kf.Gnf(If),
+             const vx = tx.Hox(Hx),
```

#### 983. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7655` → after: `L8196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8196) · [Before (L7655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7655)

```diff
-               Ef = null !== (bf = Lf.ridingVehicleEId) && void 0 !== bf ? bf : null;
+               ox = null !== (Kx = vx.ridingVehicleEId) && void 0 !== Kx ? Kx : null;
```

#### 984. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7658-L7659` → after: `L8199-L8200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8199-L8200) · [Before (L7658-L7659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7658-L7659)

```diff
-               const bf = tf.bloxd.getEntityHeading(null !== Ef && void 0 !== Ef ? Ef : If, !0);
-               Kt().Jz(ff, nf, Kt().ZERO, bf)
+               const Kx = Ex.bloxd.getEntityHeading(null !== ox && void 0 !== ox ? ox : Hx, !0);
+               aE().GP(xx, Bx, aE().ZERO, Kx)
```

#### 985. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7663` → after: `L8204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8204) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7663)

```diff
-               const Lf = ff.jK.getState(tf, "animator");
+               const vx = xx.uF.getState(Ex, "animator");
```

#### 986. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7667` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8208) · [Before (L7667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7667)

```diff
-                 Ix: Ef
+                 ZC: ox
```

#### 987. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7669-L7670` → after: `L8210-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8210-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8210-L8211) · [Before (L7669-L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7669-L7670)

```diff
-               if ((0, Vf.c)(ff, tf, Ef)) return;
-               const af = null !== (bf = Lf.getDrawnNode(jt)) && void 0 !== bf ? bf : Lf.getDrawnNode(Rt);
+               if ((0, Xx.e)(xx, Ex, ox)) return;
+               const fx = null !== (Kx = vx.getDrawnNode(DE)) && void 0 !== Kx ? Kx : vx.getDrawnNode(FE);
```

#### 988. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7673` → after: `L8214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8214) · [Before (L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7673)

```diff
-               null !== df && (ef.n.TransformNormalFromFloatsToRef(af.currentPosX, af.currentPosY, af.currentPosZ, nf.getNodeWorldMatrix(Ef, df), Pt), If[0] += Pt.x, If[1] += Pt.y, If[2] += Pt.z)
+               null !== cx && (rx.l.TransformNormalFromFloatsToRef(fx.currentPosX, fx.currentPosY, fx.currentPosZ, Bx.getNodeWorldMatrix(ox, cx), XE), Hx[0] += XE.x, Hx[1] += XE.y, Hx[2] += XE.z)
```

#### 989. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7676-L7677` → after: `L8217-L8218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8217-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8217-L8218) · [Before (L7676-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7676-L7677)

```diff
-           Ix: Bf,
-           vx: Qf,
+           ZC: Qx,
+           nC: nx,
```

#### 990. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7679-L7683` → after: `L8220-L8224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8220-L8224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8220-L8224) · [Before (L7679-L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7679-L7683)

```diff
-           Uy: !1,
-           Yq: !1
-         }), kf.Qq(If, kf.names.cape);
-       const jf = (0, Jf.b)(tf).getFloating((0, nf.d)(If));
-       kf.Qq(If, "floating", jf ? {
+           KJ: !1,
+           p_: !1
+         }), tx.T_(Hx, tx.names.cape);
+       const qx = (0, Gx.c)(Ex).getFloating((0, Bx.e)(Hx));
+       tx.T_(Hx, "floating", qx ? {
```

#### 991. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7685` → after: `L8226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8226) · [Before (L7685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7685)

```diff
-         LI: jf.LI
+         Dx: qx.Dx
```

#### 992. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7687-L7689` → after: `L8228-L8230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8228-L8230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8228-L8230) · [Before (L7687-L7689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7687-L7689)

```diff
-       const Rf = kf.Mnf(If).meshEnabledCombinator.getTotalBooleanVal();
-       if (lf.XT(Bf, Rf), lf.setEntityId(Bf, If), lf.setPickable(Bf, (0, sI.g)(If)), KI(ff)) {
-         kf.Qq(If, kf.names.meshAttachments);
+       const gx = tx.vox(Hx).meshEnabledCombinator.getTotalBooleanVal();
+       if (bx.JQ(Qx, gx), bx.setEntityId(Qx, Hx), bx.setPickable(Qx, (0, oH.c)(Hx)), aH(xx)) {
+         tx.T_(Hx, tx.names.meshAttachments);
```

#### 993. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7698-L7699` → after: `L8239-L8240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8239-L8240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8239-L8240) · [Before (L7698-L7699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7698-L7699)

```diff
-           for (const If of (0, Jf.b)(ff).getAttachments(tf)) Tf(ff, If)
-         }(tf, (0, nf.d)(If)), "Player" === ff) {
+           for (const Hx of (0, Gx.c)(xx).getAttachments(Ex)) ax(xx, Hx)
+         }(Ex, (0, Bx.e)(Hx)), "Player" === xx) {
```

#### 994. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7702` → after: `L8243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8243) · [Before (L7702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7702)

```diff
-           const tf = (0, nf.d)(If),
+           const Ex = (0, Bx.e)(Hx),
```

#### 995. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7704` → after: `L8245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8245) · [Before (L7704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7704)

```diff
-           for (const ff of ct.t) df[If][ff] && bf.updatePlayerCosmetic(tf, Bf, ff, df[If][ff])
+           for (const xx of BE.p) cx[Hx][xx] && Kx.updatePlayerCosmetic(Ex, Qx, xx, cx[Hx][xx])
```

#### 996. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7706-L7707` → after: `L8247-L8248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8247-L8248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8247-L8248) · [Before (L7706-L7707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7706-L7707)

```diff
-         If === tf.Iy || null !== (Pf = (0, uf.e)().client) && void 0 !== Pf && Pf.isReplayMode() || (kf.Qq(If, "proximityHide"), Sf.f.Os(`otherPlayerTeleported|${If}`, {
-           pos: tf.jK.PU(If)
+         Hx === Ex.gM || null !== (Vx = (0, Px.d)().client) && void 0 !== Vx && Vx.isReplayMode() || (tx.T_(Hx, "proximityHide"), Fx.l.ap(`otherPlayerTeleported|${Hx}`, {
+           pos: Ex.uF.kG(Hx)
```

#### 997. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7710-L7711` → after: `L8251-L8252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8251-L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8251-L8252) · [Before (L7710-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7710-L7711)

```diff
-       kf.getState(If, kf.names.eD).size = ut, kf.Qq(If, "proximityFade", {
-         serverOpacity: null !== (zf = null === (Xf = tf.oD[tf.Iy][If]) || void 0 === Xf ? void 0 : Xf.opacity) && void 0 !== zf ? zf : 1
+       tx.getState(Hx, tx.names.Cp).size = TE, tx.T_(Hx, "proximityFade", {
+         serverOpacity: null !== (hx = null === (Zx = Ex.Yh[Ex.gM][Hx]) || void 0 === Zx ? void 0 : Zx.opacity) && void 0 !== hx ? hx : 1
```

#### 998. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7714-L7715` → after: `L8255-L8256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8255-L8256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8255-L8256) · [Before (L7714-L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7714-L7715)

```diff
-       If === tf.Iy && (yf = tf.qP, Sf.f.subscribe("initInfoReceived", (() => {
-         yf = tf.qP
+       Hx === Ex.gM && (Ix = Ex.XM, Fx.l.subscribe("initInfoReceived", (() => {
+         Ix = Ex.XM
```

#### 999. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7717-L7719` → after: `L8258-L8260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8258-L8260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8258-L8260) · [Before (L7717-L7719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7717-L7719)

```diff
-       const mf = (0, uf.e)().Fy(If);
-       rI[(0, nf.d)(If)] = mf, Wf(tf, If, ff, mf);
-       const hf = Sf.f.subscribe("otherEntitySettings|opacity", (ff => {
+       const lx = (0, Px.d)().WJ(Hx);
+       SH[(0, Bx.e)(Hx)] = lx, Lx(Ex, Hx, xx, lx);
+       const yx = Fx.l.subscribe("otherEntitySettings|opacity", (xx => {
```

#### 1000. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7725` → after: `L8266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8266) · [Before (L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7725)

```diff
-           const Lf = tf.jK.xnf(If);
+           const vx = Ex.uF.rox(Hx);
```

#### 1001. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7728` → after: `L8269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8269) · [Before (L7728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7728)

```diff
-         vf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|_invincible`, (ff => {
+         Ux = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|_invincible`, (xx => {
```

#### 1002. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7733` → after: `L8274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8274) · [Before (L7733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7733)

```diff
-         !ff && kf.Vbf(If, "flashingMeshOverlay") && kf.Ybf(If, "flashingMeshOverlay"), ff && !kf.Vbf(If, "flashingMeshOverlay") && kf.Qq(If, "flashingMeshOverlay")
+         !xx && tx.vrx(Hx, "flashingMeshOverlay") && tx.Hrx(Hx, "flashingMeshOverlay"), xx && !tx.vrx(Hx, "flashingMeshOverlay") && tx.T_(Hx, "flashingMeshOverlay")
```

#### 1003. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7735-L7736` → after: `L8276-L8277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8276-L8277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8276-L8277) · [Before (L7735-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7735-L7736)

```diff
-       Nf(null === (of = tf.oD[tf.Iy][If]) || void 0 === of ? void 0 : of._invincible);
-       const Gf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|zIndex`, (ff => {
+       kx(null === (jx = Ex.Yh[Ex.gM][Hx]) || void 0 === jx ? void 0 : jx._invincible);
+       const Mx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|zIndex`, (xx => {
```

#### 1004. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7739-L7740` → after: `L8280-L8281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8280-L8281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8280-L8281) · [Before (L7739-L7740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7739-L7740)

```diff
-       lf.setRenderingGroupId(Bf, null !== (Cf = null === (Uf = tf.oD[tf.Iy][If]) || void 0 === Uf ? void 0 : Uf.zIndex) && void 0 !== Cf ? Cf : 0);
-       const Zf = Sf.f.subscribe(`otherEntitySettingsClientifiedEId|${If}|overlayColour`, (ff => {
+       bx.setRenderingGroupId(Qx, null !== (Yx = null === (dx = Ex.Yh[Ex.gM][Hx]) || void 0 === dx ? void 0 : dx.zIndex) && void 0 !== Yx ? Yx : 0);
+       const Jx = Fx.l.subscribe(`otherEntitySettingsClientifiedEId|${Hx}|overlayColour`, (xx => {
```

#### 1005. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7747-L7748` → after: `L8288-L8289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8288-L8289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8288-L8289) · [Before (L7747-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7747-L7748)

```diff
-           const tf = (0, Jt.Q)(ff);
-           ef = new bf.g(tf[0] / 255, tf[1] / 255, tf[2] / 255, .5)
+           const Ex = (0, YE.P)(xx);
+           rx = new Kx.h(Ex[0] / 255, Ex[1] / 255, Ex[2] / 255, .5)
```

#### 1006. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7750` → after: `L8291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8291) · [Before (L7750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7750)

```diff
-         tf.jK.vnf(If).overlayColourOverride = ef
+         Ex.uF.xox(Hx).overlayColourOverride = rx
```

#### 1007. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7752-L7754` → after: `L8293-L8295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8293-L8295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8293-L8295) · [Before (L7752-L7754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7752-L7754)

```diff
-       xf(null !== (rf = null === (Of = tf.oD[tf.Iy][If]) || void 0 === Of ? void 0 : Of.overlayColour) && void 0 !== rf ? rf : null);
-       const Mf = Sf.f.subscribe(`entityScale|${If}`, (bf => {
-         rI[(0, nf.d)(If)] = bf, Wf(tf, If, ff, bf)
+       ex(null !== (ux = null === (Rx = Ex.Yh[Ex.gM][Hx]) || void 0 === Rx ? void 0 : Rx.overlayColour) && void 0 !== ux ? ux : null);
+       const mx = Fx.l.subscribe(`entityScale|${Hx}`, (Kx => {
+         SH[(0, Bx.e)(Hx)] = Kx, Lx(Ex, Hx, xx, Kx)
```

#### 1008. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7759-L7760` → after: `L8300-L8301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8300-L8301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8300-L8301) · [Before (L7759-L7760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7759-L7760)

```diff
-         const Lf = (0, aI.b)(If),
-           Ef = ff.jK.getState((0, nf.d)(tf), Lf.meshMetadata.type);
+         const vx = (0, rH.e)(Hx),
+           ox = xx.uF.getState((0, Bx.e)(Ex), vx.meshMetadata.type);
```

#### 1009. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7763` → after: `L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8304) · [Before (L7763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7763)

```diff
-           Ix: af
+           ZC: fx
```

#### 1010. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7768` → after: `L8309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8309) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7768)

```diff
-         } = Ut(bf, If), sf = ff.Hs.Cx, Df = (0, nf.d)(tf);
+         } = jE(Kx, Hx), Tx = xx.Op.YC, px = (0, Bx.e)(Ex);
```

#### 1011. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7771` → after: `L8312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8312) · [Before (L7771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7771)

```diff
-           const ff = sf.Ey(af, 0).scale;
+           const xx = Tx.HJ(fx, 0).scale;
```

#### 1012. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7774-L7776` → after: `L8315-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8315-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8315-L8317) · [Before (L7774-L7776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7774-L7776)

```diff
-         const uf = bf * (null !== (ef = Lf.modelScale) && void 0 !== ef ? ef : 1);
-         ff.jK.getState(Df, "animator").setNodeOwnScale(0, zf[0] * uf, zf[1] * uf, zf[2] * uf);
-         const Xf = ff.jK.getState(Df, ff.jK.names.eD);
+         const Px = Kx * (null !== (rx = vx.modelScale) && void 0 !== rx ? rx : 1);
+         xx.uF.getState(px, "animator").setNodeOwnScale(0, hx[0] * Px, hx[1] * Px, hx[2] * Px);
+         const Zx = xx.uF.getState(px, xx.uF.names.Cp);
```

#### 1013. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7779-L7780` → after: `L8320-L8321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8320-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8320-L8321) · [Before (L7779-L7780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7779-L7780)

```diff
-       const qf = Sf.f.subscribe(`lifeformDisposed|${If}`, (() => {
-         Sf.f.unsubscribe(hf), Sf.f.unsubscribe(vf), Sf.f.unsubscribe(Gf), Sf.f.unsubscribe(Zf), Sf.f.unsubscribe(Mf), Sf.f.unsubscribe(qf), If !== tf.Iy && delete JI[If]
+       const Ox = Fx.l.subscribe(`lifeformDisposed|${Hx}`, (() => {
+         Fx.l.unsubscribe(yx), Fx.l.unsubscribe(Ux), Fx.l.unsubscribe(Mx), Fx.l.unsubscribe(Jx), Fx.l.unsubscribe(mx), Fx.l.unsubscribe(Ox), Hx !== Ex.gM && delete YH[Hx]
```

#### 1014. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7782` → after: `L8323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8323) · [Before (L7782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7782)

```diff
-       Sf.f.Os(`lifeformSetupFinished|${If}`)
+       Fx.l.ap(`lifeformSetupFinished|${Hx}`)
```

#### 1015. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7791` → after: `L8332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8332) · [Before (L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7791)

```diff
-       return null !== (tf = null === (If = JI[(0, nf.d)(ff)]) || void 0 === If || null === (bf = If.Helmet) || void 0 === bf ? void 0 : bf.itemName) && void 0 !== tf ? tf : null
+       return null !== (Ex = null === (Hx = YH[(0, Bx.e)(xx)]) || void 0 === Hx || null === (Kx = Hx.Helmet) || void 0 === Kx ? void 0 : Kx.itemName) && void 0 !== Ex ? Ex : null
```

#### 1016. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7797-L7798` → after: `L8338-L8339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8338-L8339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8338-L8339) · [Before (L7797-L7798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7797-L7798)

```diff
-       const Lf = (0, uf.i)(),
-         Ef = (0, nf.d)(ff);
+       const vx = (0, Px.e)(),
+         ox = (0, Bx.e)(xx);
```

#### 1017. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7806-L7808` → after: `L8347-L8349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8347-L8349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8347-L8349) · [Before (L7806-L7808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7806-L7808)

```diff
-       const af = Lf.jK.bEf(Ef);
-       if (null === (null !== (ef = null === af || void 0 === af ? void 0 : af.Ix) && void 0 !== ef ? ef : null) || !uI) return;
-       const df = (0, uf.e)().getLifeformType(Ef),
+       const fx = vx.uF.Yox(ox);
+       if (null === (null !== (rx = null === fx || void 0 === fx ? void 0 : fx.ZC) && void 0 !== rx ? rx : null) || !TH) return;
+       const cx = (0, Px.d)().getLifeformType(ox),
```

#### 1018. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7810` → after: `L8351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8351) · [Before (L7810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7810)

```diff
-       if (!(sf instanceof mt.c)) return;
+       if (!(Tx instanceof gE.d)) return;
```

#### 1019. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7812` → after: `L8353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8353) · [Before (L7812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7812)

```diff
-       if (Df) sf.updatePlayerArmour(Ef, tf, null, null, null), (0, Xf.i)(Ef, tf, Df) && (0, of.h)(Lf, Ef);
+       if (px) Tx.updatePlayerArmour(ox, Ex, null, null, null), (0, Zx.f)(ox, Ex, px) && (0, jx.e)(vx, ox);
```

#### 1020. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7814-L7816` → after: `L8355-L8357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8355-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8355-L8357) · [Before (L7814-L7816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7814-L7816)

```diff
-         (0, Xf.i)(Ef, tf, null);
-         const ff = If ? (0, rt.m)(If) : null,
-           ef = If ? (0, Tt.f)(If) : null;
+         (0, Zx.f)(ox, Ex, null);
+         const xx = Hx ? (0, SE.n)(Hx) : null,
+           rx = Hx ? (0, dE.e)(Hx) : null;
```

#### 1021. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7822` → after: `L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8363) · [Before (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7822)

```diff
-       return "Player" === ff || "Player" === (0, aI.b)(ff).meshMetadata.lifeformTypeForModelOverride
+       return "Player" === xx || "Player" === (0, rH.e)(xx).meshMetadata.lifeformTypeForModelOverride
```

#### 1022. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7825-L7826` → after: `L8366-L8367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8366-L8367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8366-L8367) · [Before (L7825-L7826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7825-L7826)

```diff
-         Iy: ff
-       } = (0, uf.i)();
+         gM: xx
+       } = (0, Px.e)();
```

#### 1023. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7831` → after: `L8372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8372) · [Before (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7831)

```diff
-   42923: (ff, tf, If) => {
+   43093: (xx, Ex, Hx) => {
```

#### 1024. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7835-L7839` → after: `L8376-L8380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8376-L8380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8376-L8380) · [Before (L7835-L7839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7835-L7839)

```diff
-     var bf = If(41721),
-       ef = If(3082),
-       Lf = If(42743),
-       nf = If(41730),
-       Ef = If(42925);
+     var Kx = Hx(41937),
+       rx = Hx(3130),
+       vx = Hx(42946),
+       Bx = Hx(41945),
+       ox = Hx(43102);
```

#### 1025. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7853` → after: `L8394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8394) · [Before (L7853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7853)

```diff
-           if (void 0 !== If[af.name]) af.Cbf("aAtlasIdx1", 1), af.Cbf("aArmourTint", 4), af.Cbf("aEnchantmentColour", 3), af.Cbf("aEnchantmentSpeed", 1), af.zbf.aAtlasIdx1 = 0, af.zbf.aArmourTint = new bf.g(1, 1, 1, 0), af.zbf.aEnchantmentColour = new bf.e(0, 0, 0), af.zbf.aEncha … [truncated]
+           if (void 0 !== Hx[fx.name]) fx.mKx("aAtlasIdx1", 1), fx.mKx("aArmourTint", 4), fx.mKx("aEnchantmentColour", 3), fx.mKx("aEnchantmentSpeed", 1), fx.kKx.aAtlasIdx1 = 0, fx.kKx.aArmourTint = new Kx.h(1, 1, 1, 0), fx.kKx.aEnchantmentColour = new Kx.e(0, 0, 0), fx.kKx.aEncha … [truncated]
```

#### 1026. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7855-L7857` → after: `L8396-L8398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8396-L8398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8396-L8398) · [Before (L7855-L7857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7855-L7857)

```diff
-             const ff = (0, Ef.h)(ef.length);
-             for (let tf = 1; tf <= ff; tf++) af.Cbf((0, Ef.e)(tf), 4);
-             for (let tf = 1; tf <= ff; tf++) af.zbf[(0, Ef.e)(tf)] = nf.p.FromArray(ef, 4 * (tf - 1))
+             const xx = (0, ox.l)(rx.length);
+             for (let Ex = 1; Ex <= xx; Ex++) fx.mKx((0, ox.d)(Ex), 4);
+             for (let Ex = 1; Ex <= xx; Ex++) fx.kKx[(0, ox.d)(Ex)] = Bx.o.FromArray(rx, 4 * (Ex - 1))
```

#### 1027. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7859` → after: `L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8400) · [Before (L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7859)

```diff
-           af.Cbf("aOpacity", 1), af.zbf.aOpacity = 1, af.Cbf("aLightLevels", 4), af.zbf.aLightLevels = (0, Lf.n)()
+           fx.mKx("aOpacity", 1), fx.kKx.aOpacity = 1, fx.mKx("aLightLevels", 4), fx.kKx.aLightLevels = (0, vx.m)()
```

#### 1028. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7863` → after: `L8404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8404) · [Before (L7863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7863)

```diff
-         const If = (0, ef.i)().Hs.Cx;
+         const Hx = (0, rx.e)().Op.YC;
```

#### 1029. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7868` → after: `L8409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8409) · [Before (L7868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7868)

```diff
-         (0, ef.i)().Hs.Cx.setGroupEnabled(ff, tf, If)
+         (0, rx.e)().Op.YC.setGroupEnabled(xx, Ex, Hx)
```

#### 1030. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7871-L7872` → after: `L8412-L8413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8412-L8413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8412-L8413) · [Before (L7871-L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7871-L7872)

```diff
-         const If = (0, ef.i)().Hs.Cx;
-         If.set(ff, "aOpacity", tf), If.Fq(ff, "aOpacity", tf)
+         const Hx = (0, rx.e)().Op.YC;
+         Hx.set(xx, "aOpacity", Ex), Hx.P_(xx, "aOpacity", Ex)
```

#### 1031. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7875-L7876` → after: `L8416-L8417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8416-L8417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8416-L8417) · [Before (L7875-L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7875-L7876)

```diff
-         const If = (0, ef.i)().Hs.Cx;
-         If.set(ff, "aLightLevels", tf), If.Fq(ff, "aLightLevels", tf)
+         const Hx = (0, rx.e)().Op.YC;
+         Hx.set(xx, "aLightLevels", Ex), Hx.P_(xx, "aLightLevels", Ex)
```

#### 1032. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7879` → after: `L8420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8420) · [Before (L7879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7879)

```diff
-         const If = (0, ef.i)().Hs.Cx;
+         const Hx = (0, rx.e)().Op.YC;
```

#### 1033. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7885-L7886` → after: `L8426-L8427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8426-L8427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8426-L8427) · [Before (L7885-L7886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7885-L7886)

```diff
-           } = (0, Ef.f)(Number(bf));
-           this.playerAtlasVec4s[ff][ef - 1][Lf] = tf[bf], If.setGroup(ff, "notArmour", `aAtlasIdx${ef}`, this.playerAtlasVec4s[ff][ef - 1])
+           } = (0, ox.h)(Number(Kx));
+           this.playerAtlasVec4s[xx][rx - 1][vx] = Ex[Kx], Hx.setGroup(xx, "notArmour", `aAtlasIdx${rx}`, this.playerAtlasVec4s[xx][rx - 1])
```

#### 1034. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7891` → after: `L8432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8432) · [Before (L7891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7891)

```diff
-   42905: (ff, tf, If) => {
+   43082: (xx, Ex, Hx) => {
```

#### 1035. `bundles/bloxd.io/chunks/js/121.js` (Changed code · before: `L7893` → after: `L8434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739aR8434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/0b12c724414039602c59b5df351ae2662b5ca83a...build/bloxd.io/bvbs3a.145410a6#diff-79a8b139135c92a08200bdbea6da0531e166c887b15deff862ea49fff60f739a) · [After (L8434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/bvbs3a.145410a6/bundles/bloxd.io/chunks/js/121.js#L8434) · [Before (L7893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/0b12c724414039602c59b5df351ae2662b5ca83a/bundles/bloxd.io/chunks/js/121.js#L7893)

```diff
-       c: () => Uf
+       d: () => dx
```
