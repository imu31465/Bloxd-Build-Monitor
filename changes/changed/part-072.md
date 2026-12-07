# Changed — Bundle Modifications Report (Part 072 / 165)

- **Updated at**: `2026-12-08T03:49 JST`
- **Part**: `72 / 165` (**424** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 071](part-071.md) · [Part 073 →](part-073.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/310.js` (c6caxy.bad429cd → 0b7cto.2022fe5f · continued)

- **File**: `bundles/bloxd.io/chunks/js/310.js` (414 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d)

#### 256. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2565` → after: `L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2565) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2565)

```diff
-         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Hb.l.Zero(), this._localRotation = Hb.d.Zero(), this.LHb = Hb.l.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.LHb))
+         this._needToDecompose && (this._needToDecompose = !1, this._localScaling || (this._localScaling = Ux.o.Zero(), this._localRotation = Ux.d.Zero(), this.AZx = Ux.o.Zero()), this._localMatrix.decompose(this._localScaling, this._localRotation, this.AZx))
```

#### 257. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2568` → after: `L2568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2568) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2568)

```diff
-         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Hb.c.ComposeToRef(this._localScaling, this._localRotation, this.LHb, this._localMatrix)) : this._needToCompose = !1)
+         this._needToCompose && (this._localScaling ? (this._needToCompose = !1, Ux.b.ComposeToRef(this._localScaling, this._localRotation, this.AZx, this._localMatrix)) : this._needToCompose = !1)
```

#### 258. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2570` → after: `L2570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2570) · [Before (L2570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2570)

```diff
-       OYb(bb) {
+       Dgx(xx) {
```

#### 259. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2573` → after: `L2573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2573) · [Before (L2573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2573)

```diff
-         this._bindMatrix.qD(bb), Lb && this._updateAbsoluteBindMatrices(), Qb ? this._matrix = bb : this.qHb()
+         this._bindMatrix.iJ(xx), px && this._updateAbsoluteBindMatrices(), gx ? this._matrix = xx : this.KPx()
```

#### 260. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2577` → after: `L2577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2577) · [Before (L2577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2577)

```diff
-         if (bb || (bb = this._bindMatrix), this.parent ? bb.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.qD(bb), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), Lb)
+         if (xx || (xx = this._bindMatrix), this.parent ? xx.multiplyToRef(this.parent._absoluteBindMatrix, this._absoluteBindMatrix) : this._absoluteBindMatrix.iJ(xx), this._absoluteBindMatrix.invertToRef(this._absoluteInverseBindMatrix), px)
```

#### 261. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2581` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2581) · [Before (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2581)

```diff
-       qHb() {
+       KPx() {
```

#### 262. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2585` → after: `L2585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2585) · [Before (L2585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2585)

```diff
-         this.qHb(), this._needToCompose = !0
+         this.KPx(), this._needToCompose = !0
```

#### 263. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2588` → after: `L2588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2588) · [Before (L2588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2588)

```diff
-         this.qHb(), this._needToDecompose = !0
+         this.KPx(), this._needToDecompose = !0
```

#### 264. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2599` → after: `L2599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2599) · [Before (L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2599)

```diff
-           this.parent ? (Lb.qD(this.parent.getAbsoluteMatrix()), Qb && Lb.multiplyToRef(Qb.getWorldMatrix(), Lb)) : Hb.c.IdentityToRef(Lb), Yb && Lb.setTranslationFromFloats(0, 0, 0), Lb.invert(), Hb.l.TransformCoordinatesToRef(bb, Lb, Sb), Yb ? (Vb.addAtIndex(12, Sb.x), Vb.addAt … [truncated]
+           this.parent ? (px.iJ(this.parent.getAbsoluteMatrix()), gx && px.multiplyToRef(gx.getWorldMatrix(), px)) : Ux.b.IdentityToRef(px), Zx && px.setTranslationFromFloats(0, 0, 0), px.invert(), Ux.o.TransformCoordinatesToRef(xx, px, bx), Zx ? (Px.addAtIndex(12, bx.x), Px.addAt … [truncated]
```

#### 265. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2620` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2620) · [Before (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2620)

```diff
-         Hb.c.ScalingToRef(bb, Lb, Qb, Sb), Sb.multiplyToRef(Vb, Vb), Sb.invert();
+         Ux.b.ScalingToRef(xx, px, gx, bx), bx.multiplyToRef(Px, Px), bx.invert();
```

#### 266. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2629` → after: `L2629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2629) · [Before (L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2629)

```diff
-         this._decompose(), this._localScaling.qD(bb), this._markAsDirtyAndCompose()
+         this._decompose(), this._localScaling.iJ(xx), this._markAsDirtyAndCompose()
```

#### 267. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2635` → after: `L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2635) · [Before (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2635)

```diff
-         this._decompose(), bb.qD(this._localScaling)
+         this._decompose(), xx.iJ(this._localScaling)
```

#### 268. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2647` → after: `L2647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2647) · [Before (L2647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2647)

```diff
-         Hb.c.RotationYawPitchRollToRef(bb, Lb, Qb, rb), Sb.multiplyToRef(rb, rb), this._rotateWithMatrix(rb, Yb, Vb)
+         Ux.b.RotationYawPitchRollToRef(xx, px, gx, Fx), bx.multiplyToRef(Fx, Fx), this._rotateWithMatrix(Fx, Zx, Px)
```

#### 269. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2653` → after: `L2653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2653) · [Before (L2653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2653)

```diff
-         Vb.setTranslationFromFloats(0, 0, 0), Hb.c.RotationAxisToRef(bb, Lb, Vb), this._rotateWithMatrix(Vb, Qb, Yb)
+         Px.setTranslationFromFloats(0, 0, 0), Ux.b.RotationAxisToRef(xx, px, Px), this._rotateWithMatrix(Px, gx, Zx)
```

#### 270. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2665` → after: `L2665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2665) · [Before (L2665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2665)

```diff
-         Hb.c.RotationAxisToRef(bb, Lb, Sb), Vb.multiplyToRef(Sb, Sb), this._rotateWithMatrix(Sb, Qb, Yb)
+         Ux.b.RotationAxisToRef(xx, px, bx), Px.multiplyToRef(bx, bx), this._rotateWithMatrix(bx, gx, Zx)
```

#### 271. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2675` → after: `L2675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2675) · [Before (L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2675)

```diff
-         if (0 === Lb) return this._decompose(), this._localRotation.qD(bb), void this._markAsDirtyAndCompose();
+         if (0 === px) return this._decompose(), this._localRotation.iJ(xx), void this._markAsDirtyAndCompose();
```

#### 272. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2679` → after: `L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2679) · [Before (L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2679)

```diff
-         Hb.c.FromQuaternionToRef(bb, Vb), Yb.multiplyToRef(Vb, Vb), this._rotateWithMatrix(Vb, Lb, Qb)
+         Ux.b.FromQuaternionToRef(xx, Px), Zx.multiplyToRef(Px, Px), this._rotateWithMatrix(Px, px, gx)
```

#### 273. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2691` → after: `L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2691) · [Before (L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2691)

```diff
-         Vb.qD(bb), Yb.multiplyToRef(bb, Vb), this._rotateWithMatrix(Vb, Lb, Qb)
+         Px.iJ(xx), Zx.multiplyToRef(xx, Px), this._rotateWithMatrix(Px, px, gx)
```

#### 274. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2703` → after: `L2703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2703) · [Before (L2703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2703)

```diff
-         rb && 1 == Lb ? (Qb ? (fb.qD(Qb.getWorldMatrix()), rb.getAbsoluteMatrix().multiplyToRef(fb, fb)) : fb.qD(rb.getAbsoluteMatrix()), mb.qD(fb), mb.invert(), Yb.multiplyToRef(fb, Yb), Yb.multiplyToRef(bb, Yb), Yb.multiplyToRef(mb, Yb)) : 1 == Lb && Qb ? (fb.qD(Qb.getWorldMatr … [truncated]
+         Fx && 1 == px ? (gx ? (fx.iJ(gx.getWorldMatrix()), Fx.getAbsoluteMatrix().multiplyToRef(fx, fx)) : fx.iJ(Fx.getAbsoluteMatrix()), zx.iJ(fx), zx.invert(), Zx.multiplyToRef(fx, Zx), Zx.multiplyToRef(xx, Zx), Zx.multiplyToRef(zx, Zx)) : 1 == px && gx ? (fx.iJ(gx.getWorldMatr … [truncated]
```

#### 275. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2707` → after: `L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2707) · [Before (L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2707)

```diff
-         return bb.qD(this.getAbsoluteMatrix()), Lb ? (bb.multiplyToRef(Lb.getWorldMatrix(), bb), Hb.c.ScalingToRef(Lb.gF.x, Lb.gF.y, Lb.gF.z, Qb)) : Hb.c.IdentityToRef(Qb), bb.invert(), !isNaN(bb.m[0]) && (Qb.multiplyAtIndex(0, this._scalingDeterminant), bb.multiplyToRef(Qb, bb), … [truncated]
+         return xx.iJ(this.getAbsoluteMatrix()), px ? (xx.multiplyToRef(px.getWorldMatrix(), xx), Ux.b.ScalingToRef(px.os.x, px.os.y, px.os.z, gx)) : Ux.b.IdentityToRef(gx), xx.invert(), !isNaN(xx.m[0]) && (gx.multiplyAtIndex(0, this._scalingDeterminant), xx.multiplyToRef(gx, xx), … [truncated]
```

#### 276. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2712` → after: `L2712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2712) · [Before (L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2712)

```diff
-         const Qb = Hb.l.Zero();
+         const gx = Ux.o.Zero();
```

#### 277. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2722` → after: `L2722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2722) · [Before (L2722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2722)

```diff
-           const Qb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
+           const gx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
```

#### 278. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2728` → after: `L2728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2728) · [Before (L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2728)

```diff
-         const Lb = Hb.l.Zero();
+         const px = Ux.o.Zero();
```

#### 279. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2737` → after: `L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2737) · [Before (L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2737)

```diff
-           this._absoluteMatrix.qD(this._localMatrix);
+           this._absoluteMatrix.iJ(this._localMatrix);
```

#### 280. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2748` → after: `L2748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2748) · [Before (L2748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2748)

```diff
-       VQb(bb) {
+       jxx(xx) {
```

#### 281. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2750` → after: `L2750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2750) · [Before (L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2750)

```diff
-         const Qb = Hb.l.Zero();
+         const gx = Ux.o.Zero();
```

#### 282. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2756-L2757` → after: `L2756-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2756-L2757) · [Before (L2756-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2756-L2757)

```diff
-         const Yb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
-         Lb && Yb.multiplyToRef(Lb.getWorldMatrix(), Yb), Hb.l.TransformNormalToRef(bb, Yb, Qb), Qb.normalize()
+         const Zx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
+         px && Zx.multiplyToRef(px.getWorldMatrix(), Zx), Ux.o.TransformNormalToRef(xx, Zx, gx), gx.normalize()
```

#### 283. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2762` → after: `L2762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2762) · [Before (L2762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2762)

```diff
-         const Qb = Hb.l.Zero();
+         const gx = Ux.o.Zero();
```

#### 284. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2781` → after: `L2781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2781) · [Before (L2781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2781)

```diff
-         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), Lb.qD(this._localRotation);
+         if (0 == (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)) this._decompose(), px.iJ(this._localRotation);
```

#### 285. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2785` → after: `L2785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2785) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2785)

```diff
-           bb ? Yb.multiplyToRef(bb.getWorldMatrix(), Qb) : Qb.qD(Yb), Qb.multiplyAtIndex(0, this._scalingDeterminant), Qb.multiplyAtIndex(1, this._scalingDeterminant), Qb.multiplyAtIndex(2, this._scalingDeterminant), Qb.decompose(void 0, Lb, void 0)
+           xx ? Zx.multiplyToRef(xx.getWorldMatrix(), gx) : gx.iJ(Zx), gx.multiplyAtIndex(0, this._scalingDeterminant), gx.multiplyAtIndex(1, this._scalingDeterminant), gx.multiplyAtIndex(2, this._scalingDeterminant), gx.decompose(void 0, px, void 0)
```

#### 286. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2791` → after: `L2791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2791) · [Before (L2791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2791)

```diff
-         const Qb = Hb.c.Identity();
+         const gx = Ux.b.Identity();
```

#### 287. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2801` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2801) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2801)

```diff
-           bb ? Yb.multiplyToRef(bb.getWorldMatrix(), Qb) : Qb.qD(Yb), Qb.multiplyAtIndex(0, this._scalingDeterminant), Qb.multiplyAtIndex(1, this._scalingDeterminant), Qb.multiplyAtIndex(2, this._scalingDeterminant), Qb.getRotationMatrixToRef(Lb)
+           xx ? Zx.multiplyToRef(xx.getWorldMatrix(), gx) : gx.iJ(Zx), gx.multiplyAtIndex(0, this._scalingDeterminant), gx.multiplyAtIndex(1, this._scalingDeterminant), gx.multiplyAtIndex(2, this._scalingDeterminant), gx.getRotationMatrixToRef(px)
```

#### 288. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2806` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2806) · [Before (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2806)

```diff
-         const Qb = Hb.l.Zero();
+         const gx = Ux.o.Zero();
```

#### 289. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2812-L2813` → after: `L2812-L2813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2812-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2812-L2813) · [Before (L2812-L2813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2812-L2813)

```diff
-         const Yb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
-         Lb && Yb.multiplyToRef(Lb.getWorldMatrix(), Yb), Hb.l.TransformCoordinatesToRef(bb, Yb, Qb)
+         const Zx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
+         px && Zx.multiplyToRef(px.getWorldMatrix(), Zx), Ux.o.TransformCoordinatesToRef(xx, Zx, gx)
```

#### 290. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2817` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2817) · [Before (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2817)

```diff
-         const Qb = Hb.l.Zero();
+         const gx = Ux.o.Zero();
```

#### 291. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2823-L2824` → after: `L2823-L2824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2823-L2824) · [Before (L2823-L2824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2823-L2824)

```diff
-         const Yb = Bb._TmpMats[0].qD(this.getAbsoluteMatrix());
-         Lb && Yb.multiplyToRef(Lb.getWorldMatrix(), Yb), Yb.invert(), Hb.l.TransformCoordinatesToRef(bb, Yb, Qb)
+         const Zx = Kx._TmpMats[0].iJ(this.getAbsoluteMatrix());
+         px && Zx.multiplyToRef(px.getWorldMatrix(), Zx), Zx.invert(), Ux.o.TransformCoordinatesToRef(xx, Zx, gx)
```

#### 292. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2839-L2840` → after: `L2839-L2840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2839-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2839-L2840) · [Before (L2839-L2840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2839-L2840)

```diff
-     Bb._TmpVecs = (0, Ib.b)(2, Hb.l.Zero), Bb._TmpQuat = Hb.d.Identity(), Bb._TmpMats = (0, Ib.b)(5, Hb.c.Identity), (jb = Bb.prototype).copyAnimationRange ?? (jb.copyAnimationRange = (0, Ob.e)("Bone", "copyAnimationRange"));
-     var hb = Qb(44283);
+     Kx._TmpVecs = (0, Dx.d)(2, Ux.o.Zero), Kx._TmpQuat = Ux.d.Identity(), Kx._TmpMats = (0, Dx.d)(5, Ux.b.Identity), (yx = Kx.prototype).copyAnimationRange ?? (yx.copyAnimationRange = (0, Qx.l)("Bone", "copyAnimationRange"));
+     var Wx = gx(44208);
```

#### 293. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2842-L2846` → after: `L2842-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2842-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2842-L2846) · [Before (L2842-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2842-L2846)

```diff
-     var Cb = Qb(44155),
-       qb = Qb(44517),
-       ub = Qb(44534),
-       cb = Qb(44526),
-       yb = Qb(44317);
+     var Ox = gx(44079),
+       Vx = gx(44422),
+       Mx = gx(44437),
+       Gx = gx(44430),
+       Sx = gx(44243);
```

#### 294. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2850` → after: `L2850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2850) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2850)

```diff
-       Ab.e.LerpToRef(Lb.color1, Lb.color2, Qb, bb.color)
+       kx.c.LerpToRef(px.color1, px.color2, gx, xx.color)
```

#### 295. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2858` → after: `L2858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2858) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2858)

```diff
-       bb._properties.currentColorGradient = Lb._colorGradients[0], bb._properties.currentColorGradient.getColorToRef(bb.color), bb._properties.currentColor1.qD(bb.color), Lb._colorGradients.length > 1 ? Lb._colorGradients[1].getColorToRef(bb._properties.currentColor2) : bb._prope … [truncated]
+       xx._properties.currentColorGradient = px._colorGradients[0], xx._properties.currentColorGradient.getColorToRef(xx.color), xx._properties.currentColor1.iJ(xx.color), px._colorGradients.length > 1 ? px._colorGradients[1].getColorToRef(xx._properties.currentColor2) : xx._prope … [truncated]
```

#### 296. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2863-L2864` → after: `L2863-L2864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2863-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2863-L2864) · [Before (L2863-L2864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2863-L2864)

```diff
-       Yb.j.GetCurrentGradient(Lb._ratio, Qb, ((Lb, Qb, Yb) => {
-         Lb !== bb._properties.currentColorGradient && (bb._properties.currentColor1.qD(bb._properties.currentColor2), Qb.getColorToRef(bb._properties.currentColor2), bb._properties.currentColorGradient = Lb), Ab.e.LerpToRef(bb._properties.currentColor1, bb._properties.currentColo … [truncated]
+       Zx.i.GetCurrentGradient(px._ratio, gx, ((px, gx, Zx) => {
+         px !== xx._properties.currentColorGradient && (xx._properties.currentColor1.iJ(xx._properties.currentColor2), gx.getColorToRef(xx._properties.currentColor2), xx._properties.currentColorGradient = px), kx.c.LerpToRef(xx._properties.currentColor1, xx._properties.currentColo … [truncated]
```

#### 297. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2873` → after: `L2873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2873) · [Before (L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2873)

```diff
-       Yb.j.GetCurrentGradient(Lb._ratio, Lb._angularSpeedGradients, ((Lb, Qb, Yb) => {
+       Zx.i.GetCurrentGradient(px._ratio, px._angularSpeedGradients, ((px, gx, Zx) => {
```

#### 298. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2899` → after: `L2899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2899) · [Before (L2899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2899)

```diff
-       Yb.j.GetCurrentGradient(Lb._ratio, Lb._velocityGradients, ((Lb, Qb, Yb) => {
+       Zx.i.GetCurrentGradient(px._ratio, px._velocityGradients, ((px, gx, Zx) => {
```

#### 299. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2905` → after: `L2905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2905) · [Before (L2905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2905)

```diff
-       Yb.j.GetCurrentGradient(Lb._ratio, Lb._limitVelocityGradients, ((Qb, Yb, Vb) => {
+       Zx.i.GetCurrentGradient(px._ratio, px._limitVelocityGradients, ((gx, Zx, Px) => {
```

#### 300. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2925` → after: `L2925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2925) · [Before (L2925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2925)

```diff
-       bb._properties.localPosition ? bb._properties.localPosition.qD(bb.position) : bb._properties.localPosition = bb.position.clone(), Hb.l.TransformCoordinatesToRef(bb._properties.localPosition, Lb._emitterWorldMatrix, bb.position)
+       xx._properties.localPosition ? xx._properties.localPosition.iJ(xx.position) : xx._properties.localPosition = xx.position.clone(), Ux.o.TransformCoordinatesToRef(xx._properties.localPosition, px._emitterWorldMatrix, xx.position)
```

#### 301. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2929` → after: `L2929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2929) · [Before (L2929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2929)

```diff
-       Lb.isLocal && bb._properties.localPosition ? (bb._properties.localPosition.addInPlace(bb._properties.scaledDirection), Hb.l.TransformCoordinatesToRef(bb._properties.localPosition, Lb._emitterWorldMatrix, bb.position)) : bb.position.addInPlace(bb._properties.scaledDirection)
+       px.isLocal && xx._properties.localPosition ? (xx._properties.localPosition.addInPlace(xx._properties.scaledDirection), Ux.o.TransformCoordinatesToRef(xx._properties.localPosition, px._emitterWorldMatrix, xx.position)) : xx.position.addInPlace(xx._properties.scaledDirection)
```

#### 302. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2937` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2937) · [Before (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2937)

```diff
-       Yb.j.GetCurrentGradient(Lb._ratio, Lb._dragGradients, ((Lb, Qb, Yb) => {
+       Zx.i.GetCurrentGradient(px._ratio, px._dragGradients, ((px, gx, Zx) => {
```

#### 303. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2945` → after: `L2945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2945) · [Before (L2945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2945)

```diff
-       bb._properties.randomNoiseCoordinates1 && bb._properties.randomNoiseCoordinates2 ? (bb._properties.randomNoiseCoordinates1.vYb(Math.random(), Math.random(), Math.random()), bb._properties.randomNoiseCoordinates2.vYb(Math.random(), Math.random(), Math.random())) : (bb._prope … [truncated]
+       xx._properties.randomNoiseCoordinates1 && xx._properties.randomNoiseCoordinates2 ? (xx._properties.randomNoiseCoordinates1.Egx(Math.random(), Math.random(), Math.random()), xx._properties.randomNoiseCoordinates2.Egx(Math.random(), Math.random(), Math.random())) : (xx._prope … [truncated]
```

#### 304. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2955-L2957` → after: `L2955-L2957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2955-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2955-L2957) · [Before (L2955-L2957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2955-L2957)

```diff
-           fb = Hb.h.jG[0],
-           mb = Hb.h.jG[1];
-         fb.vYb((2 * Vb - 1) * Lb.noiseStrength.x, (2 * Sb - 1) * Lb.noiseStrength.y, (2 * rb - 1) * Lb.noiseStrength.z), fb.scaleToRef(Lb._tempScaledUpdateSpeed, mb), bb.direction.addInPlace(mb)
+           fx = Ux.i.rN[0],
+           zx = Ux.i.rN[1];
+         fx.Egx((2 * Px - 1) * px.noiseStrength.x, (2 * bx - 1) * px.noiseStrength.y, (2 * Fx - 1) * px.noiseStrength.z), fx.scaleToRef(px._tempScaledUpdateSpeed, zx), xx.direction.addInPlace(zx)
```

#### 305. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2966` → after: `L2966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2966) · [Before (L2966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2966)

```diff
-       bb.size = (0, Xb.RandomRange)(Lb.minSize, Lb.maxSize), bb.scale.vYb((0, Xb.RandomRange)(Lb.minScaleX, Lb.maxScaleX), (0, Xb.RandomRange)(Lb.minScaleY, Lb.maxScaleY))
+       xx.size = (0, wx.RandomRange)(px.minSize, px.maxSize), xx.scale.Egx((0, wx.RandomRange)(px.minScaleX, px.maxScaleX), (0, wx.RandomRange)(px.minScaleY, px.maxScaleY))
```

#### 306. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2970` → after: `L2970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2970) · [Before (L2970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2970)

```diff
-       bb._properties.currentSizeGradient = Lb._sizeGradients[0], bb._properties.currentSize1 = bb._properties.currentSizeGradient.getFactor(), bb.size = bb._properties.currentSize1, Lb._sizeGradients.length > 1 ? bb._properties.currentSize2 = Lb._sizeGradients[1].getFactor() : bb … [truncated]
+       xx._properties.currentSizeGradient = px._sizeGradients[0], xx._properties.currentSize1 = xx._properties.currentSizeGradient.getFactor(), xx.size = xx._properties.currentSize1, px._sizeGradients.length > 1 ? xx._properties.currentSize2 = px._sizeGradients[1].getFactor() : xx … [truncated]
```

#### 307. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2975` → after: `L2975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2975) · [Before (L2975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2975)

```diff
-       Yb.j.GetCurrentGradient(Qb, Lb._startSizeGradients, ((Qb, Yb, Vb) => {
+       Zx.i.GetCurrentGradient(gx, px._startSizeGradients, ((gx, Zx, Px) => {
```

#### 308. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2983` → after: `L2983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2983) · [Before (L2983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2983)

```diff
-       Yb.j.GetCurrentGradient(Lb._ratio, Lb._sizeGradients, ((Lb, Qb, Yb) => {
+       Zx.i.GetCurrentGradient(px._ratio, px._sizeGradients, ((px, gx, Zx) => {
```

#### 309. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2989` → after: `L2989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2989) · [Before (L2989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2989)

```diff
-       bb.remapData = new Hb.m(0, 1, 0, 1)
+       xx.remapData = new Ux.s(0, 1, 0, 1)
```

#### 310. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2993` → after: `L2993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2993) · [Before (L2993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2993)

```diff
-       Lb._colorRemapGradients && Lb._colorRemapGradients.length > 0 && Yb.j.GetCurrentGradient(Lb._ratio, Lb._colorRemapGradients, ((Lb, Qb, Yb) => {
+       px._colorRemapGradients && px._colorRemapGradients.length > 0 && Zx.i.GetCurrentGradient(px._ratio, px._colorRemapGradients, ((px, gx, Zx) => {
```

#### 311. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L2997` → after: `L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR2997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L2997) · [Before (L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L2997)

```diff
-       })), Lb._alphaRemapGradients && Lb._alphaRemapGradients.length > 0 && Yb.j.GetCurrentGradient(Lb._ratio, Lb._alphaRemapGradients, ((Lb, Qb, Yb) => {
+       })), px._alphaRemapGradients && px._alphaRemapGradients.length > 0 && Zx.i.GetCurrentGradient(px._ratio, px._alphaRemapGradients, ((px, gx, Zx) => {
```

#### 312. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3006` → after: `L3006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3006) · [Before (L3006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3006)

```diff
-       Yb.j.GetCurrentGradient(Qb, Lb._lifeTimeGradients, ((Lb, Yb) => {
+       Zx.i.GetCurrentGradient(gx, px._lifeTimeGradients, ((px, Zx) => {
```

#### 313. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3021` → after: `L3021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3021) · [Before (L3021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3021)

```diff
-       0 === Lb._emitPower ? (bb._properties.initialDirection ? bb._properties.initialDirection.qD(bb.direction) : bb._properties.initialDirection = bb.direction.clone(), bb.direction.set(0, 0, 0)) : (bb._properties.initialDirection = null, bb.direction.scaleInPlace(Lb._emitPower) … [truncated]
+       0 === px._emitPower ? (xx._properties.initialDirection ? xx._properties.initialDirection.iJ(xx.direction) : xx._properties.initialDirection = xx.direction.clone(), xx.direction.set(0, 0, 0)) : (xx._properties.initialDirection = null, xx.direction.scaleInPlace(px._emitPower) … [truncated]
```

#### 314. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3047` → after: `L3047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3047) · [Before (L3047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3047)

```diff
-     var ML = Qb(44576);
+     var ep = gx(44481);
```

#### 315. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3053` → after: `L3053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3053) · [Before (L3053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3053)

```diff
-         this._startDirectionFunction !== bb && (this._startDirectionFunction = bb, this._directionCreation.process = bb ? bL : db)
+         this._startDirectionFunction !== xx && (this._startDirectionFunction = xx, this._directionCreation.process = xx ? xp : Ax)
```

#### 316. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3059` → after: `L3059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3059) · [Before (L3059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3059)

```diff
-         this._startPositionFunction !== bb && (this._startPositionFunction = bb, this._positionCreation.process = bb ? rL : SL)
+         this._startPositionFunction !== xx && (this._startPositionFunction = xx, this._positionCreation.process = xx ? Fp : bp)
```

#### 317. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3062` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3062) · [Before (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3062)

```diff
-         this._onDisposeObserver && this.x_.remove(this._onDisposeObserver), this._onDisposeObserver = this.x_.add(bb)
+         this._onDisposeObserver && this.sG.remove(this._onDisposeObserver), this._onDisposeObserver = this.sG.add(xx)
```

#### 318. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3129` → after: `L3129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3129) · [Before (L3129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3129)

```diff
-         return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Vb.c), this._onBeforeDrawParticlesObservable
+         return this._onBeforeDrawParticlesObservable || (this._onBeforeDrawParticlesObservable = new Px.d), this._onBeforeDrawParticlesObservable
```

#### 319. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3162` → after: `L3162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3162) · [Before (L3162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3162)

```diff
-         tb || (tb = !0, ob(hb.g, Bb)), (0, Cb.c)(), super(bb), this._emitterInverseWorldMatrix = Hb.c.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Hb.l, this.x_ = new Vb.c, this.onStoppedObservable = new  … [truncated]
+         tx || (tx = !0, Xx(Wx.d, Kx)), (0, Ox.d)(), super(xx), this._emitterInverseWorldMatrix = Ux.b.Identity(), this._startDirectionFunction = null, this._startPositionFunction = null, this._inheritedVelocityOffset = new Ux.o, this.sG = new Px.d, this.onStoppedObservable = new  … [truncated]
```

#### 320. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3168` → after: `L3168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3168) · [Before (L3168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3168)

```diff
-         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = Lb, this._epsilon = rb, Qb && "Scene" !== Qb.getClassName() ? (this._engine = Qb, this.defaultProjectionMatrix = Hb.c.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = Qb || fb. … [truncated]
+         }, this.paused = !1, this._shadersLoaded = !1, this._capacity = px, this._epsilon = Fx, gx && "Scene" !== gx.getClassName() ? (this._engine = gx, this.defaultProjectionMatrix = Ux.b.PerspectiveFovLH(.8, 1, .1, 100, this._engine.isNDCHalfZRange)) : (this._scene = gx || fx. … [truncated]
```

#### 321. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3222` → after: `L3222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3222) · [Before (L3222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3222)

```diff
-         }, this._customWrappers[0].effect = Yb, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new Fb.d, this.updateFunction = bb => {
+         }, this._customWrappers[0].effect = Zx, this._drawWrappers = [], this._useInstancing = this._engine.getCaps().instancedArrays, this._createIndexBuffer(), this._createVertexBuffers(), this.particleEmitterType = new sx.b, this.updateFunction = xx => {
```

#### 322. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3256` → after: `L3256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3256) · [Before (L3256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3256)

```diff
-         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = sL : this._lifeTimeCreation.process = xL
+         this.targetStopDuration && this._lifeTimeGradients && this._lifeTimeGradients.length > 0 ? this._lifeTimeCreation.process = qp : this._lifeTimeCreation.process = hp
```

#### 323. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3360` → after: `L3360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3360) · [Before (L3360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3360)

```diff
-           Lb = Ab.l.Color3[0];
+           px = kx.g.Color3[0];
```

#### 324. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3363-L3364` → after: `L3363-L3364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3363-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3363-L3364) · [Before (L3363-L3364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3363-L3364)

```diff
-           Yb.j.GetCurrentGradient(Vb, this._rampGradients, ((Yb, Vb, Hb) => {
-             Ab.c.LerpToRef(Yb.color, Vb.color, Hb, Lb), bb[4 * Qb] = 255 * Lb.r, bb[4 * Qb + 1] = 255 * Lb.g, bb[4 * Qb + 2] = 255 * Lb.b, bb[4 * Qb + 3] = 255
+           Zx.i.GetCurrentGradient(Px, this._rampGradients, ((Zx, Px, Ux) => {
+             kx.b.LerpToRef(Zx.color, Px.color, Ux, px), xx[4 * gx] = 255 * px.r, xx[4 * gx + 1] = 255 * px.g, xx[4 * gx + 2] = 255 * px.b, xx[4 * gx + 3] = 255
```

#### 325. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3367` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3367) · [Before (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3367)

```diff
-         this._rampGradientsTexture = rb.b.CreateRGBATexture(bb, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
+         this._rampGradientsTexture = Fx.e.CreateRGBATexture(xx, this._rawTextureWidth, 1, this._scene, !1, !1, 1)
```

#### 326. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3424` → after: `L3424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3424) · [Before (L3424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3424)

```diff
-         this._vertexData = new Float32Array(this._capacity * Lb), this._vertexBuffer = new Sb.b(bb, this._vertexData, !0, Lb);
+         this._vertexData = new Float32Array(this._capacity * px), this._vertexBuffer = new bx.c(xx, this._vertexData, !0, px);
```

#### 327. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3426-L3429` → after: `L3426-L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3426-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3426-L3429) · [Before (L3426-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3426-L3429)

```diff
-         const Yb = this._vertexBuffer.createVertexBuffer(Sb.j.PositionKind, Qb, 3, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[Sb.j.PositionKind] = Yb, Qb += 3;
-         const Vb = this._vertexBuffer.createVertexBuffer(Sb.j.ColorKind, Qb, 4, this._vertexBufferSize, this._useInstancing);
-         this._vertexBuffers[Sb.j.ColorKind] = Vb, Qb += 4;
+         const Zx = this._vertexBuffer.createVertexBuffer(bx.h.PositionKind, gx, 3, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[bx.h.PositionKind] = Zx, gx += 3;
+         const Px = this._vertexBuffer.createVertexBuffer(bx.h.ColorKind, gx, 4, this._vertexBufferSize, this._useInstancing);
+         this._vertexBuffers[bx.h.ColorKind] = Px, gx += 4;
```

#### 328. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3448` → after: `L3448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3448) · [Before (L3448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3448)

```diff
-           this._spriteBuffer = new Sb.b(bb, Lb, !1, 2), fb = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
+           this._spriteBuffer = new bx.c(xx, px, !1, 2), fx = this._spriteBuffer.createVertexBuffer("offset", 0, 2)
```

#### 329. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3499` → after: `L3499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3499) · [Before (L3499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3499)

```diff
-         const Sb = Hb.h.jG[0].qD(this._scene?.floatingOriginOffset || Hb.l.ZeroReadOnly);
+         const bx = Ux.i.rN[0].iJ(this._scene?.floatingOriginOffset || Ux.o.ZeroReadOnly);
```

#### 330. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3503` → after: `L3503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3503) · [Before (L3503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3503)

```diff
-           this.isLocal && (Hb.l.TransformNormalToRef(bb, this._emitterWorldMatrix, Hb.h.jG[0]), bb = Hb.h.jG[0]), 0 === bb.x && 0 === bb.z && (bb.x = .001), this._vertexData[Vb++] = bb.x, this._vertexData[Vb++] = bb.y, this._vertexData[Vb++] = bb.z
+           this.isLocal && (Ux.o.TransformNormalToRef(xx, this._emitterWorldMatrix, Ux.i.rN[0]), xx = Ux.i.rN[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Px++] = xx.x, this._vertexData[Px++] = xx.y, this._vertexData[Px++] = xx.z
```

#### 331. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3506` → after: `L3506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3506) · [Before (L3506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3506)

```diff
-           this.isLocal && (Hb.l.TransformNormalToRef(bb, this._emitterWorldMatrix, Hb.h.jG[0]), bb = Hb.h.jG[0]), 0 === bb.x && 0 === bb.z && (bb.x = .001), this._vertexData[Vb++] = bb.x, this._vertexData[Vb++] = bb.y, this._vertexData[Vb++] = bb.z
+           this.isLocal && (Ux.o.TransformNormalToRef(xx, this._emitterWorldMatrix, Ux.i.rN[0]), xx = Ux.i.rN[0]), 0 === xx.x && 0 === xx.z && (xx.x = .001), this._vertexData[Px++] = xx.x, this._vertexData[Px++] = xx.y, this._vertexData[Px++] = xx.z
```

#### 332. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3526` → after: `L3526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3526) · [Before (L3526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3526)

```diff
-           this._emitterWorldMatrix = Hb.c.Translation(bb.x, bb.y, bb.z)
+           this._emitterWorldMatrix = Ux.b.Translation(xx.x, xx.y, xx.z)
```

#### 333. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3534` → after: `L3534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3534) · [Before (L3534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3534)

```diff
-         const Yb = [Sb.j.PositionKind, Sb.j.ColorKind, "angle", "offset", "size"];
+         const Zx = [bx.h.PositionKind, bx.h.ColorKind, "angle", "offset", "size"];
```

#### 334. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3542` → after: `L3542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3542) · [Before (L3542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3542)

```diff
-         return (0, ub.b)(Yb), bb && Yb.push("particlesInfos"), Lb && Yb.push("logarithmicDepthConstant"), Qb && (Yb.push("vFogInfos"), Yb.push("vFogColor")), Yb
+         return (0, Mx.d)(Zx), xx && Zx.push("particlesInfos"), px && Zx.push("logarithmicDepthConstant"), gx && (Zx.push("vFogInfos"), Zx.push("vFogColor")), Zx
```

#### 335. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3546` → after: `L3546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3546) · [Before (L3546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3546)

```diff
-         if (this._scene && ((0, ub.h)(this, this._scene, bb), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && bb.push("#define FOG")), this._isAnimationSheetEnabled && bb.push("#define ANIMATESHEET"), this.useLogarithmicDepth && bb.push("#define LOGARITHMI … [truncated]
+         if (this._scene && ((0, Mx.m)(this, this._scene, xx), this.applyFog && this._scene.fogEnabled && 0 !== this._scene.fogMode && xx.push("#define FOG")), this._isAnimationSheetEnabled && xx.push("#define ANIMATESHEET"), this.useLogarithmicDepth && xx.push("#define LOGARITHMI … [truncated]
```

#### 336. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3560` → after: `L3560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3560) · [Before (L3560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3560)

```diff
-         Lb.push(...oL._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), bb.push(...oL._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
+         px.push(...Xp._GetAttributeNamesOrOptions(this._isAnimationSheetEnabled, this._isBillboardBased && 8 !== this.billboardMode && 9 !== this.billboardMode, this._useRampGradients)), xx.push(...Xp._GetEffectCreationOptions(this._isAnimationSheetEnabled, this.useLogarithmicDep … [truncated]
```

#### 337. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3572` → after: `L3572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3572) · [Before (L3572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3572)

```diff
-         fb || (fb = this._drawWrappers[Hb] = [], 0 === Hb || this._renderPassObserver || (this._renderPassObserver = ((Lb = this._engine)._onReleaseRenderPassObservable ?? (Lb._onReleaseRenderPassObservable = new Vb.c)).add((bb => {
+         fx || (fx = this._drawWrappers[Ux] = [], 0 === Ux || this._renderPassObserver || (this._renderPassObserver = ((px = this._engine)._onReleaseRenderPassObservable ?? (px._onReleaseRenderPassObservable = new Px.d)).add((xx => {
```

#### 338. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3608` → after: `L3608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3608) · [Before (L3608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3608)

```diff
-           const Lb = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Hb.l.ZeroReadOnly, Hb.h.jG[0]);
+           const px = this.worldOffset.subtractToRef(this._scene?.floatingOriginOffset || Ux.o.ZeroReadOnly, Ux.i.rN[0]);
```

#### 339. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3653` → after: `L3653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3653) · [Before (L3653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3653)

```diff
-           Yb.j.GetCurrentGradient(Lb, this._emitRateGradients, ((Lb, Qb, Yb) => {
+           Zx.i.GetCurrentGradient(px, this._emitRateGradients, ((px, gx, Zx) => {
```

#### 340. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3666` → after: `L3666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3666) · [Before (L3666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3666)

```diff
-         this._engine.isWebGPU && !oL.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([Qb.e(706).then((() => Qb(68100))), Qb.e(700).then((() => Qb(68105)))])) : await Promise.all([Qb.e(689).then((() => Qb(68112))), Promise.all([Qb.e(682), Qb.e(716)]).then((() => Qb(68114) … [truncated]
+         this._engine.isWebGPU && !Xp.ForceGLSL ? (this._shaderLanguage = 1, await Promise.all([gx.e(706).then((() => gx(67664))), gx.e(700).then((() => gx(67666)))])) : await Promise.all([gx.e(689).then((() => gx(67674))), Promise.all([gx.e(682), gx.e(716)]).then((() => gx(67678) … [truncated]
```

#### 341. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3697` → after: `L3697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3697) · [Before (L3697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3697)

```diff
-         this._scene && ((0, ub.e)(Qb, this, this._scene), this.applyFog && (0, cb.k)(this._scene, void 0, Qb)), rb.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Vb.invertToRef(Hb.h.Matrix[0]), Qb.setMatrix("invView", Hb.h.Matrix[0])), Qb._multiTarget && this._bindGeometryRenderin … [truncated]
+         this._scene && ((0, Mx.f)(gx, this, this._scene), this.applyFog && (0, Gx.j)(this._scene, void 0, gx)), Fx.indexOf("#define BILLBOARDMODE_ALL") >= 0 && (Px.invertToRef(Ux.i.Matrix[0]), gx.setMatrix("invView", Ux.i.Matrix[0])), gx._multiTarget && this._bindGeometryRenderin … [truncated]
```

#### 342. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3718-L3719` → after: `L3718-L3719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3718-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3718-L3719) · [Before (L3718-L3719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3718-L3719)

```diff
-           const bb = this._scene.YC.indexOf(this);
-           bb > -1 && this._scene.YC.splice(bb, 1), this._scene._activeParticleSystems.dispose()
+           const xx = this._scene.jH.indexOf(this);
+           xx > -1 && this._scene.jH.splice(xx, 1), this._scene._activeParticleSystems.dispose()
```

#### 343. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3721` → after: `L3721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3721) · [Before (L3721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3721)

```diff
-         this.x_.notifyObservers(this), this.x_.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
+         this.sG.notifyObservers(this), this.sG.clear(), this.onStoppedObservable.clear(), this.onStartedObservable.clear(), this.reset(), this._isDisposed = !0
```

#### 344. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3725` → after: `L3725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3725) · [Before (L3725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3725)

```diff
-     var jL, IL = Qb(40674);
+     var yp, Dp = gx(40711);
```

#### 345. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3732-L3733` → after: `L3732-L3733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3732-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3732-L3733) · [Before (L3732-L3733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3732-L3733)

```diff
-           const Lb = (0, IL.c)("BABYLON.AbstractMesh");
-           bb.emitter = new Lb("SubemitterSystemEmitter", bb.N_()), bb._disposeEmitterOnDispose = !0
+           const px = (0, Dp.e)("BABYLON.AbstractMesh");
+           xx.emitter = new px("SubemitterSystemEmitter", xx.pG()), xx._disposeEmitterOnDispose = !0
```

#### 346. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3739` → after: `L3739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3739) · [Before (L3739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3739)

```diff
-           if (bb instanceof Hb.l) bb = bb.clone();
+           if (xx instanceof Ux.o) xx = xx.clone();
```

#### 347. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3741` → after: `L3741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3741) · [Before (L3741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3741)

```diff
-             bb = new((0, IL.c)("BABYLON.Mesh"))("", bb.N_()), bb.isVisible = !1
+             xx = new((0, Dp.e)("BABYLON.Mesh"))("", xx.pG()), xx.isVisible = !1
```

#### 348. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3743` → after: `L3743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3743) · [Before (L3743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3743)

```diff
-         } else bb = new Hb.l;
+         } else xx = new Ux.o;
```

#### 349. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3753` → after: `L3753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3753) · [Before (L3753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3753)

```diff
-         throw (0, Ob.h)("ParseParticle")
+         throw (0, Qx.m)("ParseParticle")
```

#### 350. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3764-L3765` → after: `L3764-L3765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3764-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3764-L3765) · [Before (L3764-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3764-L3765)

```diff
-     var OL = Qb(44085),
-       BL = Qb(44202);
+     var Qp = gx(44021),
+       Kp = gx(44143);
```

#### 351. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3772` → after: `L3772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3772) · [Before (L3772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3772)

```diff
-         const Vb = Hb.h.jG[0];
+         const Px = Ux.i.rN[0];
```

#### 352. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3776` → after: `L3776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3776) · [Before (L3776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3776)

```diff
-           const bb = Hb.h.jG[1];
+           const xx = Ux.i.rN[1];
```

#### 353. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3779` → after: `L3779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3779) · [Before (L3779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3779)

```diff
-         Yb ? Lb.qD(Vb) : Hb.l.TransformNormalToRef(Vb, bb, Lb)
+         Zx ? px.iJ(Px) : Ux.o.TransformNormalToRef(Px, xx, px)
```

#### 354. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3782-L3783` → after: `L3782-L3783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3782-L3783) · [Before (L3782-L3783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3782-L3783)

```diff
-         const Vb = Hb.h.jG[0];
-         this.particlePositionGenerator && this.particlePositionGenerator !== hL ? this.particlePositionGenerator(-1, Qb, Vb) : Vb.set(0, 0, 0), Yb ? Lb.qD(Vb) : Hb.l.TransformCoordinatesToRef(Vb, bb, Lb)
+         const Px = Ux.i.rN[0];
+         this.particlePositionGenerator && this.particlePositionGenerator !== Wp ? this.particlePositionGenerator(-1, gx, Px) : Px.set(0, 0, 0), Zx ? px.iJ(Px) : Ux.o.TransformCoordinatesToRef(Px, xx, px)
```

#### 355. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3805-L3807` → after: `L3805-L3807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3805-L3807) · [Before (L3805-L3807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3805-L3807)

```diff
-     const CL = Hb.l.Zero(),
-       qL = Hb.l.Zero(),
-       uL = Hb.l.Zero();
+     const Op = Ux.o.Zero(),
+       Vp = Ux.o.Zero(),
+       Mp = Ux.o.Zero();
```

#### 356. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3810` → after: `L3810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3810) · [Before (L3810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3810)

```diff
-         this.strength = 0, this.position = Hb.l.Zero()
+         this.strength = 0, this.position = Ux.o.Zero()
```

#### 357. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3819` → after: `L3819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3819) · [Before (L3819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3819)

```diff
-           position: this.position.hrb(),
+           position: this.position.dbx(),
```

#### 358. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3849` → after: `L3849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3849) · [Before (L3849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3849)

```diff
-             const Lb = this.N_()?.getTransformMatrix();
+             const px = this.pG()?.getTransformMatrix();
```

#### 359. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3921-L3922` → after: `L3921-L3922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3921-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3921-L3922) · [Before (L3921-L3922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3921-L3922)

```diff
-         Vb = Qb instanceof OL.e ? null : Qb;
-         const Sb = (0, IL.c)("BABYLON.Texture");
+         Px = gx instanceof Qp.c ? null : gx;
+         const bx = (0, Dp.e)("BABYLON.Texture");
```

#### 360. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3932` → after: `L3932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3932) · [Before (L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3932)

```diff
-         if (bb.emitterId || 0 === bb.emitterId || void 0 !== bb.emitter ? (bb.emitterId || 0 === bb.emitterId) && Vb ? (Lb.emitter = Vb.getLastMeshById(bb.emitterId), Lb.emitter || (Lb.emitter = Hb.l.Zero())) : Lb.emitter = Hb.l.FromArray(bb.emitter) : Lb.emitter = Hb.l.Zero(), L … [truncated]
+         if (xx.emitterId || 0 === xx.emitterId || void 0 !== xx.emitter ? (xx.emitterId || 0 === xx.emitterId) && Px ? (px.emitter = Px.getLastMeshById(xx.emitterId), px.emitter || (px.emitter = Ux.o.Zero())) : px.emitter = Ux.o.FromArray(xx.emitter) : px.emitter = Ux.o.Zero(), p … [truncated]
```

#### 361. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3935` → after: `L3935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3935) · [Before (L3935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3935)

```diff
-               Vb = (0, IL.c)("BABYLON.Animation");
+               Px = (0, Dp.e)("BABYLON.Animation");
```

#### 362. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3940-L3941` → after: `L3940-L3941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3940-L3941) · [Before (L3940-L3941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3940-L3941)

```diff
-         if (bb.autoAnimate && Vb && Vb.beginAnimation(Lb, bb.autoAnimateFrom, bb.autoAnimateTo, bb.autoAnimateLoop, bb.autoAnimateSpeed || 1), Lb.startDelay = 0 | bb.startDelay, Lb.minAngularSpeed = bb.minAngularSpeed, Lb.maxAngularSpeed = bb.maxAngularSpeed, Lb.minSize = bb.minS … [truncated]
-           for (const Hb of bb.colorGradients) Lb.addColorGradient(Hb.gradient, Ab.e.FromArray(Hb.color1), Hb.color2 ? Ab.e.FromArray(Hb.color2) : void 0);
+         if (xx.autoAnimate && Px && Px.beginAnimation(px, xx.autoAnimateFrom, xx.autoAnimateTo, xx.autoAnimateLoop, xx.autoAnimateSpeed || 1), px.startDelay = 0 | xx.startDelay, px.minAngularSpeed = xx.minAngularSpeed, px.maxAngularSpeed = xx.maxAngularSpeed, px.minSize = xx.minS … [truncated]
+           for (const Ux of xx.colorGradients) px.addColorGradient(Ux.gradient, kx.c.FromArray(Ux.color1), Ux.color2 ? kx.c.FromArray(Ux.color2) : void 0);
```

#### 363. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3943` → after: `L3943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3943) · [Before (L3943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3943)

```diff
-           for (const Qb of bb.rampGradients) Lb.addRampGradient(Qb.gradient, Ab.c.FromArray(Qb.color));
+           for (const gx of xx.rampGradients) px.addRampGradient(gx.gradient, kx.b.FromArray(gx.color));
```

#### 364. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3969` → after: `L3969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3969) · [Before (L3969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3969)

```diff
-           const Qb = (0, IL.c)("BABYLON.ProceduralTexture");
+           const gx = (0, Dp.e)("BABYLON.ProceduralTexture");
```

#### 365. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L3989` → after: `L3989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR3989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L3989) · [Before (L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L3989)

```diff
-               rb = new ab.h;
+               Fx = new vx.f;
```

#### 366. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4007` → after: `L4007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4007) · [Before (L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4007)

```diff
-               rb = new Fb.d
+               Fx = new sx.b
```

#### 367. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4010` → after: `L4010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4010) · [Before (L4010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4010)

```diff
-         } else rb = new Fb.d, rb.parse(bb, Vb);
+         } else Fx = new sx.b, Fx.parse(xx, Px);
```

#### 368. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4019` → after: `L4019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4019) · [Before (L4019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4019)

```diff
-         if (Lb instanceof OL.e ? rb = Lb : (fb = Lb, rb = fb.MG()), bb.customShader && (0, Ob.c)(rb.createEffectForParticles)) {
+         if (px instanceof Qp.c ? Fx = px : (fx = px, Fx = fx.uN()), xx.customShader && (0, Qx.d)(Fx.createEffectForParticles)) {
```

#### 369. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4036` → after: `L4036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4036) · [Before (L4036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4036)

```diff
-             bb.position = Hb.l.FromArray(Ab.position), bb.strength = Ab.strength, wb.addAttractor(bb)
+             xx.position = Ux.o.FromArray(kx.position), xx.strength = kx.strength, ax.addAttractor(xx)
```

#### 370. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4038` → after: `L4038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4038) · [Before (L4038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4038)

```diff
-         return WL._Parse(bb, wb, Lb, Qb), bb.textureMask && (wb.textureMask = Ab.e.FromArray(bb.textureMask)), bb.worldOffset && (wb.worldOffset = Hb.l.FromArray(bb.worldOffset)), bb.preventAutoStart && (wb.preventAutoStart = bb.preventAutoStart), bb.metadata && (wb.metadata = bb … [truncated]
+         return ip._Parse(xx, ax, px, gx), xx.textureMask && (ax.textureMask = kx.c.FromArray(xx.textureMask)), xx.worldOffset && (ax.worldOffset = Ux.o.FromArray(xx.worldOffset)), xx.preventAutoStart && (ax.preventAutoStart = xx.preventAutoStart), xx.metadata && (ax.metadata = xx … [truncated]
```

#### 371. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4043` → after: `L4043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4043) · [Before (L4043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4043)

```diff
-         if (WL._Serialize(Lb, this, bb), Lb.textureMask = this.textureMask.hrb(), Lb.customShader = this.customShader, Lb.preventAutoStart = this.preventAutoStart, Lb.worldOffset = this.worldOffset.hrb(), this.metadata && (Lb.metadata = this.metadata), this.subEmitters) {
+         if (ip._Serialize(px, this, xx), px.textureMask = this.textureMask.dbx(), px.customShader = this.customShader, px.preventAutoStart = this.preventAutoStart, px.worldOffset = this.worldOffset.dbx(), this.metadata && (px.metadata = this.metadata), this.subEmitters) {
```

#### 372. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4063` → after: `L4063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4063) · [Before (L4063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4063)

```diff
-           bb.emitter = Qb.hrb()
+           xx.emitter = gx.dbx()
```

#### 373. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4073` → after: `L4073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4073) · [Before (L4073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4073)

```diff
-           } bb.isLocal = Lb.isLocal, BL.b.AppendSerializedAnimations(Lb, bb), bb.beginAnimationOnStart = Lb.beginAnimationOnStart, bb.beginAnimationFrom = Lb.beginAnimationFrom, bb.beginAnimationTo = Lb.beginAnimationTo, bb.beginAnimationLoop = Lb.beginAnimationLoop, bb.startDela … [truncated]
+           } xx.isLocal = px.isLocal, Kp.e.AppendSerializedAnimations(px, xx), xx.beginAnimationOnStart = px.beginAnimationOnStart, xx.beginAnimationFrom = px.beginAnimationFrom, xx.beginAnimationTo = px.beginAnimationTo, xx.beginAnimationLoop = px.beginAnimationLoop, xx.startDela … [truncated]
```

#### 374. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4080` → after: `L4080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4080) · [Before (L4080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4080)

```diff
-               color1: Lb.color1.hrb()
+               color1: px.color1.dbx()
```

#### 375. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4082` → after: `L4082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4082) · [Before (L4082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4082)

```diff
-             Lb.color2 ? Qb.color2 = Lb.color2.hrb() : Qb.color2 = Lb.color1.hrb(), bb.colorGradients.push(Qb)
+             px.color2 ? gx.color2 = px.color2.dbx() : gx.color2 = px.color1.dbx(), xx.colorGradients.push(gx)
```

#### 376. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4091` → after: `L4091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4091) · [Before (L4091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4091)

```diff
-               color: Lb.color.hrb()
+               color: px.color.dbx()
```

#### 377. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4217` → after: `L4217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4217) · [Before (L4217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4217)

```diff
-         if ((0, Ob.c)(Hb.createEffectForParticles) && null != this.customShader) {
+         if ((0, Qx.d)(Ux.createEffectForParticles) && null != this.customShader) {
```

#### 378. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4221` → after: `L4221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4221) · [Before (L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4221)

```diff
-           Yb[0] ? Yb[0].effect = Lb : this.setCustomEffect(Lb, 0)
+           Zx[0] ? Zx[0].effect = px : this.setCustomEffect(px, 0)
```

#### 379. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4234` → after: `L4234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4234) · [Before (L4234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4234)

```diff
-   57271: (bb, Lb, Qb) => {
+   57073: (xx, px, gx) => {
```

#### 380. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4239-L4253` → after: `L4239-L4253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4239-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4239-L4253) · [Before (L4239-L4253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4239-L4253)

```diff
-     var Yb = Qb(44185),
-       Vb = Qb(44189),
-       Hb = Qb(44202),
-       Sb = Qb(40620),
-       rb = Qb(44473),
-       fb = Qb(44542),
-       mb = Qb(57216),
-       Ab = Qb(45270),
-       Fb = Qb(44275),
-       wb = Qb(40674),
-       Xb = Qb(44568),
-       Gb = Qb(44547),
-       Tb = Qb(44534),
-       kb = Qb(44526);
-     class ib extends rb.d {
+     var Zx = gx(44117),
+       Px = gx(44122),
+       Ux = gx(44143),
+       bx = gx(40660),
+       Fx = gx(44389),
+       fx = gx(44447),
+       zx = gx(57021),
+       kx = gx(45242),
+       sx = gx(44206),
+       ax = gx(40711),
+       wx = gx(44478),
+       Nx = gx(44455),
+       lx = gx(44437),
+       Ix = gx(44430);
+     class cx extends Fx.c {
```

#### 381. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4261` → after: `L4261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4261) · [Before (L4261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4261)

```diff
-         case mb.c.TEXTURETYPE_HALF_FLOAT:
+         case zx.e.TEXTURETYPE_HALF_FLOAT:
```

#### 382. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4263` → after: `L4263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4263) · [Before (L4263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4263)

```diff
-         case mb.c.TEXTURETYPE_FLOAT:
+         case zx.e.TEXTURETYPE_FLOAT:
```

#### 383. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4304` → after: `L4304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4304) · [Before (L4304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4304)

```diff
-           super(bb, Lb, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Yb.l)(this, ob, 1), this.turbidity = ((0, Yb.l)(this, jb), (0, Yb.l)(this, Ib, 10)), this.rayleigh = ((0, Yb.l)(this, Eb), (0, Yb.l)(this, Ob, 2)), this.mieCoeff … [truncated]
+           super(xx, px, void 0, arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), this.luminance = (0, Zx.l)(this, Xx, 1), this.turbidity = ((0, Zx.l)(this, yx), (0, Zx.l)(this, Dx, 10)), this.rayleigh = ((0, Zx.l)(this, Jx), (0, Zx.l)(this, Qx, 2)), this.mieCoeff … [truncated]
```

#### 384. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4320` → after: `L4320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4320) · [Before (L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4320)

```diff
-             Hb = this.N_();
+             Ux = this.pG();
```

#### 385. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4322` → after: `L4322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4322) · [Before (L4322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4322)

```diff
-           if ((0, kb.fb)(Lb, Hb, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Vb, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, kb.W)(Lb, Vb, !0, !1), Vb.IMAGEPROCESSINGPOSTPROCESS !== Hb.imageProcessingConfiguration.applyByPostProcess && Vb.mar … [truncated]
+           if ((0, Ix.bb)(px, Ux, this._useLogarithmicDepth, this.pointsCloud, this.fogEnabled, !1, Px, void 0, void 0, void 0, this._isVertexOutputInvariant), (0, Ix.T)(px, Px, !0, !1), Px.IMAGEPROCESSINGPOSTPROCESS !== Ux.imageProcessingConfiguration.applyByPostProcess && Px.mar … [truncated]
```

#### 386. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4324` → after: `L4324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4324) · [Before (L4324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4324)

```diff
-             const Lb = new Gb.b;
+             const px = new Nx.c;
```

#### 387. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4326-L4327` → after: `L4326-L4327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4326-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4326-L4327) · [Before (L4326-L4327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4326-L4327)

```diff
-             const Yb = [Ab.h.PositionKind];
-             Vb.VERTEXCOLOR && Yb.push(Ab.h.ColorKind);
+             const Zx = [kx.g.PositionKind];
+             Px.VERTEXCOLOR && Zx.push(kx.g.ColorKind);
```

#### 388. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4330` → after: `L4330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4330) · [Before (L4330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4330)

```diff
-             (0, Tb.b)(rb);
+             (0, lx.d)(Fx);
```

#### 389. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4332` → after: `L4332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4332) · [Before (L4332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4332)

```diff
-             Qb.setEffect(Hb.MG().createEffect(Sb, {
+             gx.setEffect(Ux.uN().createEffect(bx, {
```

#### 390. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4343` → after: `L4343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4343) · [Before (L4343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4343)

```diff
-             }, Hb.MG()), Vb, this._materialContext)
+             }, Ux.uN()), Px, this._materialContext)
```

#### 391. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4348` → after: `L4348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4348) · [Before (L4348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4348)

```diff
-           const Yb = this.N_(),
+           const Zx = this.pG(),
```

#### 392. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4353` → after: `L4353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4353) · [Before (L4353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4353)

```diff
-           this._activeEffect = Hb, this.bindOnlyWorldMatrix(bb), this._activeEffect.setMatrix("viewProjection", Yb.getTransformMatrix()), this._mustRebind(Yb, Hb, Qb) && ((0, Tb.e)(Hb, this, Yb), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
+           this._activeEffect = Ux, this.bindOnlyWorldMatrix(xx), this._activeEffect.setMatrix("viewProjection", Zx.getTransformMatrix()), this._mustRebind(Zx, Ux, gx) && ((0, lx.f)(Ux, this, Zx), this.pointsCloud && this._activeEffect.setFloat("pointSize", this.pointSize), this._ … [truncated]
```

#### 393. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4357` → after: `L4357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4357) · [Before (L4357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4357)

```diff
-             this._cameraPosition.x = bb.m[12], this._cameraPosition.y = bb.m[13], this._cameraPosition.z = bb.m[14], this._activeEffect.setVector3("cameraPosition", Sb.TmpVectors.jG[0].qD(this._cameraPosition).EAb(Yb.floatingOriginOffset))
+             this._cameraPosition.x = xx.m[12], this._cameraPosition.y = xx.m[13], this._cameraPosition.z = xx.m[14], this._activeEffect.setVector3("cameraPosition", bx.TmpVectors.rN[0].iJ(this._cameraPosition).wzx(Zx.floatingOriginOffset))
```

#### 394. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4360` → after: `L4360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4360) · [Before (L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4360)

```diff
-             const bb = Yb.MG()._currentRenderTarget;
+             const xx = Zx.uN()._currentRenderTarget;
```

#### 395. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4366` → after: `L4366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4366) · [Before (L4366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4366)

```diff
-             this.sunPosition.x = this.distance * Math.cos(Lb) * Math.cos(bb), this.sunPosition.y = this.distance * Math.sin(-bb), this.sunPosition.z = this.distance * Math.sin(Lb) * Math.cos(bb), Sb.Quaternion.FromUnitVectorsToRef(Sb.jG.UpReadOnly, this.up, this._skyOrientation), … [truncated]
+             this.sunPosition.x = this.distance * Math.cos(px) * Math.cos(xx), this.sunPosition.y = this.distance * Math.sin(-xx), this.sunPosition.z = this.distance * Math.sin(px) * Math.cos(xx), bx.Quaternion.FromUnitVectorsToRef(bx.rN.UpReadOnly, this.up, this._skyOrientation), … [truncated]
```

#### 396. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4377` → after: `L4377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4377) · [Before (L4377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4377)

```diff
-           return Hb.b.Clone((() => new bb(Lb, this.N_())), this)
+           return Ux.e.Clone((() => new xx(px, this.pG())), this)
```

#### 397. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4387` → after: `L4387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4387) · [Before (L4387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4387)

```diff
-           return Hb.b.Parse((() => new bb(Lb.name, Qb)), Lb, Qb, Yb)
+           return Ux.e.Parse((() => new xx(px.name, gx)), px, gx, Zx)
```

#### 398. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4391` → after: `L4391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4391) · [Before (L4391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4391)

```diff
-         Lb = [(0, Vb.E)()], rb = [(0, Vb.E)()], mb = [(0, Vb.E)()], wb = [(0, Vb.E)()], lb = [(0, Vb.E)()], Nb = [(0, Vb.E)()], sb = [(0, Vb.E)()], xb = [(0, Vb.E)()], zb = [(0, Vb.A)()], Pb = [(0, Vb.E)()], gb = [(0, Vb.A)()], Jb = [(0, Vb.A)()], eb = [(0, Vb.E)()], Kb = [(0, Vb … [truncated]
+         px = [(0, Px.L)()], Fx = [(0, Px.L)()], zx = [(0, Px.L)()], ax = [(0, Px.L)()], dx = [(0, Px.L)()], Yx = [(0, Px.L)()], qx = [(0, Px.L)()], hx = [(0, Px.L)()], nx = [(0, Px.H)()], ox = [(0, Px.L)()], Lx = [(0, Px.H)()], Tx = [(0, Px.H)()], Cx = [(0, Px.L)()], Hx = [(0, Px … [truncated]
```

#### 399. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4404` → after: `L4404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4404) · [Before (L4404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4404)

```diff
-         }, ob, jb), (0, Yb.i)(null, null, rb, {
+         }, Xx, yx), (0, Zx.h)(null, null, Fx, {
```

#### 400. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4417` → after: `L4417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4417) · [Before (L4417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4417)

```diff
-         }, Ib, Eb), (0, Yb.i)(null, null, mb, {
+         }, Dx, Jx), (0, Zx.h)(null, null, zx, {
```

#### 401. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4430` → after: `L4430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4430) · [Before (L4430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4430)

```diff
-         }, Ob, Bb), (0, Yb.i)(null, null, wb, {
+         }, Qx, Kx), (0, Zx.h)(null, null, ax, {
```

#### 402. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4443` → after: `L4443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4443) · [Before (L4443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4443)

```diff
-         }, hb, tb), (0, Yb.i)(null, null, lb, {
+         }, Wx, tx), (0, Zx.h)(null, null, dx, {
```

#### 403. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4456` → after: `L4456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4456) · [Before (L4456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4456)

```diff
-         }, Cb, qb), (0, Yb.i)(null, null, Nb, {
+         }, Ox, Vx), (0, Zx.h)(null, null, Yx, {
```

#### 404. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4469` → after: `L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4469) · [Before (L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4469)

```diff
-         }, ub, cb), (0, Yb.i)(null, null, sb, {
+         }, Mx, Gx), (0, Zx.h)(null, null, qx, {
```

#### 405. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4482` → after: `L4482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4482) · [Before (L4482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4482)

```diff
-         }, yb, Wb), (0, Yb.i)(null, null, xb, {
+         }, Sx, ux), (0, Zx.h)(null, null, hx, {
```

#### 406. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4495` → after: `L4495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4495) · [Before (L4495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4495)

```diff
-         }, Db, Ub), (0, Yb.i)(null, null, zb, {
+         }, ix, rx), (0, Zx.h)(null, null, nx, {
```

#### 407. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4508` → after: `L4508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4508) · [Before (L4508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4508)

```diff
-         }, Zb, nb), (0, Yb.i)(null, null, Pb, {
+         }, mx, Ex), (0, Zx.h)(null, null, ox, {
```

#### 408. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4521` → after: `L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4521) · [Before (L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4521)

```diff
-         }, vb, Rb), (0, Yb.i)(null, null, gb, {
+         }, jx, Rx), (0, Zx.h)(null, null, Lx, {
```

#### 409. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4534` → after: `L4534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4534) · [Before (L4534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4534)

```diff
-         }, db, bL), (0, Yb.i)(null, null, Jb, {
+         }, Ax, xp), (0, Zx.h)(null, null, Tx, {
```

#### 410. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4547` → after: `L4547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4547) · [Before (L4547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4547)

```diff
-         }, LL, QL), (0, Yb.i)(null, null, eb, {
+         }, pp, gp), (0, Zx.h)(null, null, Cx, {
```

#### 411. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4560` → after: `L4560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4560) · [Before (L4560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4560)

```diff
-         }, YL, VL), (0, Yb.i)(null, null, Kb, {
+         }, Zp, Pp), (0, Zx.h)(null, null, Hx, {
```

#### 412. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4573` → after: `L4573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4573) · [Before (L4573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4573)

```diff
-         }, HL, SL), (0, Yb.i)(null, null, pb, {
+         }, Up, bp), (0, Zx.h)(null, null, Bx, {
```

#### 413. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4592` → after: `L4592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4592) · [Before (L4592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4592)

```diff
-       })(), bb._ShaderLoader = new Xb.d((() => [Qb.e(690).then((() => Qb(68117))), Qb.e(683).then((() => Qb(68121)))]), (() => [Qb.e(707).then((() => Qb(68128))), Qb.e(701).then((() => Qb(68136)))])), bb
+       })(), xx._ShaderLoader = new wx.c((() => [gx.e(690).then((() => gx(67680))), gx.e(683).then((() => gx(67682)))]), (() => [gx.e(707).then((() => gx(67689))), gx.e(701).then((() => gx(67693)))])), xx
```

#### 414. `bundles/bloxd.io/chunks/js/310.js` (Changed code · before: `L4594` → after: `L4594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7dR4594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-16c66b4a91e3d568e5e641877a33f0e5880292a78aac56d253681627ac607b7d) · [After (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/310.js#L4594) · [Before (L4594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/310.js#L4594)

```diff
-     (0, wb.e)("BABYLON.SkyMaterial", lb)
+     (0, ax.f)("BABYLON.SkyMaterial", dx)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/311.js` (c6caxy.bad429cd → 0b7cto.2022fe5f)

- **File**: `bundles/bloxd.io/chunks/js/311.js` (28 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab)

#### 1. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L4)

```diff
-   45192: (bb, Lb, Qb) => {
+   45170: (xx, px, gx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L7-L8` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L7-L8) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L7-L8)

```diff
-       f: () => Ab,
-       j: () => mb
+       g: () => kx,
+       h: () => zx
```

#### 3. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L11` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L10-L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L10-L11)

```diff
-     var Yb, Vb = Qb(40659),
-       Hb = Qb(40628);
+     var Zx, Px = gx(40700),
+       Ux = gx(40666);
```

#### 4. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L67` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L67) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L67)

```diff
-         this.centerPoint = new Hb.i((Vb * (Lb.y - Qb.y) - Sb * (bb.y - Lb.y)) / fb, ((bb.x - Lb.x) * Sb - (Lb.x - Qb.x) * Vb) / fb), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = rb.BetweenTwoPoints(this.centerPoint, this.startPoint);
+         this.centerPoint = new Ux.m((Px * (px.y - gx.y) - bx * (xx.y - px.y)) / fx, ((xx.x - px.x) * bx - (px.x - gx.x) * Px) / fx), this.radius = this.centerPoint.subtract(this.startPoint).length(), this.startAngle = Fx.BetweenTwoPoints(this.centerPoint, this.startPoint);
```

#### 5. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L71` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L71) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L71)

```diff
-         Ab - mb > 180 && (Ab -= 360), Ab - mb < -180 && (Ab += 360), Fb - Ab > 180 && (Fb -= 360), Fb - Ab < -180 && (Fb += 360), this.orientation = Ab - mb < 0 ? 0 : 1, this.angle = rb.FromDegrees(0 === this.orientation ? mb - Fb : Fb - mb)
+         kx - zx > 180 && (kx -= 360), kx - zx < -180 && (kx += 360), sx - kx > 180 && (sx -= 360), sx - kx < -180 && (sx += 360), this.orientation = kx - zx < 0 ? 0 : 1, this.angle = Fx.FromDegrees(0 === this.orientation ? zx - sx : sx - zx)
```

#### 6. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L76)

```diff
-         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Hb.i(bb, Lb))
+         this._points = new Array, this._length = 0, this.closed = !1, this._points.push(new Ux.m(xx, px))
```

#### 7. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L80)

```diff
-         const Qb = new Hb.i(bb, Lb),
+         const gx = new Ux.m(xx, px),
```

#### 8. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L88-L89` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L88-L89) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L88-L89)

```diff
-           rb = new Hb.i(bb, Lb),
-           mb = new Hb.i(Qb, Yb),
+           Fx = new Ux.m(xx, px),
+           zx = new Ux.m(gx, Zx),
```

#### 9. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L172` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L172) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L172)

```diff
-         if (bb < 0 || bb > 1) return Hb.i.Zero();
+         if (xx < 0 || xx > 1) return Ux.m.Zero();
```

#### 10. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L183` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L183) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L183)

```diff
-             return new Hb.i(Vb.x + bb.x * Yb, Vb.y + bb.y * Yb)
+             return new Ux.m(Px.x + xx.x * Zx, Px.y + xx.y * Zx)
```

#### 11. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L187` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L187) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L187)

```diff
-         return Hb.i.Zero()
+         return Ux.m.Zero()
```

#### 12. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L195` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L195) · [Before (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L195)

```diff
-         Yb = Yb > 2 ? Yb : 3;
+         Zx = Zx > 2 ? Zx : 3;
```

#### 13. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L198` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L198) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L198)

```diff
-         for (let rb = 0; rb <= Yb; rb++) Vb.push(new Hb.l(Sb(rb / Yb, bb.x, Lb.x, Qb.x), Sb(rb / Yb, bb.y, Lb.y, Qb.y), Sb(rb / Yb, bb.z, Lb.z, Qb.z)));
+         for (let Fx = 0; Fx <= Zx; Fx++) Px.push(new Ux.o(bx(Fx / Zx, xx.x, px.x, gx.x), bx(Fx / Zx, xx.y, px.y, gx.y), bx(Fx / Zx, xx.z, px.z, gx.z)));
```

#### 14. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L202` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L202) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L202)

```diff
-         Vb = Vb > 3 ? Vb : 4;
+         Px = Px > 3 ? Px : 4;
```

#### 15. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L205` → after: `L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L205) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L205)

```diff
-         for (let fb = 0; fb <= Vb; fb++) Sb.push(new Hb.l(rb(fb / Vb, bb.x, Lb.x, Qb.x, Yb.x), rb(fb / Vb, bb.y, Lb.y, Qb.y, Yb.y), rb(fb / Vb, bb.z, Lb.z, Qb.z, Yb.z)));
+         for (let fx = 0; fx <= Px; fx++) bx.push(new Ux.o(Fx(fx / Px, xx.x, px.x, gx.x, Zx.x), Fx(fx / Px, xx.y, px.y, gx.y, Zx.y), Fx(fx / Px, xx.z, px.z, gx.z, Zx.z)));
```

#### 16. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L211)

```diff
-         for (let fb = 0; fb <= Vb; fb++) Sb.push(Hb.l.Hermite(bb, Lb, Qb, Yb, fb * rb));
+         for (let fx = 0; fx <= Px; fx++) bx.push(Ux.o.Hermite(xx, px, gx, Zx, fx * Fx));
```

#### 17. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L222` → after: `L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L222) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L222)

```diff
-             for (let fb = 0; fb < Lb; fb++) Yb.push(Hb.l.CatmullRom(bb[rb % Qb], bb[(rb + 1) % Qb], bb[(rb + 2) % Qb], bb[(rb + 3) % Qb], Sb)), Sb += Vb
+             for (let fx = 0; fx < px; fx++) Zx.push(Ux.o.CatmullRom(xx[Fx % gx], xx[(Fx + 1) % gx], xx[(Fx + 2) % gx], xx[(Fx + 3) % gx], bx)), bx += Px
```

#### 18. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L231-L233` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L231-L233) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L231-L233)

```diff
-             for (let bb = 0; bb < Lb; bb++) Yb.push(Hb.l.CatmullRom(Qb[rb], Qb[rb + 1], Qb[rb + 2], Qb[rb + 3], Sb)), Sb += Vb
-           }
-           rb--, Yb.push(Hb.l.CatmullRom(Qb[rb], Qb[rb + 1], Qb[rb + 2], Qb[rb + 3], Sb))
+             for (let xx = 0; xx < px; xx++) Zx.push(Ux.o.CatmullRom(gx[Fx], gx[Fx + 1], gx[Fx + 2], gx[Fx + 3], bx)), bx += Px
+           }
+           Fx--, Zx.push(Ux.o.CatmullRom(gx[Fx], gx[Fx + 1], gx[Fx + 2], gx[Fx + 3], bx))
```

#### 19. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L245)

```diff
-           wb = Hb.l.Cross(fb, mb),
+           ax = Ux.o.Cross(fx, zx),
```

#### 20. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L253-L255` → after: `L253-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L253-L255) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L253-L255)

```diff
-           lb = -.5 * Tb * Hb.l.Dot(fb, Fb) / ib,
-           Nb = -.5 * kb * Hb.l.Dot(fb, mb) / ib,
-           sb = -.5 * Gb * Hb.l.Dot(mb, Fb) / ib,
+           dx = -.5 * lx * Ux.o.Dot(fx, sx) / cx,
+           Yx = -.5 * Ix * Ux.o.Dot(fx, zx) / cx,
+           qx = -.5 * Nx * Ux.o.Dot(zx, sx) / cx,
```

#### 21. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L258)

```diff
-           Pb = Hb.l.Cross(wb, zb).normalize();
+           ox = Ux.o.Cross(ax, nx).normalize();
```

#### 22. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L296)

```diff
-   42357: (bb, Lb, Qb) => {
+   42396: (xx, px, gx) => {
```

#### 23. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L300` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L300) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L300)

```diff
-     var Yb = Qb(42366);
+     var Zx = gx(42401);
```

#### 24. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L333` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L333) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L333)

```diff
-             Yb.d.Warn(fb.message)
+             Zx.c.Warn(fx.message)
```

#### 25. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L339` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L339) · [Before (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L339)

```diff
-   42366: (bb, Lb, Qb) => {
+   42401: (xx, px, gx) => {
```

#### 26. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L341` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L341) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L341)

```diff
-       d: () => Yb
+       c: () => Zx
```

#### 27. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L362)

```diff
-         const Lb = bb => bb < 10 ? "0" + bb : "" + bb,
+         const px = xx => xx < 10 ? "0" + xx : "" + xx,
```

#### 28. `bundles/bloxd.io/chunks/js/311.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30abR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-c2be26a6a556fdc94ad595edbbceed8b7940321b2fac1266a0ecff1b898a30ab) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/311.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/311.js#L377)

```diff
-         const fb = `<div style='color:${Sb.color}'>${Hb}</div><br>`;
+         const fx = `<div style='color:${bx.color}'>${Ux}</div><br>`;
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/312.js` (c6caxy.bad429cd → 0b7cto.2022fe5f)

- **File**: `bundles/bloxd.io/chunks/js/312.js` (164 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986)

#### 1. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L36` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L4) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L4-L36)

```diff
-   42485: (bb, Lb, Qb) => {
-     var Yb = {
-       "./cape_cow_cream.png": 30143,
-       "./cape_cow_normal.png": 30148,
-       "./cape_creator_level1.png": 30154,
-       "./cape_creator_level2.png": 30156,
-       "./cape_creator_level3.png": 30162,
-       "./cape_gift.png": 30169,
-       "./cape_none.png": 30171,
-       "./cape_pig.png": 30180,
-       "./cape_sheep.png": 30185,
-       "./cape_super.png": 30190,
-       "./cape_super_inverted.png": 30199,
-       "./cape_youtuber.png": 30202
-     };
- 
- ... (17 more removed lines; see GitHub link above)
+   42889: (xx, px, gx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L67` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L35) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L67)

```diff
-   42845: (bb, Lb, Qb) => {
+   42881: (xx, px, gx) => {
```

#### 3. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L69-L70` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L37-L38) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L69-L70)

```diff
-       d: () => Vb,
-       g: () => Yb
+       e: () => Px,
+       f: () => Zx
```

#### 4. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L228` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L196) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L228)

```diff
-   42837: (bb, Lb, Qb) => {
+   42876: (xx, px, gx) => {
```

#### 5. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L232-L233` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L199-L201) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L232-L233)

```diff
-       h: () => fb,
-       l: () => Fb
+       g: () => zx,
+       k: () => fx,
+       o: () => sx
```

#### 6. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L235-L237` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L203-L205) · [Before (L235-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L235-L237)

```diff
-     var Yb = Qb(134),
-       Vb = Qb(2891),
-       Hb = Qb(42845);
+     var Zx = gx(142),
+       Px = gx(2935),
+       Ux = gx(42881);
```

#### 7. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L249` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L217) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L249)

```diff
-         }, this.Xk = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+         }, this.TI = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
```

#### 8. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L259` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L227) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L259)

```diff
-           Xk: rb,
+           TI: Fx,
```

#### 9. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L284` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L252) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L284)

```diff
-         return this.started ? Sb.yaw += ((ab = ib - Sb.yaw) - 2 * Math.PI * Math.round(ab / (2 * Math.PI))) * Math.min(8 * Hb, 1) : Sb.yaw = ib, this.started = !0, Sb.seated = "perched" === wb && this.perchLocked, Sb.clip = null === (Lb = Vb.clips) || void 0 === Lb ? void 0 : Lb[ … [truncated]
+         return this.started ? bx.yaw += ((vx = cx - bx.yaw) - 2 * Math.PI * Math.round(vx / (2 * Math.PI))) * Math.min(8 * Ux, 1) : bx.yaw = cx, this.started = !0, bx.seated = "perched" === ax && this.perchLocked, bx.clip = null === (px = Px.clips) || void 0 === px ? void 0 : px[ … [truncated]
```

#### 10. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L317` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L285) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L317)

```diff
-       let Qb = Hb.g;
+       let gx = Ux.f;
```

#### 11. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L321-L322` → after: `L289-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L289-L290) · [Before (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L321-L322)

```diff
-         const fb = (0, Yb.b)(Hb.d[rb], Sb);
-         void 0 !== fb && fb > Qb && !Ab((0, Yb.b)(Vb.e[rb], Sb), Lb) && (Qb = fb)
+         const fx = (0, Zx.d)(Ux.e[Fx], bx);
+         void 0 !== fx && fx > gx && !kx((0, Zx.d)(Px.i[Fx], bx), px) && (gx = fx)
```

#### 12. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L324` → after: `L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L292) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L324)

```diff
-       return (Qb - Hb.g) / 64
+       return (gx - Ux.f) / 64
```

#### 13. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L329` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L297) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L329)

```diff
-       const Yb = null !== (Qb = null === bb || void 0 === bb ? void 0 : bb.attachments) && void 0 !== Qb ? Qb : [];
+       const Zx = null !== (gx = null === xx || void 0 === xx ? void 0 : xx.attachments) && void 0 !== gx ? gx : [];
```

#### 14. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L341` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L309) · [Before (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L341)

```diff
-   42545: (bb, Lb, Qb) => {
+   42593: (xx, px, gx) => {
```

#### 15. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L343` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L311) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L343)

```diff
-       c: () => Sb
+       b: () => bx
```

#### 16. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L345` → after: `L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L313) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L345)

```diff
-     var Yb = Qb(453),
+     var Zx = gx(505),
```

#### 17. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L351` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L319) · [Before (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L351)

```diff
-       Vb().set(Hb, Sb[0], Sb[1], 0), Vb().Qk(Hb, Hb, Vb().ZERO, bb.TF + bb.rk[2] + fb[2]), Vb().bk(Hb, Hb, Vb().ZERO, Qb + bb.rk[0] + fb[0]), Vb().Lk(Hb, Hb, Vb().ZERO, Lb + bb.rk[1] + fb[1]), Vb().add(rb, rb, Hb)
+       Px().set(Ux, bx[0], bx[1], 0), Px().wI(Ux, Ux, Px().ZERO, xx.ws + xx.YI[2] + fx[2]), Px().sI(Ux, Ux, Px().ZERO, gx + xx.YI[0] + fx[0]), Px().aI(Ux, Ux, Px().ZERO, px + xx.YI[1] + fx[1]), Px().add(Fx, Fx, Ux)
```

#### 18. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L354` → after: `L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L322) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L354)

```diff
-   42829: (bb, Lb, Qb) => {
+   42864: (xx, px, gx) => {
```

#### 19. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L356` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L324) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L356)

```diff
-       c: () => Hb
+       b: () => Ux
```

#### 20. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L358-L359` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L326-L327) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L358-L359)

```diff
-     var Yb = Qb(40620),
-       Vb = Qb(41460);
+     var Zx = gx(40660),
+       Px = gx(41486);
```

#### 21. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L364-L366` → after: `L332-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L332-L334) · [Before (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L364-L366)

```diff
-       const Hb = null !== (Qb = Lb.gravity) && void 0 !== Qb ? Qb : [0, 0, 0];
-       bb.gravity = new Yb.jG(Hb[0], Hb[1], Hb[2]);
-       for (const Yb of Lb.colorGradients) bb.addColorGradient(Yb.timeFraction, (0, Vb.j)(Yb.minColor), Yb.maxColor ? (0, Vb.j)(Yb.maxColor) : void 0)
+       const Ux = null !== (gx = px.gravity) && void 0 !== gx ? gx : [0, 0, 0];
+       xx.gravity = new Zx.rN(Ux[0], Ux[1], Ux[2]);
+       for (const Zx of px.colorGradients) xx.addColorGradient(Zx.timeFraction, (0, Px.i)(Zx.minColor), Zx.maxColor ? (0, Px.i)(Zx.maxColor) : void 0)
```

#### 22. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L369` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L337) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L369)

```diff
-   42404: (bb, Lb, Qb) => {
+   42469: (xx, px, gx) => {
```

#### 23. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L371` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L339) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L371)

```diff
-       d: () => Nb,
+       e: () => Yx,
```

#### 24. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L373` → after: `L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L341) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L373)

```diff
-       j: () => xb,
+       i: () => hx,
```

#### 25. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L375-L376` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L343-L344) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L375-L376)

```diff
-       n: () => Jb,
-       o: () => lb
+       o: () => Tx,
+       q: () => dx
```

#### 26. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L378-L392` → after: `L346-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L346-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L346-L360) · [Before (L378-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L378-L392)

```diff
-     var Yb = Qb(430),
-       Vb = Qb(42424),
-       Hb = Qb(4832),
-       Sb = Qb(4839),
-       rb = Qb(42411),
-       fb = Qb(42419),
-       mb = Qb(23),
-       Ab = Qb(116),
-       Fb = Qb(4991),
-       wb = Qb(111),
-       Xb = Qb(802),
-       Gb = Qb(40),
-       Tb = Qb(1005),
-       kb = Qb(5622),
-       ib = Qb(789);
+     var Zx = gx(475),
+       Px = gx(42478),
+       Ux = gx(4856),
+       bx = gx(4862),
+       Fx = gx(42472),
+       fx = gx(42475),
+       zx = gx(24),
+       kx = gx(127),
+       sx = gx(5004),
+       ax = gx(110),
+       wx = gx(819),
+       Nx = gx(47),
+       lx = gx(1012),
+       Ix = gx(5621),
+       cx = gx(808);
```

#### 27. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L400` → after: `L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L368) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L400)

```diff
-       const Qb = null !== (Lb = Ab.currentUrl.getSearchParam(bb)) && void 0 !== Lb ? Lb : Gb.j.getItem(bb);
+       const gx = null !== (px = kx.currentUrl.getSearchParam(xx)) && void 0 !== px ? px : Nx.e.getItem(xx);
```

#### 28. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L404-L405` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L372-L373) · [Before (L404-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L404-L405)

```diff
-       (0, Hb.D)(null);
-       const Qb = (0, Sb.k)((0, Sb.g)(Lb.useWebGpu, !0));
+       (0, Ux.B)(null);
+       const gx = (0, bx.o)((0, bx.n)(px.useWebGpu, !0));
```

#### 29. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L407-L408` → after: `L375-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L375-L376) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L407-L408)

```diff
-       const rb = (0, Sb.d)(Qb.source);
-       null !== rb && console.info(`Renderer: ${Qb.requested} from ${rb}`), null !== Qb.fallbackReason && console.warn(`Renderer: ${Qb.fallbackReason}`);
+       const Fx = (0, bx.g)(gx.source);
+       null !== Fx && console.info(`Renderer: ${gx.requested} from ${Fx}`), null !== gx.fallbackReason && console.warn(`Renderer: ${gx.fallbackReason}`);
```

#### 30. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L414-L417` → after: `L382-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L382-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L382-L385) · [Before (L414-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L414-L417)

```diff
-           if (Qb && !0 !== Gb.j.getItem(Yb.qc)) {
-             if (!0 === Gb.j.getItem(ib.S)) return (0, wb.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), ib.h;
-             if (!Lb.packForcesWebGpu && !0 === Gb.j.getItem(ib.H)) return (0, wb.setWebGpuFallbackReason)(ib.c), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), ib.d;
-             if (await (0, Tb.l)(), (0, Tb.f)()) return (0, wb.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), Tb.c
+           if (gx && !0 !== Nx.e.getItem(Zx.ic)) {
+             if (!0 === Nx.e.getItem(cx.Q)) return (0, ax.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), cx.i;
+             if (!px.packForcesWebGpu && !0 === Nx.e.getItem(cx.J)) return (0, ax.setWebGpuFallbackReason)(cx.d), console.info("The WebGPU adapter is a ChromeOS Intel gen-11 GPU, whose WebGPU can flash, rendering with WebGL."), cx.f;
+             if (await (0, lx.q)(), (0, lx.e)()) return (0, ax.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), lx.d
```

#### 31. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L423` → after: `L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L391) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L423)

```diff
-             } = await (0, Hb.q)(Sb).load();
+             } = await (0, Ux.p)(bx).load();
```

#### 32. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L425-L427` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L393-L395) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L425-L427)

```diff
-             const Yb = mb.c.antiAliasingOnWebGpuAdapter((0, Xb.j)()),
-               Vb = (0, fb.d)(bb),
-               rb = (0, fb.b)(Vb, {
+             const Zx = zx.e.antiAliasingOnWebGpuAdapter((0, wx.m)()),
+               Px = (0, fx.h)(xx),
+               Fx = (0, fx.d)(Px, {
```

#### 33. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L431` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L399) · [Before (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L431)

```diff
-               K4: Yb,
+               yV: Zx,
```

#### 34. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L437` → after: `L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L405) · [Before (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L437)

```diff
-             const bb = (0, Vb.c)(kb);
+             const xx = (0, Px.e)(Ix);
```

#### 35. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L440` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L408) · [Before (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L440)

```diff
-             return "string" === typeof Lb ? (console.warn(`Lite could not start, falling back to WebGL: ${String(kb)}`), Lb) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", kb), "it failed to start (see the console)")
+             return "string" === typeof px ? (console.warn(`Lite could not start, falling back to WebGL: ${String(Ix)}`), px) : (console.error("Failed to initialise the Lite renderer, falling back to WebGL.", Ix), "it failed to start (see the console)")
```

#### 36. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L443` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L411) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L443)

```diff
-         if ("lite" === Qb.choice && Gb.j.setItem(ib.x, "string" === typeof rb), "string" !== typeof rb) return mb.c.followGameGpu((0, Xb.j)(), rb.sampleCount > 1), (0, wb.setWebGpuFallbackReason)("none"), (0, Sb.n)(Qb), (0, Hb.D)(rb), {
+         if ("lite" === gx.choice && Nx.e.setItem(cx.B, "string" === typeof Fx), "string" !== typeof Fx) return zx.e.followGameGpu((0, wx.m)(), Fx.sampleCount > 1), (0, ax.setWebGpuFallbackReason)("none"), (0, bx.r)(gx), (0, Ux.B)(Fx), {
```

#### 37. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L446` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L414) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L446)

```diff
-         Ab = (0, Sb.b)(Qb.choice, [rb]), bb.replaceWith(bb.cloneNode(!1))
+         kx = (0, bx.c)(gx.choice, [Fx]), xx.replaceWith(xx.cloneNode(!1))
```

#### 38. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L448` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L416) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L448)

```diff
-       return (0, Sb.n)({
+       return (0, bx.r)({
```

#### 39. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L452` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L420) · [Before (L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L452)

```diff
-       }), mb.c.followGameGpu(null), {
+       }), zx.e.followGameGpu(null), {
```

#### 40. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L458` → after: `L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L426) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L458)

```diff
-       return Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57184)))
+       return Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(56978)))
```

#### 41. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L464` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L432) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L464)

```diff
-       Promise.all([Qb.e(322), Qb.e(664)]).then((() => Qb(57264))).then((bb => {
+       Promise.all([gx.e(322), gx.e(664)]).then((() => gx(57065))).then((xx => {
```

#### 42. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L467` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L435) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L467)

```diff
-       const [bb, Lb] = await Promise.all([sb(), Promise.all([Qb.e(322), Qb.e(323), Qb.e(320), Qb.e(330), Qb.e(324), Qb.e(329), Qb.e(327), Qb.e(319), Qb.e(332), Qb.e(348), Qb.e(331), Qb.e(325), Qb.e(326), Qb.e(310), Qb.e(0)]).then((() => Qb(57271))), Promise.all([Qb.e(322), Qb.e(3 … [truncated]
+       const [xx, px] = await Promise.all([qx(), Promise.all([gx.e(322), gx.e(323), gx.e(320), gx.e(330), gx.e(324), gx.e(329), gx.e(327), gx.e(319), gx.e(332), gx.e(348), gx.e(331), gx.e(325), gx.e(326), gx.e(310), gx.e(0)]).then((() => gx(57073))), Promise.all([gx.e(322), gx.e(3 … [truncated]
```

#### 43. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L472` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L440) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L472)

```diff
-       return "lite" === (0, Sb.k)((0, Sb.g)(bb, !1)).choice && (0, wb.getWebGpuSupported)() && !Gb.j.getItem(ib.x)
+       return "lite" === (0, bx.o)((0, bx.n)(xx, !1)).choice && (0, ax.getWebGpuSupported)() && !Nx.e.getItem(cx.B)
```

#### 44. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L482-L483` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L450-L451) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L482-L483)

```diff
-       (0, kb.g)((() => {
-         Pb(bb) ? (0, Hb.n)().load().catch((bb => {
+       (0, Ix.d)((() => {
+         ox(xx) ? (0, Ux.l)().load().catch((xx => {
```

#### 45. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L489` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L457) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L489)

```diff
-   42419: (bb, Lb, Qb) => {
+   42475: (xx, px, gx) => {
```

#### 46. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L491-L492` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L459-L460) · [Before (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L491-L492)

```diff
-       b: () => rb,
-       d: () => Sb
+       d: () => Fx,
+       h: () => bx
```

#### 47. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L494-L496` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L462-L464) · [Before (L494-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L494-L496)

```diff
-     var Yb = Qb(23),
-       Vb = Qb(36726),
-       Hb = Qb(4991);
+     var Zx = gx(24),
+       Px = gx(36855),
+       Ux = gx(5004);
```

#### 48. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L500` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L468) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L500)

```diff
-       return null !== (Lb = bb.parentElement) && void 0 !== Lb ? Lb : bb
+       return null !== (px = xx.parentElement) && void 0 !== px ? px : xx
```

#### 49. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L504-L505` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L472-L473) · [Before (L504-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L504-L505)

```diff
-       if (bb.clientWidth <= 0 || bb.clientHeight <= 0 || Vb.b.isHeld()) return null;
-       const Qb = (0, Hb.l)(),
+       if (xx.clientWidth <= 0 || xx.clientHeight <= 0 || Px.d.isHeld()) return null;
+       const gx = (0, Ux.j)(),
```

#### 50. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L507` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L475) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L507)

```diff
-       return (0, Hb.o)(Sb, rb, Qb, Yb.c.get("clientEscMenuOptions").pixelScale)
+       return (0, Ux.n)(bx, Fx, gx, Zx.e.get("clientEscMenuOptions").pixelScale)
```

#### 51. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L510` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L478) · [Before (L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L510)

```diff
-   42558: (bb, Lb, Qb) => {
+   42601: (xx, px, gx) => {
```

#### 52. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L512-L513` → after: `L480-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L480-L481) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L512-L513)

```diff
-       d: () => Yb,
-       g: () => Vb
+       c: () => Zx,
+       e: () => Px
```

#### 53. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L522` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L490) · [Before (L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L522)

```diff
-   42538: (bb, Lb, Qb) => {
+   42584: (xx, px, gx) => {
```

#### 54. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L524` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L492) · [Before (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L524)

```diff
-       c: () => rb,
+       b: () => Fx,
```

#### 55. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L526-L528` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L494) · [Before (L526-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L526-L528)

```diff
-       f: () => Sb,
-       h: () => kb,
-       i: () => Gb,
+       g: () => bx,
```

#### 56. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L530` → after: `L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L496) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L530)

```diff
-       l: () => Fb,
+       m: () => Nx,
```

#### 57. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L532` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L498-L500) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L532)

```diff
-       q: () => Tb
+       p: () => sx,
+       r: () => kx,
+       t: () => lx
```

#### 58. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L534-L536` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L502-L504) · [Before (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L534-L536)

```diff
-     var Yb = Qb(40620),
-       Vb = Qb(40893),
-       Hb = Qb(42545);
+     var Zx = gx(40660),
+       Px = gx(40954),
+       Ux = gx(42593);
```

#### 59. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L546` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L514) · [Before (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L546)

```diff
-       return null !== bb && void 0 !== bb ? bb : Lb
+       return null !== xx && void 0 !== xx ? xx : px
```

#### 60. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L557-L560` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L525-L528) · [Before (L557-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L557-L560)

```diff
-         Qb = Math.min(Lb.oLb, Lb.qLb),
-         Yb = 0 !== Qb ? Lb.ULb() : bb.OE.pLb(Lb.eLb).ZLb,
-         Vb = Qb * bb.bloxd.vLb(bb.i_),
-         Sb = Lb.HQb();
+         gx = Math.min(px.oxx, px.Dxx),
+         Zx = 0 !== gx ? px.Oxx() : xx.ZH.hxx(px.Yxx).Vxx,
+         Px = gx * xx.bloxd.Gxx(xx.rM),
+         bx = px.Rxx();
```

#### 61. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L562` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L530) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L562)

```diff
-       return (0, Hb.c)(Lb, Lb.heading, Lb.pitch, 0 !== Qb, bb.eF.XQb().GQb, Xb), Xb
+       return (0, Ux.b)(px, px.heading, px.pitch, 0 !== gx, xx.Ts.Fpx().fpx, wx), wx
```

#### 62. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L566` → after: `L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L534) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L566)

```diff
-       const Hb = bb.OE.iHb(Qb),
+       const Ux = xx.ZH.NPx(gx),
```

#### 63. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L569` → after: `L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L537) · [Before (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L569)

```diff
-       const rb = bb.OE.iHb(Lb);
+       const Fx = xx.ZH.NPx(px);
```

#### 64. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L571` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L539) · [Before (L571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L571)

```diff
-       const fb = bb.OE.pLb(Qb).ZLb,
+       const fx = xx.ZH.hxx(gx).Vxx,
```

#### 65. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L573` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L541) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L573)

```diff
-         Ab = bb.camera.HQb(),
+         kx = xx.camera.Rxx(),
```

#### 66. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L578` → after: `L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L546) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L578)

```diff
-       const kb = bb.eF.N_().getFrameId();
+       const Ix = xx.Ts.pG().getFrameId();
```

#### 67. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L582-L583` → after: `L550-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L550-L551) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L582-L583)

```diff
-           minimum: new Yb.jG,
-           maximum: new Yb.jG,
+           minimum: new Zx.rN,
+           maximum: new Zx.rN,
```

#### 68. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L586` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L554) · [Before (L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L586)

```diff
-         if (ib.frame = kb, rb.ESb) ib.valid = bb.eF.e_.getObjectBounds(rb.p_, ib.minimum, ib.maximum);
+         if (cx.frame = Ix, Fx.CUx) cx.valid = xx.Ts.lG.getObjectBounds(Fx.vG, cx.minimum, cx.maximum);
```

#### 69. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L588` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L556) · [Before (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L588)

```diff
-           ib.minimum.sYb(1 / 0), ib.maximum.sYb(-1 / 0), ib.valid = !1;
+           cx.minimum.dgx(1 / 0), cx.maximum.dgx(-1 / 0), cx.valid = !1;
```

#### 70. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L593` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L561) · [Before (L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L593)

```diff
-             const bb = Lb.W9().boundingBox;
+             const xx = px.Wm().boundingBox;
```

#### 71. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L607` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L575) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L607)

```diff
-       }(fb, mb, ib.minimum, ib.maximum, bb.camera.HQb());
+       }(fx, zx, cx.minimum, cx.maximum, xx.camera.Rxx());
```

#### 72. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L616-L617` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L584-L585) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L616-L617)

```diff
-       } = bb.OE.iHb(Lb), Hb = bb.OE.pLb(Lb).ZLb, Sb = Hb[0] + Yb[0], rb = Hb[1] + Yb[1], fb = Hb[2] + Yb[2];
-       (0, Vb.q)(Qb, Sb, rb, fb)
+       } = xx.ZH.NPx(px), Ux = xx.ZH.hxx(px).Vxx, bx = Ux[0] + Zx[0], Fx = Ux[1] + Zx[1], fx = Ux[2] + Zx[2];
+       (0, Px.t)(gx, bx, Fx, fx)
```

#### 73. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L620` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L588) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L620)

```diff
-   42478: (bb, Lb, Qb) => {
+   42529: (xx, px, gx) => {
```

#### 74. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L622` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L590) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L622)

```diff
-       b: () => wb
+       e: () => ax
```

#### 75. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L624-L628` → after: `L592-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L592-L596) · [Before (L624-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L624-L628)

```diff
-     var Yb = Qb(40758),
-       Vb = Qb(40863),
-       Hb = Qb(40848),
-       Sb = Qb(40775),
-       rb = Qb(40765);
+     var Zx = gx(40787),
+       Px = gx(40908),
+       Ux = gx(40887),
+       bx = gx(40803),
+       Fx = gx(40791);
```

#### 76. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L631` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L599) · [Before (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L631)

```diff
-       return `\n\t\t\t\t${(0,rb.y)(bb,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       return `\n\t\t\t\t${(0,Fx.v)(xx,"mat2","rotate",[{name:"ang",type:"float"}],`\
```

#### 77. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L639` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L607) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L639)

```diff
-         (0, rb.p)(bb, "mat2", "c", "s", "-s", "c")
+         (0, Fx.n)(xx, "mat2", "c", "s", "-s", "c")
```

#### 78. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L645-L646` → after: `L613-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L613-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L613-L614) · [Before (L645-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L645-L646)

```diff
-       let Qb = (0, rb.ub)(bb, "skele" + (Lb - 1));
-       for (let Vb = Lb - 2; Vb >= 0; Vb--) Qb = (0, rb.nb)(bb, `boneIdx == ${Vb}`, (0, rb.ub)(bb, `skele${Vb}`), Qb);
+       let gx = (0, Fx.Cb)(xx, "skele" + (px - 1));
+       for (let Px = px - 2; Px >= 0; Px--) gx = (0, Fx.tb)(xx, `boneIdx == ${Px}`, (0, Fx.Cb)(xx, `skele${Px}`), gx);
```

#### 79. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L648` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L616) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L648)

```diff
-       return `\n\t\t\t\t${(0,rb.A)(bb,"int","boneIdx",(0,rb.qb)(bb,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,rb.A)(bb,"vec3","bone",Qb)}\n\t\t\t\t${(0,rb.A)(bb,"vec2","pivot",(0,rb.p)(bb,"vec2","0.0",`${(0,rb.Ab)(bb,"position")}.z`))}\n\t\t\t\t${(0,rb.V)(bb)?`positi … [truncated]
+       return `\n\t\t\t\t${(0,Fx.A)(xx,"int","boneIdx",(0,Fx.xb)(xx,"BLOXD_CAPE_MAX_Y - positionUpdated.y"))}\n\t\t\t\t${(0,Fx.A)(xx,"vec3","bone",gx)}\n\t\t\t\t${(0,Fx.A)(xx,"vec2","pivot",(0,Fx.n)(xx,"vec2","0.0",`${(0,Fx.Kb)(xx,"position")}.z`))}\n\t\t\t\t${(0,Fx.bb)(xx)?`posit … [truncated]
```

#### 80. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L652` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L620) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L652)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,rb.p)(bb,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
+       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Fx.n)(xx,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
```

#### 81. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L658` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L626) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L658)

```diff
-         HF(bb, Lb) {
+         ps(xx, px) {
```

#### 82. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L667-L669` → after: `L635-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L635-L637) · [Before (L667-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L667-L669)

```diff
-           ...(0, Yb.d)("CAPE"),
-           BLOXD_CAPE_BONES: `${bb}`,
-           BLOXD_CAPE_MAX_Y: (0, Vb.zb)(Lb)
+           ...(0, Zx.b)("CAPE"),
+           BLOXD_CAPE_BONES: `${xx}`,
+           BLOXD_CAPE_MAX_Y: (0, Px.Cb)(px)
```

#### 83. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L672` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L640) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L672)

```diff
-           return (0, Hb.b)(function(bb) {
+           return (0, Ux.c)(function(xx) {
```

#### 84. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L675` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L643) · [Before (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L675)

```diff
-               name: `skele${Qb}`,
+               name: `skele${gx}`,
```

#### 85. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L682` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L650) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L682)

```diff
-           for (let Lb = 0; Lb < this.skeleLen; Lb++) bb.updateVector3(`skele${Lb}`, Fb.HF(this.skele, 3 * Lb))
+           for (let px = 0; px < this.skeleLen; px++) xx.updateVector3(`skele${px}`, sx.ps(this.skele, 3 * px))
```

#### 86. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L695` → after: `L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L663) · [Before (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L695)

```diff
-     (0, Sb.n)(wb)
+     (0, bx.k)(ax)
```

#### 87. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L697` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L665) · [Before (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L697)

```diff
-   42371: (bb, Lb, Qb) => {
+   42416: (xx, px, gx) => {
```

#### 88. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L699-L700` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L667-L668) · [Before (L699-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L699-L700)

```diff
-       e: () => Ab,
-       f: () => Fb
+       b: () => kx,
+       d: () => sx
```

#### 89. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L702-L705` → after: `L670-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L670-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L670-L673) · [Before (L702-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L702-L705)

```diff
-     var Yb = Qb(40758),
-       Vb = Qb(40848),
-       Hb = Qb(40765),
-       Sb = Qb(40775);
+     var Zx = gx(40787),
+       Px = gx(40887),
+       Ux = gx(40791),
+       bx = gx(40803);
```

#### 90. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L720-L721` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L688-L689) · [Before (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L720-L721)

```diff
-         defines: () => (0, Yb.d)("TEXT_SAMPLER"),
-         getUniforms: bb => (0, Vb.b)(fb, "fragment", bb),
+         defines: () => (0, Zx.b)("TEXT_SAMPLER"),
+         getUniforms: xx => (0, Px.c)(fx, "fragment", xx),
```

#### 91. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L728-L731` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L696-L699) · [Before (L728-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L728-L731)

```diff
-           const Qb = (0, Hb.E)(Lb, `vec4 ${mb}(sampler2D s, vec2 uv, float bias)`, `fn ${mb}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
-             Yb = (0, Hb.E)(Lb, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
-             Vb = `${(0,Hb.L)(Lb,"vDiffuseUV")} + uvOffset`,
-             Sb = (0, Hb.E)(Lb, `${mb}(diffuseSampler, ${Vb}, ${(0,Hb.ub)(Lb,rb)})`, `${mb}(diffuseSampler, diffuseSamplerSampler, ${Vb}, ${(0,Hb.ub)(Lb,rb)})`);
+           const gx = (0, Ux.K)(px, `vec4 ${zx}(sampler2D s, vec2 uv, float bias)`, `fn ${zx}(t: texture_2d<f32>, ts: sampler, uv: vec2f, bias: f32) -> vec4f`),
+             Zx = (0, Ux.K)(px, "texture2D(s, uv, bias)", "textureSampleBias(t, ts, uv, bias)"),
+             Px = `${(0,Ux.W)(px,"vDiffuseUV")} + uvOffset`,
+             bx = (0, Ux.K)(px, `${zx}(diffuseSampler, ${Px}, ${(0,Ux.Cb)(px,Fx)})`, `${zx}(diffuseSampler, diffuseSamplerSampler, ${Px}, ${(0,Ux.Cb)(px,Fx)})`);
```

#### 92. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L733-L734` → after: `L701-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L701-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L701-L702) · [Before (L733-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L733-L734)

```diff
-             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${Qb} {\n\t\t\t\t\t${(0,Hb.A)(Lb,"vec4","texel",Yb)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Hb … [truncated]
-             [(0, Hb.B)(Lb)]: `baseColor = ${Sb};`
+             CUSTOM_FRAGMENT_DEFINITIONS: `\n\t\t\t\t${gx} {\n\t\t\t\t\t${(0,Ux.A)(px,"vec4","texel",Zx)}\n\t\t\t\t\t// 8-bit premultiplied rounding can put the quotient just over 1; only alpha 0 hits the floor,\n\t\t\t\t\t// where the colour is 0 anyway.\n\t\t\t\t\treturn ${(0,Ux … [truncated]
+             [(0, Ux.E)(px)]: `baseColor = ${bx};`
```

#### 93. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L738` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L706) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L738)

```diff
-     (0, Sb.n)(Fb)
+     (0, bx.k)(sx)
```

#### 94. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L740` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L708) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L740)

```diff
-   42411: (bb, Lb, Qb) => {
+   42472: (xx, px, gx) => {
```

#### 95. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L742` → after: `L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L710) · [Before (L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L742)

```diff
-       b: () => mb,
+       c: () => zx,
```

#### 96. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L744` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L712) · [Before (L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L744)

```diff
-       h: () => fb
+       f: () => fx
```

#### 97. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L746-L747` → after: `L714-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L714-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L714-L715) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L746-L747)

```diff
-     var Yb = Qb(40886),
-       Vb = Qb(40792);
+     var Zx = gx(40945),
+       Px = gx(40822);
```

#### 98. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L761` → after: `L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L729) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L761)

```diff
-       if (!(0, Yb.c)(bb)) return void bb.material.forceCompilation(bb, Lb);
+       if (!(0, Zx.g)(xx)) return void xx.material.forceCompilation(xx, px);
```

#### 99. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L763-L764` → after: `L731-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L731-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L731-L732) · [Before (L763-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L763-L764)

```diff
-         if (bb.nC()) return void Hb.delete(bb);
-         const Yb = (0, Vb.cb)(bb.material);
+         if (xx.Iy()) return void Ux.delete(xx);
+         const Zx = (0, Px.db)(xx.material);
```

#### 100. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L771` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L739) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L771)

```diff
-   42533: (bb, Lb, Qb) => {
+   42582: (xx, px, gx) => {
```

#### 101. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L774` → after: `L742-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L742-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L742-L744) · [Before (L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L774)

```diff
-       e: () => bL,
+       d: () => xp,
+       g: () => ux,
+       h: () => ap,
```

#### 102. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L776` → after: `L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L746) · [Before (L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L776)

```diff
-       k: () => wL,
+       j: () => Fp,
```

#### 103. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L780-L783` → after: `L750-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L750-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L750-L751) · [Before (L780-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L780-L783)

```diff
-       v: () => Rb,
-       z: () => Db,
-       A: () => HL,
-       E: () => XL
+       x: () => Up,
+       y: () => wp
```

#### 104. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L785-L815` → after: `L753-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L753-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L753-L783) · [Before (L785-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L785-L815)

```diff
-     var Yb = Qb(1477),
-       Vb = Qb(1518),
-       Hb = Qb(430),
-       Sb = Qb(717),
-       rb = Qb(2574),
-       fb = Qb(1737),
-       mb = Qb(6040),
-       Ab = Qb(6059),
-       Fb = Qb(2962),
-       wb = Qb(40822),
-       Xb = Qb(40811),
-       Gb = Qb(41502),
-       Tb = Qb(41078),
-       kb = Qb(40936),
-       ib = Qb(40736),
-       ab = Qb(42538),
- ... (15 more removed lines; see GitHub link above)
+     var Zx = gx(1429),
+       Px = gx(1480),
+       Ux = gx(475),
+       bx = gx(734),
+       Fx = gx(2578),
+       fx = gx(1707),
+       zx = gx(6042),
+       kx = gx(6060),
+       sx = gx(3009),
+       ax = gx(40844),
+       wx = gx(40835),
+       Nx = gx(41532),
+       lx = gx(41129),
+       Ix = gx(41002),
+       cx = gx(40775),
+       vx = gx(42584),
+ ... (15 more added lines; see GitHub link above)
```

#### 105. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L826-L827` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L794-L795) · [Before (L826-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L826-L827)

```diff
-     var Bb = Qb(39211),
-       hb = Qb(39218);
+     var Kx = gx(39316),
+       Wx = gx(39327);
```

#### 106. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L843` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L811) · [Before (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L843)

```diff
-         text: bb => `bolder ${bb}px 'Jetbrains Mono'`
+         text: xx => `bolder ${xx}px 'Jetbrains Mono'`
```

#### 107. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L852` → after: `L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L820) · [Before (L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L852)

```diff
-         if ((0, Hb.zb)(bb)) return [{
+         if ((0, Ux.tb)(xx)) return [{
```

#### 108. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L855` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L823) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L855)

```diff
-         if ((0, Hb.yb)(bb)) {
+         if ((0, Ux.rb)(xx)) {
```

#### 109. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L861` → after: `L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L829) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L861)

```diff
-               icon: (0, Mb.f)(Qb),
+               icon: (0, ex.g)(gx),
```

#### 110. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L863` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L831) · [Before (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L863)

```diff
-                 fontSize: null !== (Sb = null === Yb || void 0 === Yb ? void 0 : Yb.fontSize) && void 0 !== Sb ? Sb : `${Lb}px`,
+                 fontSize: null !== (bx = null === Zx || void 0 === Zx ? void 0 : Zx.fontSize) && void 0 !== bx ? bx : `${px}px`,
```

#### 111. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L868-L871` → after: `L836-L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L836-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L836-L839) · [Before (L868-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L868-L871)

```diff
-           const Yb = (0, Kb.m)(bb.action, pb.c.get("isTouchScreen")),
-             Vb = (0, Kb.l)(bb.action);
-           null === Yb && null === Vb && console.warn(`No key binding found for action: ${bb.action}`), bb = {
-             str: null !== Yb && void 0 !== Yb ? Yb : (0, Kb.j)(Vb),
+           const Zx = (0, Hx.p)(xx.action, Bx.e.get("isTouchScreen")),
+             Px = (0, Hx.n)(xx.action);
+           null === Zx && null === Px && console.warn(`No key binding found for action: ${xx.action}`), xx = {
+             str: null !== Zx && void 0 !== Zx ? Zx : (0, Hx.m)(Px),
```

#### 112. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L876` → after: `L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L844) · [Before (L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L876)

```diff
-         return rb = "string" !== typeof bb && "str" in bb ? bb : {
+         return Fx = "string" !== typeof xx && "str" in xx ? xx : {
```

#### 113. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L878-L879` → after: `L846-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L846-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L846-L847) · [Before (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L878-L879)

```diff
-           }, null !== (Qb = rb.style) && void 0 !== Qb && Qb.fontSize ? rb.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : rb.style ? rb.style.fontSize = `${Lb}px` : rb.style = {
-             fontSize: `${Lb}px`
+           }, null !== (gx = Fx.style) && void 0 !== gx && gx.fontSize ? Fx.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Fx.style ? Fx.style.fontSize = `${px}px` : Fx.style = {
+             fontSize: `${px}px`
```

#### 114. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L883-L885` → after: `L851-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L851-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L851-L853) · [Before (L883-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L883-L885)

```diff
-             const Lb = Vb.f.get().getCurrentLanguageCode(),
-               Qb = (0, Yb.t)(bb.str.params, gb.c.shown),
-               Hb = (0, Yb.z)(Lb, bb.str.translationKey, Qb);
+             const px = Px.g.get().getCurrentLanguageCode(),
+               gx = (0, Zx.s)(xx.str.params, Lx.b.shown),
+               Ux = (0, Zx.x)(px, xx.str.translationKey, gx);
```

#### 115. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L923` → after: `L891`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L891) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L923)

```diff
-       const Yb = null !== (Lb = Db(bb) ? null === (Qb = bb.style) || void 0 === Qb ? void 0 : Qb.fontSize : void 0) && void 0 !== Lb ? Lb : `${qb.DEFAULT_FONT_SIZE}px`;
+       const Zx = null !== (px = ix(xx) ? null === (gx = xx.style) || void 0 === gx ? void 0 : gx.fontSize : void 0) && void 0 !== px ? px : `${Vx.DEFAULT_FONT_SIZE}px`;
```

#### 116. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L929-L930` → after: `L897-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L897-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L897-L898) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L929-L930)

```diff
-       const Qb = null !== (Lb = Object.hasOwn(hb.b, bb) ? hb.b[bb] : null) && void 0 !== Lb ? Lb : (0, fb.b)(bb, (0, fb.f)(bb));
-       return Qb || console.warn(`Unknown rank icon "${bb}" \u2014 not in the bundled Font Awesome subset.`), Qb
+       const gx = null !== (px = Object.hasOwn(Wx.d, xx) ? Wx.d[xx] : null) && void 0 !== px ? px : (0, fx.e)(xx, (0, fx.k)(xx));
+       return gx || console.warn(`Unknown rank icon "${xx}" \u2014 not in the bundled Font Awesome subset.`), gx
```

#### 117. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L941-L943` → after: `L909-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L909-L911) · [Before (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L941-L943)

```diff
-         const Lb = Vb.f.get().getCurrentLanguageCode(),
-           Qb = (0, Yb.t)(bb.str.params, gb.c.shown);
-         return (0, Yb.A)(Lb, bb.str.translationKey, Qb)
+         const px = Px.g.get().getCurrentLanguageCode(),
+           gx = (0, Zx.s)(xx.str.params, Lx.b.shown);
+         return (0, Zx.z)(px, xx.str.translationKey, gx)
```

#### 118. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L945` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L913) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L945)

```diff
-       return "entityName" in bb.str ? (0, Pb.g)(bb.str.entityName, gb.c.shown) : ""
+       return "entityName" in xx.str ? (0, ox.e)(xx.str.entityName, Lx.b.shown) : ""
```

#### 119. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L949` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L917) · [Before (L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L949)

```diff
-       if ((0, zb.I)(bb) || 0 === bb.length) return {
+       if ((0, nx.P)(xx) || 0 === xx.length) return {
```

#### 120. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L980` → after: `L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L948) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L980)

```diff
-       if (Zb(bb)) return bb.icon === Sb.m ? rb.d + qb.HORIZONTAL_PADDING : function(bb) {
+       if (mx(xx)) return xx.icon === bx.q ? Fx.e + Vx.HORIZONTAL_PADDING : function(xx) {
```

#### 121. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1026` → after: `L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L994) · [Before (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1026)

```diff
-           const fb = (0, wb.h)(Vb);
+           const fx = (0, ax.l)(Px);
```

#### 122. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1029-L1030` → after: `L997-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L997-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L997-L998) · [Before (L1029-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1029-L1030)

```diff
-             Gb = (0, Mb.k)(bb.icon),
-             Tb = (0, Bb.e)(bb.icon);
+             Nx = (0, ex.i)(xx.icon),
+             lx = (0, Kx.d)(xx.icon);
```

#### 123. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1033` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1001) · [Before (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1033)

```diff
-             const Vb = null !== (kb = (0, Hb.fc)(bb.style)) && void 0 !== kb ? kb : "white";
+             const Px = null !== (Ix = (0, Ux.Ub)(xx.style)) && void 0 !== Ix ? Ix : "white";
```

#### 124. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1057` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1025) · [Before (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1057)

```diff
-           const ab = (0, ob.i)(bb.icon, Yb);
+           const vx = (0, Xx.h)(xx.icon, Zx);
```

#### 125. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1065-L1066` → after: `L1033-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1033-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1033-L1034) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1065-L1066)

```diff
-               if (mb.b.includes(bb)) return {
-                 url: eb.b.getTexture(bb, Jb.h.ICON).url,
+               if (zx.d.includes(xx)) return {
+                 url: Cx.c.getTexture(xx, Tx.i.ICON).url,
```

#### 126. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1071-L1072` → after: `L1039-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1039-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1039-L1040) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1071-L1072)

```diff
-                 const Lb = null === (Qb = Fb.j.itemsClient[bb]) || void 0 === Qb ? void 0 : Qb.type;
-                 return AL.includes(Lb) ? (console.error(new Error(`Invalid icon type ${Lb} is not supported in nametags`).stack), {
+                 const px = null === (gx = sx.h.itemsClient[xx]) || void 0 === gx ? void 0 : gx.type;
+                 return kp.includes(px) ? (console.error(new Error(`Invalid icon type ${px} is not supported in nametags`).stack), {
```

#### 127. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1075` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1043) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1075)

```diff
-                 }) : (0, jb.d)(Lb) ? {
+                 }) : (0, yx.b)(px) ? {
```

#### 128. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1079` → after: `L1047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1047) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1079)

```diff
-                   url: (0, Ib.f)(bb),
+                   url: (0, Dx.h)(xx),
```

#### 129. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1081` → after: `L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1049) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1081)

```diff
-                   tint: (0, Ab.f)(bb)
+                   tint: (0, kx.g)(xx)
```

#### 130. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1083` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1051) · [Before (L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1083)

```diff
-                   url: (0, Ib.f)(bb),
+                   url: (0, Dx.h)(xx),
```

#### 131. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1090` → after: `L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1058) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1090)

```diff
-           if ((0, jb.d)(null === (Sb = Fb.j.itemsClient[bb.icon]) || void 0 === Sb ? void 0 : Sb.type)) {
+           if ((0, yx.b)(null === (bx = sx.h.itemsClient[xx.icon]) || void 0 === bx ? void 0 : bx.type)) {
```

#### 132. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1092-L1093` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1060-L1061) · [Before (L1092-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1092-L1093)

```diff
-             if (!Fb.j.itemsClient[Lb].itemTexture) return void(0, ob.h)(Lb, Yb).then((bb => {
-               ib(bb), (0, Nb.i)(Vb)
+             if (!sx.h.itemsClient[px].itemTexture) return void(0, Xx.e)(px, Zx).then((xx => {
+               cx(xx), (0, Yx.l)(Px)
```

#### 133. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1095` → after: `L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1063) · [Before (L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1095)

```diff
-             xb = (0, Ib.f)(Lb)
+             hx = (0, Dx.h)(px)
```

#### 134. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1108` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1076) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1108)

```diff
-               return Sb.drawImage(bb, 0, 0), Sb.globalCompositeOperation = "multiply", Sb.fillStyle = `rgb(${Qb}, ${Yb}, ${Vb})`, Sb.fillRect(0, 0, Hb.width, Hb.height), Sb.globalCompositeOperation = "destination-in", Sb.drawImage(bb, 0, 0), Hb
+               return bx.drawImage(xx, 0, 0), bx.globalCompositeOperation = "multiply", bx.fillStyle = `rgb(${gx}, ${Zx}, ${Px})`, bx.fillRect(0, 0, Ux.width, Ux.height), bx.globalCompositeOperation = "destination-in", bx.drawImage(xx, 0, 0), Ux
```

#### 135. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1110` → after: `L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1078) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1110)

```diff
-             Cb[bb.icon] = Lb, ib(Lb), (0, Nb.i)(Vb)
+             Ox[xx.icon] = px, cx(px), (0, Yx.l)(Px)
```

#### 136. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1113` → after: `L1081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1081) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1113)

```diff
-             ib(zb), (0, Nb.i)(Vb)
+             cx(nx), (0, Yx.l)(Px)
```

#### 137. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1117` → after: `L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1085) · [Before (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1117)

```diff
-       const Tb = (0, wb.h)(Vb);
+       const lx = (0, ax.l)(Px);
```

#### 138. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1119` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1087) · [Before (L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1119)

```diff
-         const Vb = null !== fb && void 0 !== fb ? fb : LL(bb, Tb);
+         const Px = null !== fx && void 0 !== fx ? fx : pp(xx, lx);
```

#### 139. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1122` → after: `L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1090) · [Before (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1122)

```diff
-           if (bb.icon === Sb.m) {
+           if (xx.icon === bx.q) {
```

#### 140. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1124` → after: `L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1092) · [Before (L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1124)

```diff
-             return void(0, rb.f)(bb, Lb, Qb, Yb, Vb, ((Lb, Qb, Yb, Vb, Hb, Sb) => {
+             return void(0, Fx.i)(xx, px, gx, Zx, Px, ((px, gx, Zx, Px, Ux, bx) => {
```

#### 141. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1134` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1102) · [Before (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1134)

```diff
-             kb = "string" === typeof Tb ? Tb : Tb.join(" "),
+             Ix = "string" === typeof lx ? lx : lx.join(" "),
```

#### 142. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1146-L1147` → after: `L1114-L1115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1114-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1114-L1115) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1146-L1147)

```diff
-       const ab = null !== fb && void 0 !== fb ? fb : LL(bb, Tb),
-         lb = Db(bb) && null !== (Xb = (0, Hb.fc)(bb.style)) && void 0 !== Xb ? Xb : "white";
+       const vx = null !== fx && void 0 !== fx ? fx : pp(xx, lx),
+         dx = ix(xx) && null !== (wx = (0, Ux.Ub)(xx.style)) && void 0 !== wx ? wx : "white";
```

#### 143. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1166` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1134) · [Before (L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1166)

```diff
-         const Yb = null !== (Lb = null === (Qb = bb.style) || void 0 === Qb ? void 0 : Qb.fontSize) && void 0 !== Lb ? Lb : `${qb.DEFAULT_FONT_SIZE}px`;
+         const Zx = null !== (px = null === (gx = xx.style) || void 0 === gx ? void 0 : gx.fontSize) && void 0 !== px ? px : `${Vx.DEFAULT_FONT_SIZE}px`;
```

#### 144. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1176-L1179` → after: `L1144-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1144-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1144-L1147) · [Before (L1176-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1176-L1179)

```diff
-       const Sb = bb.eF.N_(),
-         rb = (0, Nb.f)(bb, `${Qb}Tex`, Yb, Vb, {
-           mipped: Xb.k.nearestLinearMipLinear,
-           unmipped: Xb.k.nearestLinearMipNearest
+       const bx = xx.Ts.pG(),
+         Fx = (0, Yx.h)(xx, `${gx}Tex`, Zx, Px, {
+           mipped: wx.h.nearestLinearMipLinear,
+           unmipped: wx.h.nearestLinearMipNearest
```

#### 145. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1181` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1149) · [Before (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1181)

```diff
-         fb = (0, Gb.r)(bb.eF, Qb, (0, Tb.j)({
+         fx = (0, Nx.q)(xx.Ts, gx, (0, lx.k)({
```

#### 146. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1185-L1186` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1153-L1154) · [Before (L1185-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1185-L1186)

```diff
-       fb.metadata = new bb.eF.qT, fb.metadata[kb.y] = !0, fb.billboardMode = ib.b.BILLBOARDMODE_ALL, fb.renderingGroupId = ab.c;
-       const mb = bb.OE.add([0, 0, 0], 1, 1, fb, [0, 0, 0]);
+       fx.metadata = new xx.Ts.pI, fx.metadata[Ix.z] = !0, fx.billboardMode = cx.b.BILLBOARDMODE_ALL, fx.renderingGroupId = vx.b;
+       const zx = xx.ZH.add([0, 0, 0], 1, 1, fx, [0, 0, 0]);
```

#### 147. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1188-L1189` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1156-L1157) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1188-L1189)

```diff
-       bb.OE.R_(mb, bb.OE.names.lE, {
-         XG: Lb
+       xx.ZH.iG(zx, xx.ZH.names.uC, {
+         CN: px
```

#### 148. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1194-L1195` → after: `L1162-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1162-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1162-L1163) · [Before (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1194-L1195)

```diff
-         name: `${Qb}Mat`,
-         hT: Sb,
+         name: `${gx}Mat`,
+         Rl: bx,
```

#### 149. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1200` → after: `L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1168) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1200)

```diff
-           ...(0, Nb.h)(rb)
+           ...(0, Yx.k)(Fx)
```

#### 150. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1203` → after: `L1171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1171) · [Before (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1203)

```diff
-           (0, Nb.d)(Lb, "planes"), Ab = (0, xb.d)(Lb, bb.eF, Hb ? {
+           (0, Yx.e)(px, "planes"), kx = (0, hx.b)(px, xx.Ts, Ux ? {
```

#### 151. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1213` → after: `L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1181) · [Before (L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1213)

```diff
-       return fb.material = Fb, Hb ? bb.OE.iHb(mb).KFb = !1 : (0, lb.g)(fb), fb.x_.add((() => {
+       return fx.material = sx, Ux ? xx.ZH.NPx(zx).skx = !1 : (0, dx.g)(fx), fx.sG.add((() => {
```

#### 152. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1226-L1227` → after: `L1194-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1194-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1194-L1195) · [Before (L1226-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1226-L1227)

```diff
-       const Vb = (0, ab.k)(Lb, Qb, Yb);
-       return bb.renderingGroupId = Vb ? ab.c : ab.f, Vb
+       const Px = (0, vx.o)(px, gx, Zx);
+       return xx.renderingGroupId = Px ? vx.b : vx.g, Px
```

#### 153. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1230` → after: `L1198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1198) · [Before (L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1230)

```diff
-   42369: (bb, Lb, Qb) => {
+   42410: (xx, px, gx) => {
```

#### 154. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1232-L1233` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1200) · [Before (L1232-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1232-L1233)

```diff
-       d: () => mb,
-       f: () => Sb,
+       e: () => zx,
```

#### 155. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1235` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1202-L1203) · [Before (L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1235)

```diff
-       i: () => rb
+       k: () => fx,
+       l: () => Fx
```

#### 156. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1237-L1239` → after: `L1205-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1205-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1205-L1207) · [Before (L1237-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1237-L1239)

```diff
-     var Yb = Qb(40822),
-       Vb = Qb(40792),
-       Hb = Qb(42371);
+     var Zx = gx(40844),
+       Px = gx(40822),
+       Ux = gx(42416);
```

#### 157. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1243` → after: `L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1211) · [Before (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1243)

```diff
-           return !bb.eF.engine.needPOTTextures
+           return !xx.Ts.engine.needPOTTextures
```

#### 158. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1246` → after: `L1214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1214) · [Before (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1246)

```diff
-       return (0, Yb.k)(bb.eF.N_(), Lb, {
+       return (0, Zx.n)(xx.Ts.pG(), px, {
```

#### 159. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1256` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1224) · [Before (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1256)

```diff
-       (0, Yb.N)(bb, !0, !bb.sampler.noMipmap)
+       (0, Zx.O)(xx, !0, !xx.sampler.noMipmap)
```

#### 160. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1263` → after: `L1231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1231) · [Before (L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1263)

```diff
-         transparencyMode: Vb.t.alphaTestAndBlend,
+         transparencyMode: Px.r.alphaTestAndBlend,
```

#### 161. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1265` → after: `L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1233) · [Before (L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1265)

```diff
-         alphaMode: Vb.e.premultiplied,
+         alphaMode: Px.b.premultiplied,
```

#### 162. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1271-L1272` → after: `L1239-L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1239-L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1239-L1240) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1271-L1272)

```diff
-       bb.diffuseTexture.sampler.noMipmap || (0, Vb.v)(bb, Hb.f, {
-         lodBias: Hb.e[Lb]
+       xx.diffuseTexture.sampler.noMipmap || (0, Px.v)(xx, Ux.d, {
+         lodBias: Ux.b[px]
```

#### 163. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1276` → after: `L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1244) · [Before (L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1276)

```diff
-   42424: (bb, Lb, Qb) => {
+   42478: (xx, px, gx) => {
```

#### 164. `bundles/bloxd.io/chunks/js/312.js` (Changed code · before: `L1287-L1288` → after: `L1255-L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986R1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-02914bf11852274d6b7aafa091c958702f93825ad3263f014f00f1d37f884986) · [After (L1255-L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/312.js#L1255-L1256) · [Before (L1287-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/312.js#L1287-L1288)

```diff
-       c: () => Vb,
-       d: () => Yb
+       e: () => Px,
+       f: () => Zx
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/313.js` (c6caxy.bad429cd → 0b7cto.2022fe5f)

- **File**: `bundles/bloxd.io/chunks/js/313.js` (133 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333)

#### 1. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L4)

```diff
-   43423: (bb, Lb, Qb) => {
+   43475: (xx, px, gx) => {
```

#### 2. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L11` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L9-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L9-L11)

```diff
-     var Vb = Qb(73),
-       Hb = Qb(3852),
-       Sb = Qb(1385),
+     var Px = gx(74),
+       Ux = gx(3903),
+       bx = gx(1352),
```

#### 3. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L13-L21` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L13-L21) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L13-L21)

```diff
-       fb = Qb(23),
-       mb = Qb(1744),
-       Ab = Qb(40),
-       Fb = Qb(1477),
-       wb = Qb(39963),
-       Xb = Qb(1804),
-       Gb = Qb(30);
-     var Tb = Qb(42160),
-       kb = Qb(42156);
+       fx = gx(24),
+       zx = gx(1715),
+       kx = gx(47),
+       sx = gx(1429),
+       ax = gx(39974),
+       wx = gx(1764),
+       Nx = gx(32);
+     var lx = gx(42192),
+       Ix = gx(42184);
```

#### 4. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L30)

```diff
-       return (0, kb.d)(Lb, Qb, {
+       return (0, Ix.e)(px, gx, {
```

#### 5. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L84` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L84) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L84)

```diff
-           mb >= 0 && Hb - (null !== (Fb = this.bannerAt[Ab]) && void 0 !== Fb ? Fb : -1 / 0) >= 8e3 ? (this.bannerAt[Ab] = Hb, this.bannerSeq++, this.setBanner({
+           zx >= 0 && Ux - (null !== (sx = this.bannerAt[kx]) && void 0 !== sx ? sx : -1 / 0) >= 8e3 ? (this.bannerAt[kx] = Ux, this.bannerSeq++, this.setBanner({
```

#### 6. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L97` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L97) · [Before (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L97)

```diff
-         null === bb && null === this.banner || (this.banner = bb, Gb.i.YF(sb, bb))
+         null === xx && null === this.banner || (this.banner = xx, Nx.m.Ak(qx, xx))
```

#### 7. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L115` → after: `L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L115) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L115)

```diff
-         this.shown = null, this.count = 0, this.FQ = null, this.hideTimer = null
+         this.shown = null, this.count = 0, this.qg = null, this.hideTimer = null
```

#### 8. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L118` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L118) · [Before (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L118)

```diff
-         this.clearTimers(), this.FQ = setTimeout((() => {
+         this.clearTimers(), this.qg = setTimeout((() => {
```

#### 9. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L120)

```diff
-           this.FQ = null;
+           this.qg = null;
```

#### 10. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L134-L135` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L134-L135) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L134-L135)

```diff
-           }(bb, null !== (Lb = Ab.j.getItem(Jb)) && void 0 !== Lb ? Lb : 0);
-           "gifted" === bb && Ab.j.setItem(Jb, Yb), this.showNow(Qb)
+           }(xx, null !== (px = kx.e.getItem(Tx)) && void 0 !== px ? px : 0);
+           "gifted" === xx && kx.e.setItem(Tx, Zx), this.showNow(gx)
```

#### 11. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L156` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L156) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L156)

```diff
-         bb !== this.shown && (this.shown = bb, Gb.i.YF(eb, bb))
+         xx !== this.shown && (this.shown = xx, Nx.m.Ak(Cx, xx))
```

#### 12. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L159)

```diff
-         this.FQ && (clearTimeout(this.FQ), this.FQ = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
+         this.qg && (clearTimeout(this.qg), this.qg = null), this.hideTimer && (clearTimeout(this.hideTimer), this.hideTimer = null)
```

#### 13. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L198-L199` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L198-L199) · [Before (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L198-L199)

```diff
-         const Sb = Math.max(0, Lb.awaySpeed) * ((null !== (Yb = this.averageRoundTrip) && void 0 !== Yb ? Yb : 300) / 1e3);
-         return Lb.distance + Sb > 5 ? 0 : (this.state = "predicted", this.predictedAt = bb, 500 + (null !== (Vb = this.averageRoundTrip) && void 0 !== Vb ? Vb : 0))
+         const bx = Math.max(0, px.awaySpeed) * ((null !== (Zx = this.averageRoundTrip) && void 0 !== Zx ? Zx : 300) / 1e3);
+         return px.distance + bx > 5 ? 0 : (this.state = "predicted", this.predictedAt = xx, 500 + (null !== (Px = this.averageRoundTrip) && void 0 !== Px ? Px : 0))
```

#### 14. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L214` → after: `L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L214) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L214)

```diff
-         return !("predicted" !== this.state || bb - this.predictedAt < 1200 + (null !== (Lb = this.averageRoundTrip) && void 0 !== Lb ? Lb : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(bb, bb - this.predictedAt), !0)
+         return !("predicted" !== this.state || xx - this.predictedAt < 1200 + (null !== (px = this.averageRoundTrip) && void 0 !== px ? px : 0)) && (this.state = "idle", this.timedOutPressAt = this.predictedAt, this.learnRoundTrip(xx, xx - this.predictedAt), !0)
```

#### 15. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L226` → after: `L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L226) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L226)

```diff
-         }), null !== (bb = this.averageRoundTrip) && void 0 !== bb ? bb : 0);
+         }), null !== (xx = this.averageRoundTrip) && void 0 !== xx ? xx : 0);
```

#### 16. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L237` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L237) · [Before (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L237)

```diff
-         this.averageRoundTrip = null === this.averageRoundTrip ? Qb : this.averageRoundTrip + .3 * (Qb - this.averageRoundTrip), this.recentRoundTrips.push({
+         this.averageRoundTrip = null === this.averageRoundTrip ? gx : this.averageRoundTrip + .3 * (gx - this.averageRoundTrip), this.recentRoundTrips.push({
```

#### 17. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L278)

```diff
-           this.stopRing(), this.ring = bb, this.ringFill = null !== (Lb = null === bb || void 0 === bb ? void 0 : bb.querySelector(".SecretSantaRingFill")) && void 0 !== Lb ? Lb : null;
+           this.stopRing(), this.ring = xx, this.ringFill = null !== (px = null === xx || void 0 === xx ? void 0 : xx.querySelector(".SecretSantaRingFill")) && void 0 !== px ? px : null;
```

#### 18. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L290` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L290) · [Before (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L290)

```diff
-         this.district.reset(), this.tips.clear(), this.YF({
+         this.district.reset(), this.tips.clear(), this.Ak({
```

#### 19. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L299)

```diff
-         bb !== this.view.bells && this.YF({
+         xx !== this.view.bells && this.Ak({
```

#### 20. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L310)

```diff
-         Hb !== this.view.pulse && (this.targetFreshAt = performance.now()), this.YF({
+         Ux !== this.view.pulse && (this.targetFreshAt = performance.now()), this.Ak({
```

#### 21. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L323` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L323) · [Before (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L323)

```diff
-           rb = null !== (Lb = bb.santaStatusTreeLitInMs) && void 0 !== Lb ? Lb : null,
+           Fx = null !== (px = xx.santaStatusTreeLitInMs) && void 0 !== px ? px : null,
```

#### 22. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L326-L327` → after: `L326-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L326-L327) · [Before (L326-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L326-L327)

```diff
-           Ab = mb && 0 === this.view.rushBannerAt ? Yb : this.view.rushBannerAt;
-         this.YF({
+           kx = zx && 0 === this.view.rushBannerAt ? Zx : this.view.rushBannerAt;
+         this.Ak({
```

#### 23. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L344)

```diff
-         const Qb = this.wrap.JF(performance.now(), bb, Lb);
+         const gx = this.wrap.Ls(performance.now(), xx, px);
```

#### 24. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L360)

```diff
-         })) && void 0 !== Lb ? Lb : null
+         })) && void 0 !== px ? px : null
```

#### 25. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L370-L373` → after: `L370-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L370-L373) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L370-L373)

```diff
-           return bb - Tb.f
-         }(bb) / Math.PI), Fb = `${fb.toFixed(1)}% ${mb.toFixed(1)}% ${Ab}`;
-         Fb !== this.drawnArrow && (this.drawnArrow = Fb, this.arrow.style.left = `${fb.toFixed(1)}%`, this.arrow.style.top = `${mb.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${Ab}deg)`), this.district.update(Qb, Sb, rb, Nb(Qb, Lb[0], Lb[2]), this.ma … [truncated]
-         const wb = "hunting" === (null === Yb || void 0 === Yb ? void 0 : Yb.santaHintState) ? Yb : null,
+           return xx - lx.g
+         }(xx) / Math.PI), sx = `${fx.toFixed(1)}% ${zx.toFixed(1)}% ${kx}`;
+         sx !== this.drawnArrow && (this.drawnArrow = sx, this.arrow.style.left = `${fx.toFixed(1)}%`, this.arrow.style.top = `${zx.toFixed(1)}%`, this.arrow.style.transform = `translate(-50%, -50%) rotate(${kx}deg)`), this.district.update(gx, bx, Fx, Yx(gx, px[0], px[2]), this.ma … [truncated]
+         const ax = "hunting" === (null === Zx || void 0 === Zx ? void 0 : Zx.santaHintState) ? Zx : null,
```

#### 26. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L390)

```diff
-         this.view = bb, document.body.classList.toggle(Ib, bb.shown), document.body.classList.toggle(Ob, bb.shown && 0 !== bb.naughtyEndsAt), bb.shown && (this.clearFinishEnd(), document.body.classList.add(Eb)), Gb.i.YF(jb, bb, !0)
+         this.view = xx, document.body.classList.toggle(Dx, xx.shown), document.body.classList.toggle(Qx, xx.shown && 0 !== xx.naughtyEndsAt), xx.shown && (this.clearFinishEnd(), document.body.classList.add(Jx)), Nx.m.Ak(yx, xx, !0)
```

#### 27. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L394)

```diff
-           this.endTimer = null, this.wrap.stop(), this.YF({
+           this.endTimer = null, this.wrap.stop(), this.Ak({
```

#### 28. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L467` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L467) · [Before (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L467)

```diff
-       return 0 === bb || Lb - bb > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? Lb : Math.min(bb, Lb)
+       return 0 === xx || px - xx > (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 5e3) ? px : Math.min(xx, px)
```

#### 29. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L469)

```diff
-     var qb = Qb(1569);
+     var Vx = gx(1526);
```

#### 30. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L477` → after: `L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L477) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L477)

```diff
-         } = (0, fb.m)(["isTouchScreen"]), Yb = (0, mb.v)(), {
+         } = (0, fx.p)(["isTouchScreen"]), Zx = (0, zx.w)(), {
```

#### 31. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L479` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L479) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L479)

```diff
-         } = (0, Fb.F)(), Sb = (0, Xb.h)(jb, Lb.getView()).shown, Gb = (0, wb.n)(), [Tb] = (0, Vb.useState)((() => {
+         } = (0, sx.D)(), bx = (0, wx.h)(yx, px.getView()).shown, Nx = (0, ax.m)(), [lx] = (0, Px.useState)((() => {
```

#### 32. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L481` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L481) · [Before (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L481)

```diff
-           return null !== (bb = Ab.j.getItem(ub)) && void 0 !== bb ? bb : 0
+           return null !== (xx = kx.e.getItem(Mx)) && void 0 !== xx ? xx : 0
```

#### 33. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L492` → after: `L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L492) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L492)

```diff
-           !xb || Gb || Nb.current || (Nb.current = !0, Ab.j.setItem(ub, Tb + 1))
+           !hx || Nx || Yx.current || (Yx.current = !0, kx.e.setItem(Mx, lx + 1))
```

#### 34. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L494-L495` → after: `L494-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L494-L495) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L494-L495)

```diff
-           !kb && ab && Sb && sb && (Lb.tips.show("give"), Ab.j.setItem(ub, Tb + 1), ib(!0))
-         }), [kb, ab, Sb, sb, Lb, Tb]), (0, wb.o)(xb ? "secretSanta" : null, Gb, (() => {
+           !Ix && vx && bx && qx && (px.tips.show("give"), kx.e.setItem(Mx, lx + 1), cx(!0))
+         }), [Ix, vx, bx, qx, px, lx]), (0, ax.p)(hx ? "secretSanta" : null, Nx, (() => {
```

#### 35. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L501)

```diff
-           children: [(0, qb.jsx)(wb.j, {}), (0, qb.jsx)(wb.c, {
+           children: [(0, Vx.jsx)(ax.k, {}), (0, Vx.jsx)(ax.e, {
```

#### 36. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L504` → after: `L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L504) · [Before (L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L504)

```diff
-           }), (0, qb.jsx)(wb.c, {
+           }), (0, Vx.jsx)(ax.e, {
```

#### 37. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L507` → after: `L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L507) · [Before (L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L507)

```diff
-           }), Yb && (0, qb.jsx)(wb.c, {
+           }), Zx && (0, Vx.jsx)(ax.e, {
```

#### 38. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L513-L516` → after: `L513-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L513-L516) · [Before (L513-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L513-L516)

```diff
-     var yb = Qb(90),
-       Wb = Qb(1729),
-       Db = Qb(40160),
-       Ub = Qb(5472);
+     var Sx = gx(92),
+       ux = gx(1693),
+       ix = gx(40180),
+       rx = gx(5451);
```

#### 39. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L529-L530` → after: `L529-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L529-L530) · [Before (L529-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L529-L530)

```diff
-         } = (0, fb.m)(["clientEscMenuOptions"]),
-         Sb = Hb.touchActionButtons ? Db.f.Context : Db.f.Primary,
+         } = (0, fx.p)(["clientEscMenuOptions"]),
+         bx = Ux.touchActionButtons ? ix.d.Context : ix.d.Primary,
```

#### 40. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L532` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L532) · [Before (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L532)

```diff
-       return (0, Xb.d)(Ub.e, (() => {
+       return (0, wx.g)(rx.e, (() => {
```

#### 41. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L547-L548` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L547-L548) · [Before (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L547-L548)

```diff
-       } = (0, Fb.F)();
-       return (0, qb.jsx)(Db.d, {
+       } = (0, sx.D)();
+       return (0, Vx.jsx)(ix.b, {
```

#### 42. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L553)

```diff
-         ...(0, Db.i)((bb => {
+         ...(0, ix.g)((xx => {
```

#### 43. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L561` → after: `L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L561) · [Before (L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L561)

```diff
-     var Rb = Qb(901);
+     var Rx = gx(909);
```

#### 44. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L568` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L568) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L568)

```diff
-       const rb = Hb > 0 ? (Yb * Lb[0] + Vb * Lb[2]) / Hb : 0;
+       const Fx = Ux > 0 ? (Zx * px[0] + Px * px[2]) / Ux : 0;
```

#### 45. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L578)

```diff
-       LL = Rb.f.Xi * Rb.f.playerEyeToHeightRatio;
+       pp = Rx.f.hc * Rx.f.playerEyeToHeightRatio;
```

#### 46. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L587` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L587) · [Before (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L587)

```diff
-         const Yb = this.shown && Lb && !Qb ? this.wX(bb, Lb) : null;
+         const Zx = this.shown && px && !gx ? this.Cw(xx, px) : null;
```

#### 47. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L633)

```diff
-             return null !== (Vb = null === (Hb = Sb) || void 0 === Hb ? void 0 : Hb.id) && void 0 !== Vb ? Vb : null
+             return null !== (Px = null === (Ux = bx) || void 0 === Ux ? void 0 : Ux.id) && void 0 !== Px ? Px : null
```

#### 48. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L683-L686` → after: `L683-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L683-L686) · [Before (L683-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L683-L686)

```diff
-     var YL = Qb(40172),
-       VL = Qb(37009),
-       HL = Qb(1395),
-       SL = Qb(40198);
+     var Zp = gx(40193),
+       Pp = gx(37116),
+       Up = gx(1363),
+       bp = gx(40219);
```

#### 49. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L725` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L725) · [Before (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L725)

```diff
-       } = (0, Fb.F)(), Yb = (0, SL.h)(Lb);
+       } = (0, sx.D)(), Zx = (0, bp.e)(px);
```

#### 50. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L769` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L769) · [Before (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L769)

```diff
-         } = (0, Fb.F)(), Yb = (0, Xb.h)(sb, Lb.district.getBanner());
+         } = (0, sx.D)(), Zx = (0, wx.h)(qx, px.district.getBanner());
```

#### 51. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L771` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L771) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L771)

```diff
-           className: rb()(GL, `District-${Yb.key}`),
+           className: Fx()(Np, `District-${Zx.key}`),
```

#### 52. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L778)

```diff
-           }), Qb(`secretSantaHud:district_${Yb.key}`)]
+           }), gx(`secretSantaHud:district_${Zx.key}`)]
```

#### 53. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L781-L782` → after: `L781-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L781-L782) · [Before (L781-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L781-L782)

```diff
-     var iL = Qb(2476),
-       aL = Qb(1529);
+     var cp = gx(2473),
+       vp = gx(1495);
```

#### 54. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L793)

```diff
-       } = (0, Fb.F)();
+       } = (0, sx.D)();
```

#### 55. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L795)

```diff
-         className: rb()("SecretSantaScarf", `Scarf-${Lb}`, Qb),
+         className: Fx()("SecretSantaScarf", `Scarf-${px}`, gx),
```

#### 56. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L798` → after: `L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L798) · [Before (L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L798)

```diff
-         }), Yb(`secretSantaHud:scarfName_${Lb}`)]
+         }), Zx(`secretSantaHud:scarfName_${px}`)]
```

#### 57. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L815` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L815) · [Before (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L815)

```diff
-       } = (0, Fb.F)();
+       } = (0, sx.D)();
```

#### 58. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L817` → after: `L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L817) · [Before (L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L817)

```diff
-         className: rb()("SecretSantaHat", `Hat-${Lb}`, Qb),
+         className: Fx()("SecretSantaHat", `Hat-${px}`, gx),
```

#### 59. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L823)

```diff
-         }), Yb(`secretSantaHud:hatName_${Lb}`)]
+         }), Zx(`secretSantaHud:hatName_${px}`)]
```

#### 60. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L834` → after: `L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L834) · [Before (L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L834)

```diff
-       } = (0, Fb.F)();
+       } = (0, sx.D)();
```

#### 61. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L884` → after: `L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L884) · [Before (L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L884)

```diff
-         } = (0, Fb.F)(), Gb = (0, iL.g)("hiddenPlayerNames"), Tb = null !== (Lb = null === fb || void 0 === fb ? void 0 : fb.santaHintState) && void 0 !== Lb ? Lb : "none", kb = null !== (Qb = null === fb || void 0 === fb ? void 0 : fb.santaHintTargetName) && void 0 !== Qb ? Qb : … [truncated]
+         } = (0, sx.D)(), Nx = (0, cp.g)("hiddenPlayerNames"), lx = null !== (px = null === fx || void 0 === fx ? void 0 : fx.santaHintState) && void 0 !== px ? px : "none", Ix = null !== (gx = null === fx || void 0 === fx ? void 0 : fx.santaHintTargetName) && void 0 !== gx ? gx : … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L886` → after: `L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L886) · [Before (L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L886)

```diff
-           children: (0, aL.g)(kb, Gb)
+           children: (0, vp.e)(Ix, Nx)
```

#### 63. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L894` → after: `L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L894) · [Before (L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L894)

```diff
-             Sb = (0, SL.h)(Hb);
+             bx = (0, bp.e)(Ux);
```

#### 64. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L900-L901` → after: `L900-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L900-L901) · [Before (L900-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L900-L901)

```diff
-         }(null !== (Yb = null === fb || void 0 === fb ? void 0 : fb.santaHintContract) && void 0 !== Yb ? Yb : 0, ab && fb.santaHintCircleR > 0 && !lb && !wb), sb = ab && !0 === fb.santaHintCatchUp;
-         let xb, zb = `${Tb}-${null!==kb&&void 0!==kb?kb:""}`;
+         }(null !== (Zx = null === fx || void 0 === fx ? void 0 : fx.santaHintContract) && void 0 !== Zx ? Zx : 0, vx && fx.santaHintCircleR > 0 && !dx && !ax), qx = vx && !0 === fx.santaHintCatchUp;
+         let hx, nx = `${lx}-${null!==Ix&&void 0!==Ix?Ix:""}`;
```

#### 65. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L913` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L913) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L913)

```diff
-           zb += `-scarf-${fb.santaHintScarf}-${null!==(Pb=fb.santaHintHat)&&void 0!==Pb?Pb:""}`, xb = gL(Xb("secretSantaHud:lookingFor", {
+           nx += `-scarf-${fx.santaHintScarf}-${null!==(ox=fx.santaHintHat)&&void 0!==ox?ox:""}`, hx = Lp(wx("secretSantaHud:lookingFor", {
```

#### 66. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L918` → after: `L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L918) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L918)

```diff
-             hat: null !== (gb = fb.santaHintHat) && void 0 !== gb ? gb : null
+             hat: null !== (Lx = fx.santaHintHat) && void 0 !== Lx ? Lx : null
```

#### 67. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L922` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L922) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L922)

```diff
-           zb += `-district-${null!==bb&&void 0!==bb?bb:"?"}`, xb = gL(Xb("secretSantaHud:findIn", {
+           nx += `-district-${null!==xx&&void 0!==xx?xx:"?"}`, hx = Lp(wx("secretSantaHud:findIn", {
```

#### 68. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L926` → after: `L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L926) · [Before (L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L926)

```diff
-             className: rb()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== bb && `District-${bb}`),
+             className: Fx()("SecretSantaClueChip", "SecretSantaDistrictName", void 0 !== xx && `District-${xx}`),
```

#### 69. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L929` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L929) · [Before (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L929)

```diff
-             }), " ", void 0 !== bb ? Xb(`secretSantaHud:district_${bb}`) : "?"]
+             }), " ", void 0 !== xx ? wx(`secretSantaHud:district_${xx}`) : "?"]
```

#### 70. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L942` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L942) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L942)

```diff
-           className: rb()("SecretSantaTarget", `State-${Tb}`),
+           className: Fx()("SecretSantaTarget", `State-${lx}`),
```

#### 71. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L964` → after: `L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L964) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L964)

```diff
-       } = (0, Fb.F)(), Sb = (0, SL.h)(Qb), [rb, fb] = (0, Vb.useState)(null), [mb, Ab] = (0, Vb.useState)(null);
+       } = (0, sx.D)(), bx = (0, bp.e)(gx), [Fx, fx] = (0, Px.useState)(null), [zx, kx] = (0, Px.useState)(null);
```

#### 72. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L970) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L970)

```diff
-           Ab((Qb => Qb && Qb.width === bb && Qb.height === Lb ? Qb : {
+           kx((gx => gx && gx.width === xx && gx.height === px ? gx : {
```

#### 73. `bundles/bloxd.io/chunks/js/313.js` (Changed code · before: `L987` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d...build/bloxd.io/0b7cto.2022fe5f#diff-2d99f5414501df27de7eec916f7e94cb9caf16d9859fc495791a873294e11333) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/0b7cto.2022fe5f/bundles/bloxd.io/chunks/js/313.js#L987) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f744b6beb6bd5f27b2547877e4e09cb3c1c2695d/bundles/bloxd.io/chunks/js/313.js#L987)

```diff
-             viewBox: `0 0 ${mb.width} ${mb.height}`,
+             viewBox: `0 0 ${zx.width} ${zx.height}`,
```
